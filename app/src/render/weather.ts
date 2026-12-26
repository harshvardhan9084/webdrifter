// ADVANCED PASS — Weather: an auto-cycling atmosphere state machine
// (clear / overcast / rain) with smooth scalar transitions, plus the rain
// particle field. Drives sky palette, fog density, sun strength, wet-road
// grip, wind gusts and the rain audio layer — one system feeds them all so
// the world reads as ONE coherent atmosphere instead of independent toggles.
//
// Perf contract: state math is a handful of floats per frame; the particle
// field is a single THREE.Points (≤900 points, updated only while raining)
// recycled inside a box that follows the camera. No textures, no draw-call
// growth beyond that one object.

import * as THREE from 'three';

export type WeatherState = 'clear' | 'overcast' | 'rain';
export type WeatherMode = 'auto' | 'clear' | 'rain';

const RAIN_COUNT = 850;
const RAIN_BOX_W = 46;      // recycle box (x/z) around the camera
const RAIN_BOX_H = 20;      // fall column height
const RAIN_SPEED = 23;      // m/s downward
const RAIN_SLANT = 5.5;     // wind slant m/s (matches gust direction)

export class Weather {
  state: WeatherState = 'clear';
  mode: WeatherMode = 'auto';
  /** smoothed atmosphere scalars 0..1 (game reads these every frame) */
  overcast = 0;
  rain = 0;
  /** wet-road wetness: rises with rain, dries slowly after it stops */
  wet = 0;
  /** world-frame gust force (N) for carphys — updated per physics step */
  gustFX = 0;
  gustFZ = 0;
  /** one-shot UI event, consumed by the game ('RAIN ROLLING IN' toasts) */
  event: string | null = null;

  private ocTarget = 0;
  private rainTarget = 0;
  private timer = 0;          // seconds until the next state decision
  private thunderT = 18;      // countdown to the next (optional) thunder roll
  private gustPhase = 0;

  constructor() {
    // sessions start clear with a generous calm window
    this.timer = 75 + Math.random() * 90;
  }

  /** pick the next state — biased toward clear so rain feels like an EVENT */
  private decide() {
    const r = Math.random();
    if (this.state === 'clear') {
      this.state = r < 0.42 ? 'overcast' : 'clear';
    } else if (this.state === 'overcast') {
      this.state = r < 0.5 ? 'rain' : r < 0.72 ? 'clear' : 'overcast';
    } else {
      this.state = r < 0.62 ? 'overcast' : 'clear';
    }
    if (this.mode === 'clear') this.state = 'clear';
    if (this.mode === 'rain') this.state = 'rain';
    this.timer = this.state === 'clear' ? 95 + Math.random() * 130
      : this.state === 'overcast' ? 40 + Math.random() * 55
      : 45 + Math.random() * 70;
    if (this.state !== 'clear' && this.ocTarget < 0.25) {
      this.event = this.state === 'rain' ? 'WEATHER: RAIN ROLLING IN'
        : 'WEATHER: CLOUDS BUILDING';
    }
    if (this.state === 'clear' && this.ocTarget > 0.4) {
      this.event = 'WEATHER: CLEARING UP';
    }
  }

  /** per-frame update (render dt). Returns nothing — read the public scalars. */
  update(dt: number) {
    this.timer -= dt;
    if (this.timer <= 0) this.decide();

    // targets from the current state (manual modes pin them)
    if (this.mode === 'clear') {
      this.ocTarget = 0; this.rainTarget = 0;
    } else if (this.mode === 'rain') {
      this.ocTarget = 0.85; this.rainTarget = 1;
    } else {
      this.ocTarget = this.state === 'clear' ? 0.04
        : this.state === 'overcast' ? 0.72 : 0.88;
      this.rainTarget = this.state === 'rain' ? 1 : 0;
    }
    const T = this.ocTarget > this.overcast ? 5.5 : 7.5;  // cloud out slower
    this.overcast += (this.ocTarget - this.overcast) * Math.min(1, dt / (T / 4));
    this.rain += (this.rainTarget - this.rain) * Math.min(1, dt / 3.2);
    if (this.rain < 0.004 && this.rainTarget === 0) this.rain = 0;
    if (this.overcast < 0.004 && this.ocTarget < 0.05) this.overcast = 0;

    // road wetness: soaks in while raining, evaporates ~2.5%/s after
    if (this.rain > 0.25) this.wet = Math.min(1, this.wet + dt * 0.35);
    else this.wet = Math.max(0, this.wet - dt * 0.028);

    // gusts: lateral wind that swells with overcast + rain — pushes the car
    // around a little (surf feel), zero when calm
    this.gustPhase += dt * (0.35 + this.rain * 0.5);
    const gustAmp = 260 * this.overcast + 620 * this.rain;
    const gx = Math.sin(this.gustPhase * 1.7) * 0.6 + Math.sin(this.gustPhase * 3.9 + 1.3) * 0.4;
    const gz = Math.cos(this.gustPhase * 1.3 + 0.7) * 0.6 + Math.sin(this.gustPhase * 2.8) * 0.4;
    this.gustFX = gx * gustAmp;
    this.gustFZ = gz * gustAmp;

    // thunder only in real rain
    this.thunderT -= dt;
    if (this.rain > 0.7 && this.thunderT <= 0) {
      this.thunderT = 22 + Math.random() * 40;
      this.event = 'THUNDER';
    }
  }

  /** label for HUD/session stats */
  label(): string {
    if (this.mode === 'clear') return 'CLEAR';
    if (this.mode === 'rain') return 'RAIN';
    if (this.rain > 0.4) return 'RAIN';
    if (this.overcast > 0.4) return 'OVERCAST';
    return 'CLEAR';
  }
}

/** Rain particle field: one Points cloud recycled in a camera-locked box.
    Streak look from tall point sprites + slight wind slant matching the
    gust direction so the rain and the car pushes agree with each other. */
export class RainFX {
  points: THREE.Points;
  private geo: THREE.BufferGeometry;
  private pos: Float32Array;
  private vel: Float32Array;   // per-drop speed multiplier (depth variety)
  private n = RAIN_COUNT;

  constructor() {
    this.pos = new Float32Array(RAIN_COUNT * 3);
    this.vel = new Float32Array(RAIN_COUNT);
    for (let i = 0; i < RAIN_COUNT; i++) {
      this.pos[i * 3] = (Math.random() - 0.5) * RAIN_BOX_W;
      this.pos[i * 3 + 1] = Math.random() * RAIN_BOX_H;
      this.pos[i * 3 + 2] = (Math.random() - 0.5) * RAIN_BOX_W;
      this.vel[i] = 0.75 + Math.random() * 0.5;
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xaec6d8,
      size: 0.16,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      sizeAttenuation: true,
      fog: true,
    });
    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  /** camera-follow update. rain: 0..1 intensity, gx/gz: gust direction for slant */
  update(dt: number, rain: number, camX: number, camY: number, camZ: number, gustX: number, gustZ: number) {
    const mat = this.points.material as THREE.PointsMaterial;
    this.points.visible = rain > 0.02;
    if (!this.points.visible) return;
    mat.opacity = Math.min(0.5, rain * 0.5);

    const gl = Math.hypot(gustX, gustZ) || 1;
    const sx = (gustX / gl) * RAIN_SLANT;
    const sz = (gustZ / gl) * RAIN_SLANT;
    const p = this.pos;
    const top = camY + RAIN_BOX_H * 0.72;
    const bot = camY - RAIN_BOX_H * 0.4;
    for (let i = 0; i < this.n; i++) {
      const o = i * 3;
      const fall = RAIN_SPEED * this.vel[i] * dt;
      p[o + 1] -= fall;
      p[o] += sx * dt * this.vel[i];
      p[o + 2] += sz * dt * this.vel[i];
      // recycle below the floor OR outside the horizontal box
      if (p[o + 1] < bot) {
        p[o + 1] = top + Math.random() * 3;
        p[o] = camX + (Math.random() - 0.5) * RAIN_BOX_W;
        p[o + 2] = camZ + (Math.random() - 0.5) * RAIN_BOX_W;
      } else {
        // keep the column centered on the camera
        if (Math.abs(p[o] - camX) > RAIN_BOX_W * 0.6) p[o] = camX + (Math.random() - 0.5) * RAIN_BOX_W;
        if (Math.abs(p[o + 2] - camZ) > RAIN_BOX_W * 0.6) p[o + 2] = camZ + (Math.random() - 0.5) * RAIN_BOX_W;
      }
    }
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}

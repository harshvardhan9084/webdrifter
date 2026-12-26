// WEBDRIFTER — game orchestrator. Wires world, physics, render, audio, UI,
// scoring, benchmark and thermal governor into one loop.

import * as THREE from 'three';
import { Loop } from '../core/loop';
import { Input, InputState } from '../core/input';
import { SettingsStore, isTouchDevice } from '../core/settings';
import type { Settings } from '../core/settings';
import { orient } from '../core/orient';
import { clamp, damp, fmtTime, angleDiff } from '../core/mathx';
import { World } from '../world/world';
import { generateZoneRoads, ZONES } from '../world/zones';
import { ChunkManager } from '../world/chunks';
import { RoadMarkings } from '../world/markings';
import { Props } from '../world/props';
import { CarState, makeCar, stepCar, CarInput, CarTuning, DEFAULT_TUNING } from '../vehicle/carphys';
import { computeAuto, makeAutoState } from '../vehicle/autopilot';
import { buildCar, CarVisual } from '../render/carmodel';
import { Sky } from '../render/sky';
import { terrainMaterial } from '../render/terrainmat';
import { Weather, RainFX } from '../render/weather';
import { Traffic } from '../world/traffic';
import { PostFX } from '../render/postfx';
import { SkidMarks } from '../render/skids';
import { Particles } from '../render/particles';
import { CameraRig, CAM_LABEL } from '../cameras/rig';
import { SynthAudio } from '../audio/synth';
import { Hud } from '../ui/hud';
import { TouchUI } from '../ui/touch';
import { TopBar } from '../ui/topbar';
import { Menus, MenuCallbacks } from '../ui/menus';
import { Telemetry } from '../ui/telemetry';
import { DriftScoring } from './scoring';
import { GhostRecorder, GhostPlayer } from './ghost';

type BootProgress = (frac: number, msg: string) => void;

const BENCH_KEY = 'webdrifter.benched.v1';
const LAP_KEY = 'webdrifter.lapbest.v1';

export class Game {
  // rendering
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  sky: Sky;
  postfx: PostFX;
  private fog: THREE.FogExp2;
  // world
  world: World;
  chunks: ChunkManager;
  markings: RoadMarkings;
  props: Props;
  weather = new Weather();
  rainFX = new RainFX();
  traffic: Traffic;
  ghostRec = new GhostRecorder();
  ghostPlay = new GhostPlayer();
  private ghostMesh: THREE.Group;
  // vehicle
  car: CarState;
  tuning: CarTuning = { ...DEFAULT_TUNING };
  carVisual: CarVisual;
  private carInput: CarInput = { throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  // systems
  input: Input;
  loop: Loop;
  audio = new SynthAudio();
  skids = new SkidMarks();
  particles = new Particles();
  hud: Hud;
  touch: TouchUI | null = null;
  topbar: TopBar;
  menus: Menus;
  telemetry: Telemetry;
  scoring = new DriftScoring();
  settings: SettingsStore;
  rig: CameraRig;
  // gameplay state
  paused = false;
  photoMode = false;
  private frameInput: InputState | null = null;
  private wheelSpin = [0, 0, 0, 0];
  private minimapTimer = 0;
  private brakeHold = 0;
  private photoCapLevel = false;
  private currentZone = -1;
  private lapMarker: THREE.Group;
  private lastMarkPos: { x: number; y: number; z: number }[] = [null, null, null, null].map(() => ({ x: 0, y: 0, z: 0 }));
  private lap = { active: false, current: 0, last: 0, best: 0, startX: 0, startZ: 0, dirX: 1, dirZ: 0, minTime: 12 };
  private smokeAcc = 0;
  private worldStreamAcc = 0;
  private lastChunkKeys = '';
  private propsTimer = 0;
  private govScale = 1;
  private govTimer = 0;
  private fpsAvg = 60;
  private bench: { t: number; sum: number; n: number } | null = null;
  private time = 0;
  private dayTime: number;
  private prevThrottle = 0;   // backfire detector (throttle lift at high rpm)
  private backfireT = 0;      // flame-quad flash timer
  private backfireCool = 0;   // min spacing between pops
  private trafficBuf: number[] = []; // traffic collider scratch
  private touchDevice = isTouchDevice();
  private odo = 0;              // session odometer (meters)
  private topKmh = 0;           // session top speed (km/h) — pause menu bragging rights
  private audioWatch = 0;       // sound self-heal timer (see render loop)
  private obsBuf: number[] = []; // tree/rock collider scratch buffer
  private roadHint = 0;         // path node hint for cheap nearest-road lookups
  private autoHint = 0;         // autopilot's own path-node hint
  private autoState = makeAutoState();
  private stuckTimer = 0; // autopilot self-heal timer
  // driver assistance (auto steer / auto speed)
  private auto = { steer: 0, throttle: 0, brake: 0, active: false };
  private lastAutoMode = '';

  constructor(canvas: HTMLCanvasElement, private onBoot: BootProgress, settings: SettingsStore) {
    this.settings = settings;
    this.dayTime = settings.data.dayTime;

    // ---- renderer ----
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.PerspectiveCamera(settings.data.fov, orient.vw / orient.vh, 0.3, 3000);
    // exponential fog: clear near, thick far — aerial perspective that melts
    // the terrain into the horizon instead of a linear wash. Density tracks
    // the fogDistance setting so every preset keeps the same feel.
    this.fog = new THREE.FogExp2(0x9db8d0, 1.35 / settings.data.fogDistance);
    this.scene.fog = this.fog;

    // ---- world (heavy) ----
    onBoot(0.1, 'GENERATING THE ENDLESS ROAD');
    this.world = new World(77);
    onBoot(0.25, 'BUILDING DRIFT ZONES');
    generateZoneRoads(this.world.net, this.world.terrain, 55);

    onBoot(0.45, 'STREAMING TERRAIN');
    this.chunks = new ChunkManager(this.world);
    this.scene.add(this.chunks.group);
    this.markings = new RoadMarkings(this.world.net, (x, z) => {
      const o = { h: 0, surf: 0, roadW: 0, lotW: 0 };
      this.world.ground(x, z, o);
      return o.h;
    });
    this.scene.add(this.markings.group);

    this.props = new Props(this.world, settings.data.vegetation);
    this.scene.add(this.props.group);

    // ---- ADVANCED PASS systems ----
    this.scene.add(this.rainFX.points);
    this.traffic = new Traffic(this.world.path, Math.round(settings.data.traffic * 5));
    this.scene.add(this.traffic.group);
    // ghost car: translucent recolor of the player model, no shadows
    const ghostVis = buildCar(0x9fdcff);
    const ghostMat = new THREE.MeshBasicMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.28, depthWrite: false });
    ghostVis.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) { m.material = ghostMat; m.castShadow = false; m.receiveShadow = false; }
    });
    this.ghostMesh = ghostVis.group;
    this.ghostMesh.visible = false;
    this.scene.add(this.ghostMesh);
    this.ghostPlay.load();

    // effects (were built but never attached to the scene)
    this.scene.add(this.skids.mesh);
    this.scene.add(this.particles.points);

    // ---- lap start/finish marker (placed on circuit teleport) ----
    this.lapMarker = new THREE.Group();
    const lmMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lmLine = new THREE.Mesh(new THREE.BoxGeometry(9, 0.06, 1.1), lmMat);
    lmLine.position.y = 0.05;
    this.lapMarker.add(lmLine);
    for (const ps of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.7, 0.35), lmMat);
      post.position.set(ps * 4.7, 0.85, 0);
      this.lapMarker.add(post);
    }
    this.lapMarker.visible = false;
    this.scene.add(this.lapMarker);
    try { this.lap.best = parseFloat(localStorage.getItem(LAP_KEY) || '0') || 0; } catch { /* ignore */ }

    // ---- sky & lights ----
    this.sky = new Sky();
    this.scene.add(this.sky.mesh);
    this.scene.add(this.sky.sun);
    this.scene.add(this.sky.ambient);
    this.sky.sun.castShadow = true;
    this.sky.sun.shadow.bias = -0.0004;

    // ---- car ----
    this.car = makeCar();
    const spawn = this.world.spawnPoint();
    this.car.x = spawn.x; this.car.z = spawn.z; this.car.yaw = spawn.heading;
    this.car.y = spawn.y + 0.36;
    this.carVisual = buildCar(parseInt(settings.data.paint.slice(1), 16));
    this.scene.add(this.carVisual.group);

    // ---- systems ----
    this.postfx = new PostFX(this.scene, this.camera, this.renderer);
    this.rig = new CameraRig(this.camera);
    this.rig.setGroundFn((x, z) => { const o = { h: 0, surf: 0 }; this.world.ground(x, z, o); return o.h; });
    this.input = new Input(settings.data);
    this.hud = new Hud(settings.data.units);
    this.telemetry = new Telemetry();
    this.loop = new Loop(1 / 120);
    this.loop.onStep = (dt) => this.step(dt);
    this.loop.onRender = (dt) => this.render(dt);
    this.loop.onFps = (fps) => { this.fpsAvg = fps; };

    // ---- menus ----
    const cb: MenuCallbacks = {
      onResume: () => { this.menus.close(); this.paused = false; this.touch?.setVisible(true); },
      onTeleport: (i) => this.teleport(i),
      onPhoto: () => this.enterPhoto(),
      onSettingsChanged: (_key) => {
        // settings.onChange already re-applies live — kept for UI-side reactions
      },
      onRestart: () => this.restart(),
      tuning: () => this.tuning as unknown as Record<string, number | boolean>,
      setTuning: (k, v) => {
        // garage keys -> persisted settings keys (store.set fires onChange so
        // applySettings re-syncs this.tuning AND the value survives reloads)
        const keyMap: Record<string, keyof Settings> = {
          tireGrip: 'tuneTireGrip', springF: 'tuneSpringF', springR: 'tuneSpringR',
          arb: 'tuneARB', diffLock: 'tuneDiffLock', brakeBias: 'tuneBrakeBias',
          steerMaxDeg: 'tuneSteerMax', steerSpeedSens: 'tuneSteerSpeedSens',
          power: 'tunePower', awd: 'tuneAWD',
        };
        const sk = keyMap[k];
        if (sk) this.settings.set(sk, v as never);
        (this.tuning as unknown as Record<string, number | boolean>)[k] = v;
      },
      lapInfo: () => ({ last: this.lap.last, best: this.lap.best }),
      audioState: () => this.audio.state,
      sessionStats: () => {
        const hh = Math.floor(this.dayTime) % 24;
        const mm = Math.floor((this.dayTime % 1) * 60);
        return {
          distKm: this.odo / 1000,
          score: Math.round(this.scoring.total),
          bestDrift: Math.round(this.scoring.best),
          bestLap: this.lap.best,
          clock: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`,
          topKmh: Math.round(this.topKmh),
          auto: this.lastAutoMode,
          weather: this.weather.label(),
          ghost: this.ghostPlay.hasGhost() && this.lap.best > 0 ? fmtTime(this.lap.best) : '--',
        };
      },
    };
    this.menus = new Menus(settings, cb);
    this.menus.setProviders(
      () => {
        // endless world: roads are whatever exists around the car right now
        const out: number[] = [];
        this.world.net.collectNear(this.car.x, this.car.z, 2600, out);
        return out;
      },
      () => ({ x: this.car.x, z: this.car.z, yaw: this.car.yaw }),
    );

    // ---- touch ----
    if (this.touchDevice) {
      this.touch = new TouchUI(this.input, settings.data);
      this.touch.onMap = () => this.toggleMap();
      this.touch.onPause = () => this.togglePause();
      this.touch.onPhotoExit = () => this.exitPhoto();
      this.touch.onPhotoSave = () => this.savePhoto();
      this.touch.setVisible(true);
    }

    // ---- persistent top-right action bar (touch AND desktop) ----
    const tstate = () => this.input.touchState();
    this.topbar = new TopBar({
      onCam: () => { tstate().camNext = true; setTimeout(() => { tstate().camNext = false; }, 120); },
      onMap: () => this.toggleMap(),
      onReset: () => { tstate().reset = true; setTimeout(() => { tstate().reset = false; }, 120); },
      onPhoto: () => { if (!this.photoMode) this.enterPhoto(); },
      onAuto: () => this.cycleAuto(),
      onFullscreen: () => this.toggleFullscreen(),
      onPause: () => this.togglePause(),
    });

    // drift feedback
    this.scoring.onBank = (amount) => {
      this.hud.toast(`DRIFT BANKED +${amount}`);
      this.audio.bankJingle();
      try { navigator.vibrate?.([18, 40, 18]); } catch { /* unsupported */ }
    };
    this.scoring.onDrop = () => {
      this.hud.toast('DRIFT LOST');
    };

    // ---- keys: ESC pause (C camera / P photo / R reset are input edges) ----
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (this.photoMode) this.exitPhoto();
        else this.togglePause();
      } else if (e.code === 'KeyM' && !this.menus.open && !this.photoMode) {
        this.toggleMap();
      } else if (e.code === 'KeyF' && !this.menus.open && !this.photoMode) {
        this.toggleFullscreen();
      }
    });

    // browsers can suspend the AudioContext after tab switches / media
    // interruptions — every gesture gets a cheap resume retry
    const audioKick = () => this.audio.unlock();
    window.addEventListener('pointerdown', audioKick, { passive: true });
    window.addEventListener('keydown', audioKick, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // background tabs keep playing otherwise — the 'sound forever' bug
        this.audio.suspendCtx();
      } else {
        this.audio.unlock();
      }
    });

    // ---- desktop mouse look + wheel zoom (orbit/photo/free/chase peek) ----
    let dragging = false;
    let lastMX = 0, lastMY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button === 0) { dragging = true; lastMX = e.clientX; lastMY = e.clientY; }
    });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      this.input.mouseLook((e.clientX - lastMX) * 0.0042, (e.clientY - lastMY) * 0.0038);
      lastMX = e.clientX; lastMY = e.clientY;
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('wheel', (e) => {
      this.input.wheelZoom(Math.exp(clamp(e.deltaY, -240, 240) * 0.0012));
    }, { passive: true });

    // resize (includes CSS-rotation changes on portrait devices)
    const onResize = () => this.resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('wd-orient', onResize);
    this.resize();

    this.applySettings(null);
    this.updateCarVisual(true);
    // any settings change (UI or programmatic) re-applies live
    this.settings.onChange.push((_s, key) => this.applySettings(key as string));
    onBoot(0.9, 'CALIBRATING');
  }

  // ================= settings =================
  applySettings(key: string | null) {
    const s = this.settings.data;
    // HUD units (live)
    this.hud.setUnits(s.units);
    // render scale + governor
    this.applyPixelRatio();
    // shadows
    if (s.shadows === 0) {
      this.renderer.shadowMap.enabled = false;
      this.sky.sun.castShadow = false;
    } else {
      this.renderer.shadowMap.enabled = true;
      this.sky.sun.castShadow = true;
      const size = [1024, 2048, 4096][s.shadows - 1];
      if (this.sky.sun.shadow.mapSize.x !== size) {
        this.sky.sun.shadow.mapSize.set(size, size);
        this.sky.sun.shadow.map?.dispose();
        this.sky.sun.shadow.map = null;
      }
    }
    // fog
    this.fog.density = 1.35 / s.fogDistance;
    this.camera.far = s.fogDistance + 400;
    this.camera.fov = s.fov;
    this.camera.updateProjectionMatrix();
    this.sky.setExtent(this.camera.far);
    this.scene.background = this.fog.color;
    // terrain material tier — all tiers get the shader detail layer
    // (potato just runs fewer noise octaves); see render/terrainmat.ts
    const mat = terrainMaterial(s.materials as 0 | 1 | 2);
    this.chunks.setMaterial(mat);
    // vegetation / particles / skids
    if (this.props.vegetation !== s.vegetation) {
      this.props.vegetation = s.vegetation;
      // density is baked into instanced buffers — rebuild around the car now
      // instead of waiting for the next chunk boundary
      this.props.rebuildAround(this.car.x, this.car.z, this.chunks.keys());
    }
    this.particles.amount = s.particles;
    this.skids.enabled = s.skidMarks !== 0;
    this.skids.persistent = s.skidMarks === 2;
    // camera
    this.rig.fovBoost = s.fovBoost;
    this.rig.shakeEnabled = s.camShake;
    // tuning from settings
    this.tuning.tireGrip = s.tuneTireGrip;
    this.tuning.springF = s.tuneSpringF;
    this.tuning.springR = s.tuneSpringR;
    this.tuning.arb = s.tuneARB;
    this.tuning.diffLock = s.tuneDiffLock;
    this.tuning.brakeBias = s.tuneBrakeBias;
    this.tuning.steerMaxDeg = s.tuneSteerMax;
    this.tuning.steerSpeedSens = s.tuneSteerSpeedSens;
    this.tuning.steerSens = s.steerSens;
    this.tuning.power = s.tunePower;
    this.tuning.awd = s.tuneAWD;
    this.tuning.autoGear = s.autoGear;
    this.tuning.assist = s.assist;
    // car paint
    this.carVisual.setPaint(parseInt(s.paint.slice(1), 16));
    // audio
    this.audio.setVolumes(s.volMaster, s.volEngine, s.volTires, s.volWind);
    // touch scheme
    if (this.touch) {
      this.touch.applyScheme();
      this.touch.setManualMode(!s.autoGear);
      if (s.steerScheme === 'tilt') {
        // iOS 13+ needs an explicit permission prompt from a user gesture
        this.touch.requestTilt().then((ok) => {
          if (!ok) this.hud.toast('TILT PERMISSION DENIED — USE BUTTONS', 3000);
        });
      }
    }
    this.dayTime = s.dayTime;
    // world simulation
    this.weather.mode = s.weatherMode;
    const tCount = Math.round(s.traffic * 5);
    if (this.traffic.count !== tCount) this.traffic.setCount(tCount);
    this.hud.setMinimapSegs(this.segsForMinimap());
  }

  // ================= world collisions =================
  /** trees + rocks are solid now: circle colliders from the deterministic
      placement cache. Impact = positional push-out + damped reflection +
      yaw shove + a real thump. Cheap: chunk rects reject most candidates. */
  private collideWorld() {
    const car = this.car;
    const obs = this.obsBuf;
    obs.length = 0;
    this.props.collectObstacles(car.x, car.z, 3.4, obs);
    // traffic is solid too — same circle pushout, same thump
    this.traffic.collectCircles(car.x, car.z, 3.4, obs);
    for (let i = 0; i + 2 < obs.length; i += 3) {
      const ox = obs[i], oz = obs[i + 1], orad = obs[i + 2];
      const R = orad + 0.9;                       // car half-width
      let dx = car.x - ox, dz = car.z - oz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= R * R) continue;
      const d = Math.max(Math.sqrt(d2), 0.01);
      dx /= d; dz /= d;                           // normal: obstacle -> car
      car.x = ox + dx * R;                        // push out of the solid
      car.z = oz + dz * R;
      const vn = car.vx * dx + car.vz * dz;
      if (vn >= 0) continue;                      // already separating
      const impact = -vn;                         // closing speed
      car.vx -= dx * vn * 1.38;                   // reflect, e = 0.38
      car.vz -= dz * vn * 1.38;
      car.vx *= 0.94; car.vz *= 0.94;             // scrape friction
      // yaw shove: hit on the left swings the nose right (and vice versa)
      const sn = Math.sin(car.yaw), cs = Math.cos(car.yaw);
      const side = dx * -sn + dz * cs;            // normal · car-left
      car.yawRate = clamp(car.yawRate - side * Math.min(2.2, impact * 0.16), -3.6, 3.6);
      if (impact > 1.2) {
        this.audio.thump(clamp(impact / 12, 0.3, 1));
        try { navigator.vibrate?.([26, 46, 18]); } catch { /* unsupported */ }
      }
    }
  }

  // ================= driver assistance =================
  /** once per rendered frame: road-following steering + cruise control.
      The controller lives in vehicle/autopilot.ts (pure math, shared with the
      headless test rig) — it rides the ENDLESS PATH with pure-pursuit steering
      and brakes for the exact curvature field the road was generated with. */
  private updateAuto(dt: number) {
    const s = this.settings.data;
    const blocked = this.paused || this.photoMode || this.rig.mode === 'free';
    const mode = !blocked && s.autoSteer && s.autoSpeed ? 'PILOT'
      : !blocked && s.autoSteer ? 'STEER'
      : !blocked && s.autoSpeed ? 'SPEED' : '';
    if (mode !== this.lastAutoMode) {
      this.lastAutoMode = mode;
      this.topbar.setAutoMode(mode);
      this.hud.setAuto(mode === '' ? '' : `AUTO ${mode}`);
    }
    if (mode === '') { this.auto.active = false; return; }
    this.auto.active = true;

    const out = computeAuto(
      this.world.path, this.car, dt,
      s.cruiseSpeed, s.autoSteer, s.autoSpeed, this.autoState,
    );
    this.autoHint = this.autoState.hint;
    if (s.autoSteer) this.auto.steer = out.steer;
    if (s.autoSpeed) {
      this.auto.throttle = out.throttle;
      this.auto.brake = out.brake;
    }
    // self-heal: recapture that isn't converging (beached on an embankment,
    // in a ditch, or cruising a field parallel to the road) resets the car
    // onto the road instead of grinding forever
    if (out.recapture) {
      this.stuckTimer += dt;
      if (this.stuckTimer > 4.2 || (Math.abs(this.car.speed) < 1.2 && this.stuckTimer > 1.4)) {
        this.stuckTimer = 0;
        this.respawn();
      }
    } else this.stuckTimer = 0;
  }

  private lastRatio = 0;
  private lastVw = 0;
  private lastVh = 0;

  private _gq = { h: 0, surf: 0 };
  private _gc = [0, 0, 0, 0];
  /** Physics rides the RENDERED surface. The wheels used to point-sample the
      raw analytic field while the eye saw triangulated chunk meshes — on
      embankment toes and terrace risers the two disagreed by up to ~1 m,
      which is exactly the "vehicle sinks into the terrain" report. Now every
      wheel query interpolates the SAME 44-segs-per-128m grid the near chunk
      ring meshes at — with the mesher's exact diagonal split, so wheel height
      equals the drawn triangle height to the last float. */
  private groundPhys(x: number, z: number, out: { h: number; surf: number }): void {
    this.world.ground(x, z, out);
    const cell = 128 / 44;
    const gx = Math.floor(x / cell) * cell;
    const gz = Math.floor(z / cell) * cell;
    const tx = (x - gx) / cell;
    const tz = (z - gz) / cell;
    const g = this._gq;
    const c = this._gc;
    this.world.ground(gx, gz, g); c[0] = g.h;          // a (i, j)
    this.world.ground(gx + cell, gz, g); c[1] = g.h;   // b (i+1, j)
    this.world.ground(gx, gz + cell, g); c[2] = g.h;   // c (i, j+1)
    this.world.ground(gx + cell, gz + cell, g); c[3] = g.h; // d (i+1, j+1)
    // mesher indices: (a,c,b) + (b,c,d) — split diagonal b→c
    out.h = tx + tz <= 1
      ? c[0] + (c[2] - c[0]) * tz + (c[1] - c[0]) * tx
      : c[3] + (c[2] - c[3]) * (1 - tx) + (c[1] - c[3]) * (1 - tz);
  }

  /** terrain shader's uWet uniform (undefined until the material compiles) */
  private terrainWet: { value: number } | null = null;
  private terrainMatRef: THREE.Material | null = null;

  private terrainMaterial_wetUniform(): { value: number } | null {
    // applySettings swaps materials on preset change; cache the uniform ref
    const mat = this.chunks.material as THREE.Material | null;
    if (mat !== this.terrainMatRef) {
      this.terrainMatRef = mat;
      this.terrainWet = null;
    }
    if (!this.terrainWet && mat) {
      const u = (mat.userData as Record<string, unknown>).uWet as { value: number } | undefined;
      if (u) this.terrainWet = u;
    }
    return this.terrainWet;
  }

  private applyPixelRatio() {
    const s = this.settings.data;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    // pixel-budget cap: full-retina (dpr 2) × renderScale 1 multiplied by a
    // full-screen bloom + FXAA chain is what made the NORMAL presets crawl
    // on phones and integrated GPUs ("the very 'off' settings make it
    // smooth"). Stylized tiers render at ≤1.3× CSS pixels — visually near
    // free at gameplay distance; the realistic tier (materials 2) keeps 2×.
    const cap = s.materials >= 2 ? 2.0 : this.touchDevice ? 1.0 : 1.3;
    const ratio = Math.min(dpr * s.renderScale * this.govScale, cap);
    const w = orient.vw, h = orient.vh;
    // resizing the drawing buffer reallocates it and shows a 1-frame black
    // flash; the thermal governor used to oscillate ±2-4% around its FPS
    // target, flashing every ~2.5s. Skip when nothing actually changed.
    if (ratio === this.lastRatio && w === this.lastVw && h === this.lastVh) return;
    this.lastRatio = ratio; this.lastVw = w; this.lastVh = h;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false); // CSS owns the canvas box (rotation-safe)
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.postfx.setSize(w, h, ratio);
  }

  private resize() {
    this.applyPixelRatio();
  }

  private segsForMinimap(): number[] {
    const out: number[] = [];
    this.world.net.collectNear(this.car.x, this.car.z, 430, out);
    return out;
  }

  // ================= gameplay =================
  togglePause() {
    if (this.photoMode) return;
    if (this.menus.open) {
      this.menus.close(); this.paused = false; this.touch?.setVisible(true);
    } else {
      this.paused = true; this.touch?.setVisible(false); this.menus.showPause();
    }
  }

  toggleMap() {
    if (this.photoMode) return;
    if (this.menus.open) {
      this.menus.close(); this.paused = false; this.touch?.setVisible(true);
    } else {
      this.paused = true; this.touch?.setVisible(false); this.menus.showMap();
    }
  }

  toggleFullscreen() {
    const de = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> };
    const doc = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
    const active = document.fullscreenElement ?? doc.webkitFullscreenElement;
    try {
      if (active) {
        if (document.exitFullscreen) void document.exitFullscreen();
        else doc.webkitExitFullscreen?.();
      } else {
        const p = de.requestFullscreen ? de.requestFullscreen() : de.webkitRequestFullscreen?.();
        (p as Promise<void> | undefined)?.catch?.(() => { /* denied */ });
      }
    } catch { /* unsupported */ }
  }

  cycleAuto() {
    // OFF -> STEER -> SPEED -> PILOT -> OFF (top-bar AUTO button)
    const st = this.settings;
    const steerOn = st.data.autoSteer, speedOn = st.data.autoSpeed;
    if (!steerOn && !speedOn) { st.set('autoSteer', true); }
    else if (steerOn && !speedOn) { st.set('autoSteer', false); st.set('autoSpeed', true); }
    else if (!steerOn && speedOn) { st.set('autoSteer', true); }
    else { st.set('autoSteer', false); st.set('autoSpeed', false); }
    const s2 = st.data;
    const mode = s2.autoSteer && s2.autoSpeed ? 'AUTO PILOT' : s2.autoSteer ? 'AUTO STEER' : s2.autoSpeed ? 'AUTO SPEED' : 'AUTO OFF';
    this.hud.toast(mode, 1600);
  }

  teleport(zoneIdx: number) {
    const z = ZONES[zoneIdx];
    this.currentZone = zoneIdx;
    this.audio.thump(0.5);
    if (z.kind === 'circuit') {
      const q = this.world.net.query(z.x, z.z - z.r * 0.55);
      let placed = false;
      if (q[3] >= 0) {
        const [, y, , i] = q;
        const seg = this.world.net.segs[i];
        let hx = seg.bx - seg.ax, hz = seg.bz - seg.az;
        const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l;
        this.placeCar(seg.ax, seg.az, y, Math.atan2(hz, hx));
        this.lap.startX = seg.ax; this.lap.startZ = seg.az;
        this.lap.dirX = hx; this.lap.dirZ = hz;
        placed = true;
      }
      if (!placed) {
        const o = { h: 0, surf: 0 };
        this.world.ground(z.x, z.z - z.r * 0.6, o);
        this.placeCar(z.x, z.z - z.r * 0.6, o.h, 0);
        this.lap.startX = z.x; this.lap.startZ = z.z - z.r * 0.6;
        this.lap.dirX = 1; this.lap.dirZ = 0;
      }
      this.lap.active = true;
      this.lap.current = 0;
      this.ghostRec.start();   // ghost recording rides the lap timer
      // visible start/finish line across the road
      const o = { h: 0, surf: 0 };
      this.world.ground(this.lap.startX, this.lap.startZ, o);
      this.lapMarker.position.set(this.lap.startX, o.h, this.lap.startZ);
      this.lapMarker.rotation.y = Math.atan2(this.lap.dirX, this.lap.dirZ);
      this.lapMarker.visible = true;
      this.hud.toast('DRIFT CIRCUIT — LAP TIMER ON');
    } else {
      this.lapMarker.visible = false;
      if (z.kind === 'figure8') {
        // the zone center sits between both loops (~114 m off-road) — spawn at
        // the lower ribbon crossing instead, snapped onto the real road segment
        const fx = z.x, fz = z.z - z.r * 0.71;
        const q = this.world.net.query(fx, fz);
        if (q[3] >= 0) {
          const [, y, , i] = q;
          const seg = this.world.net.segs[i];
          let hx = seg.bx - seg.ax, hz = seg.bz - seg.az;
          const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l;
          this.placeCar(seg.ax, seg.az, y, Math.atan2(hz, hx));
        } else {
          const o = { h: 0, surf: 0 };
          this.world.ground(fx, fz, o);
          this.placeCar(fx, fz, o.h, 0.6);
        }
      } else {
        const o = { h: 0, surf: 0 };
        this.world.ground(z.x, z.z, o);
        this.placeCar(z.x, z.z, o.h, 0);
      }
      this.lap.active = false;
      this.hud.toast(z.label);
    }
    this.menus.close();
    this.paused = false;
    this.touch?.setVisible(true);
  }

  private placeCar(x: number, z: number, gy: number, yaw: number) {
    this.car.x = x; this.car.z = z; this.car.y = gy + 0.36;
    // the climb-rate clamp chases car.gyPrev — sync it or a teleport to high
    // ground makes the body ooze up to the new elevation for a second
    this.car.gyPrev = gy;
    this.car.yaw = yaw; this.car.vx = 0; this.car.vz = 0; this.car.vy = 0;
    this.car.yawRate = 0; this.car.gear = 1; this.car.rpm = 900;
    this.car.beta = 0; this.car.driftAngleDeg = 0; this.car.axB = 0; this.car.ayB = 0;
    for (const w of this.car.wheels) { w.omega = 0; w.slipAngle = 0; w.slipRatio = 0; }
    this.lastMarkPos.forEach((p) => { p.x = x; p.y = gy; p.z = z; });
    this.scoring.reset();
    this.skids.clear(); // stale marks from the other side of the map read as noise
  }

  respawn() {
    const [d, y, , i] = this.world.net.query(this.car.x, this.car.z);
    const near = this.world.path.nearest(this.car.x, this.car.z, this.roadHint);
    this.roadHint = near.i;
    if (i >= 0 && d <= near.dist + 0.001) {
      // project onto the nearest road segment (includes zone ribbons) so the
      // car reappears where it left the tarmac
      const seg = this.world.net.segs[i];
      const abx = seg.bx - seg.ax, abz = seg.bz - seg.az;
      const len2 = abx * abx + abz * abz || 1;
      const t = clamp(((this.car.x - seg.ax) * abx + (this.car.z - seg.az) * abz) / len2, 0, 1);
      const l = Math.sqrt(len2);
      this.placeCar(seg.ax + abx * t, seg.az + abz * t, y, Math.atan2(abz / l, abx / l));
    } else {
      // far from everything: the endless path always has an answer
      this.placeCar(near.x, near.z, near.y, near.heading);
    }
    this.hud.toast('BACK ON THE ROAD');
  }

  restart() {
    this.scoring.total = 0;
    this.lap.last = 0;
    // re-arm the lap timer when restarting ON the circuit (used to disarm it)
    const onCircuit = this.currentZone === 3;
    this.lap.active = onCircuit;
    if (onCircuit) {
      this.lap.current = 0;
      this.ghostRec.start();
    }
    this.respawn();
    this.touch?.setVisible(true);
  }

  enterPhoto() {
    this.photoMode = true;
    this.paused = true;
    this.rig.set('photo');
    this.hud.setCamLabel('PHOTO');
    this.hud.toast(this.touchDevice
      ? 'PHOTO MODE — drag to orbit · pinch to zoom · SAVE snaps'
      : 'PHOTO MODE — drag to orbit · wheel to zoom · SPACE/E saves · P/ESC exits', 4000);
    if (this.touch) { this.touch.setVisible(true); this.touch.setPhotoMode(true); }
    this.topbar.setPhotoMode(true);
  }

  exitPhoto() {
    this.photoMode = false;
    this.paused = false;
    this.rig.set('chase');
    this.hud.setCamLabel('CHASE');
    if (this.touch) this.touch.setPhotoMode(false);
    this.topbar.setPhotoMode(false);
  }

  /** saves a PNG of the current frame (top-bar photo shutter / SPACE / E) */
  savePhoto() {
    this.capture();
  }

  private capture() {
    this.render(0.016);
    this.renderer.domElement.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'webdrifter.png';
      a.click();
      this.hud.toast('PHOTO SAVED');
    });
  }

  // ================= physics step (120 Hz) =================
  private step(dt: number) {
    this.time += dt;
    if (this.touch) this.touch.update();
    if (this.paused || this.photoMode) {
      // the render loop keeps stepping, but physics is frozen — every audio
      // gain would stay at its last value FOREVER (the 'drone while paused'
      // bug). Duck everything; the horn can't stick on either.
      this.audio.duck();
      this.audio.setHorn(false);
      return;
    }
    const inp = this.frameInput ?? this.input.poll(dt, false);

    // build car input (free cam owns WASD — mute the car while flying)
    const fc = this.input.freeCamActive;
    const ci = this.carInput;
    ci.throttle = fc ? 0 : inp.throttle;
    ci.brake = fc ? 0 : inp.brake;
    ci.steer = fc ? 0 : inp.steer;
    ci.handbrake = fc ? false : inp.handbrake;
    ci.clutchKick = fc ? false : inp.clutchKick;
    ci.shiftUp = inp.shiftUp;
    ci.shiftDown = inp.shiftDown;
    // weather: gusts shove the body (world-frame force), wet tarmac cuts grip
    ci.extFX = this.weather.gustFX;
    ci.extFZ = this.weather.gustFZ;
    this.tuning.wet = this.weather.wet;
    // autopilot fills in whenever the driver leaves that axis untouched
    if (this.auto.active && !fc) {
      const s = this.settings.data;
      if (s.autoSpeed && inp.throttle < 0.12 && inp.brake < 0.12) {
        ci.throttle = Math.max(ci.throttle, this.auto.throttle);
        ci.brake = Math.max(ci.brake, this.auto.brake);
      }
      if (s.autoSteer && Math.abs(inp.steer) < 0.15) ci.steer = this.auto.steer;
    }
    // shift edges must be consumed by exactly ONE physics substep per frame
    inp.shiftUp = false;
    inp.shiftDown = false;

    // auto reverse (arcade UX)
    if (this.car.gear >= 1 && this.car.speed < 0.6 && ci.brake > 0.5 && ci.throttle < 0.05) {
      this.brakeHold += dt;
      if (this.brakeHold > 0.55) { this.car.gear = -1; this.brakeHold = 0; }
    } else if (this.car.gear === -1 && this.car.speed < 0.6 && ci.brake > 0.5 && ci.throttle < 0.05) {
      this.brakeHold += dt;
      if (this.brakeHold > 0.55) { this.car.gear = 1; this.brakeHold = 0; }
    } else {
      this.brakeHold = 0;
    }

    const prevGear = this.car.gear;
    // benchmark measures under REAL load: scripted throttle/steer drives the
    // car (streaming + physics + particles active) instead of an idle scene
    if (this.bench) {
      ci.throttle = 0.85;
      ci.brake = 0;
      ci.steer = Math.sin(this.time * 0.7) * 0.35;
      ci.handbrake = false;
      ci.clutchKick = false;
    }
    stepCar(this.car, ci, dt, (x, z, out) => this.groundPhys(x, z, out), this.tuning);
    this.collideWorld();
    this.odo += Math.hypot(this.car.vx, this.car.vz) * dt;
    const kmh = Math.hypot(this.car.vx, this.car.vz) * 3.6;
    if (kmh > this.topKmh) this.topKmh = kmh;
    if (prevGear !== this.car.gear) this.audio.shiftBlip();
    for (let i = 0; i < 4; i++) this.wheelSpin[i] += this.car.wheels[i].omega * dt;

    // exhaust backfire: throttle LIFT at high rpm occasionally pops — a crack,
    // a flame quad, a tiny camera kick. Cooldown keeps it culture, not clown.
    this.backfireCool -= dt;
    if (this.backfireT > 0) {
      this.backfireT -= dt;
      if (this.backfireT <= 0) this.carVisual.flashExhaust(false);
    }
    if (this.prevThrottle > 0.45 && ci.throttle < 0.08 && this.car.rpm > 5600
        && this.backfireCool <= 0 && Math.random() < 0.55) {
      this.backfireCool = 1.1;
      this.backfireT = 0.09;
      this.carVisual.flashExhaust(true);
      this.audio.pop();
      this.rig.kick(0.06);
    }
    this.prevThrottle = ci.throttle;

    // skid marks + particles
    const slipStrong = Math.max(
      Math.abs(this.car.wheels[2].slipAngle), Math.abs(this.car.wheels[3].slipAngle),
      Math.abs(this.car.wheels[2].slipRatio), Math.abs(this.car.wheels[3].slipRatio),
      Math.abs(this.car.wheels[0].slipAngle) > 0.35 ? Math.abs(this.car.wheels[0].slipAngle) : 0,
    );
    for (let i = 0; i < 4; i++) {
      const w = this.car.wheels[i];
      const sliding = i >= 2
        ? (Math.abs(w.slipAngle) > 0.17 || Math.abs(w.slipRatio) > 0.24 || (ci.handbrake && this.car.speed > 3))
        : Math.abs(w.slipAngle) > 0.32;
      const lp = this.lastMarkPos[i];
      if (sliding && w.surf <= 1 && this.skids.enabled) {
        const dist = Math.hypot(w.x - lp.x, w.z - lp.z);
        if (dist > 0.35 && dist < 6) {
          this.skids.add(lp.x, lp.y, lp.z, w.x, w.gh, w.z, 0.22, clamp(slipStrong * 1.7, 0.4, 1.8));
          lp.x = w.x; lp.y = w.gh; lp.z = w.z;
        } else if (dist >= 6) { lp.x = w.x; lp.y = w.gh; lp.z = w.z; }
      } else if (!sliding || w.surf > 1) {
        lp.x = w.x; lp.y = w.gh; lp.z = w.z;
      }
    }
    // smoke/dust from rear wheels
    this.smokeAcc += dt;
    if (slipStrong > 0.3 && this.car.speed > 4 && this.smokeAcc > 0.016) {
      this.smokeAcc = 0;
      for (const wi of [2, 3]) {
        const w = this.car.wheels[wi];
        if (w.surf >= 2) {
          if (this.car.speed > 6) this.particles.spawn(w.x, w.gh + 0.3, w.z, -this.car.vx, -this.car.vz, 2.2, 0.9, 3.4);
        } else {
          this.particles.spawn(w.x, w.gh + 0.25, w.z, this.car.vx * 0.1, this.car.vz * 0.1, 1.5, 0.75, 2.6);
        }
      }
    }

    // scoring
    const offRoad = this.car.wheels[2].surf >= 2 && this.car.wheels[3].surf >= 2;
    this.scoring.update(dt, this.car.drifting, this.car.speed, this.car.driftAngleDeg, offRoad);

    // lap timer (circuit) — must cross the line in the recorded direction.
    // The ghost recorder rides the same timer: a completed lap that beats the
    // PB becomes the new ghost (deterministic circuit → ghosts persist). 
    if (this.lap.active) {
      this.lap.current += dt;
      this.ghostRec.add(dt, this.car.x, this.car.y, this.car.z, this.car.yaw);
      const near = Math.hypot(this.car.x - this.lap.startX, this.car.z - this.lap.startZ);
      const forward = (Math.cos(this.car.yaw) * this.lap.dirX + Math.sin(this.car.yaw) * this.lap.dirZ) > 0.15;
      if (near < 10 && forward && this.lap.current > this.lap.minTime) {
        this.lap.last = this.lap.current;
        const isPB = this.lap.best <= 0 || this.lap.current < this.lap.best;
        if (isPB) {
          this.lap.best = this.lap.current;
          try { localStorage.setItem(LAP_KEY, String(this.lap.best)); } catch { /* ignore */ }
          const rec = this.ghostRec.finish();
          if (rec && GhostPlayer.save(rec)) {
            this.ghostPlay.load();
            this.hud.toast(`NEW GHOST — RACE YOUR ${fmtTime(this.lap.current)} PB`, 3600);
          }
        } else {
          this.ghostRec.stop();
        }
        this.ghostRec.start();          // the next lap starts recording now
        this.lap.current = 0;
        this.hud.toast(`LAP ${fmtTime(this.lap.last)}`);
        this.audio.bankJingle();
      }
    }

    // suspension thump on hard vertical hits
    const impact = Math.max(0, -this.car.vy) * 0.4;
    if (impact > 0.6) this.rig.kick(impact * 0.5);
    if (this.car.airborne && impact > 0.5) this.audio.thump(Math.min(1, impact));
  }

  // ================= render =================
  private render(dt: number) {
    const s = this.settings.data;

    // frame input (poll once per rendered frame; physics consumes the same state)
    const inp = this.input.poll(dt, this.rig.mode === 'free');
    this.frameInput = inp;

    // discrete actions
    if (inp.camNext) {
      // photo mode is reached via P/menu only; C in photo exits cleanly
      if (this.photoMode) this.exitPhoto();
      else {
        let m = this.rig.next();
        // touch has no fly controls — free cam is desktop-only in the cycle
        if (this.touchDevice && m === 'free') m = this.rig.next();
        this.hud.setCamLabel(CAM_LABEL[m]);
      }
    }
    if (inp.photo) {
      if (this.photoMode) this.exitPhoto();
      else this.enterPhoto();
    }
    if (inp.reset) this.respawn();
    if (this.photoMode) {
      // E (shift edge) or SPACE (handbrake level — car input is muted in photo)
      const cap = inp.shiftUp || inp.handbrake;
      if (cap && !this.photoCapLevel) this.capture();
      this.photoCapLevel = cap;
    } else {
      this.photoCapLevel = false;
    }

    // day cycle
    if (s.dayCycle && !this.paused) {
      this.dayTime = (this.dayTime + dt * 0.02) % 24;
    }
    // weather simulation runs even while paused (cheap) so the sky never
    // freezes mid-transition; its AUDIO/physics effects are gated elsewhere
    this.weather.update(dt);
    if (this.weather.event) {
      if (this.weather.event === 'THUNDER') {
        if (!this.paused) this.audio.thunder();
      } else if (!this.paused) {
        this.hud.toast(this.weather.event, 3000);
      }
      this.weather.event = null;
    }
    this.sky.update(this.dayTime, this.fog, this.scene, [0, 90, 160, 260][s.shadows], this.weather.overcast);
    this.sky.tick(dt);
    this.sky.sun.position.add(_tmp.set(this.car.x, 0, this.car.z));
    this.sky.sun.target.position.set(this.car.x, 0, this.car.z);
    this.sky.sun.target.updateMatrixWorld();
    this.sky.follow(this.car.x, this.car.z);
    // fog thickens under cloud/rain — the atmosphere reads as ONE system
    this.fog.density = (1.35 / s.fogDistance) * (1 + 0.22 * this.weather.overcast + 0.5 * this.weather.rain);
    // wet road shading (terrain shader uniform; 0 until the material compiles)
    const wetU = this.terrainMaterial_wetUniform();
    if (wetU) wetU.value = this.weather.wet;
    // rain streaks follow the camera
    this.rainFX.update(dt, this.weather.rain, this.camera.position.x, this.camera.position.y, this.camera.position.z, this.weather.gustFX, this.weather.gustFZ);

    // car visuals
    this.updateCarVisual(false);

    // camera
    this.input.freeCamActive = this.rig.mode === 'free';
    this.rig.update(dt, this.car, inp, s.fov);
    this.input.endFrame();

    // grow the ENDLESS ROAD ahead of the car before anything samples it:
    // terrain chunks, lane paint, the minimap and the mesh worker all read
    // from the same segment store, so it must extend first.
    // Stream 8% inside the fog radius (+80 m headroom instead of +120): the
    // old margin drew terrain the fog had already fully swallowed — hundreds
    // of wasted chunk draws at the presets users actually run.
    const viewDist = s.fogDistance * 0.92 + 80;
    const near = this.world.path.nearest(this.car.x, this.car.z, this.roadHint);
    this.roadHint = near.i;
    const needS = near.s + (viewDist + 140) * 1.75 + 300;
    if (needS > this.world.path.length) {
      this.world.path.ensure(needS);
      const segs = this.world.path.packedNew();
      if (segs) {
        this.world.net.addPackedSegs(segs);
        this.chunks.pushRoads(segs); // transfers the buffer — net already ingested it
      }
    }

    // world streaming (chunk manager self-throttles)
    this.chunks.update(this.car.x, this.car.z, viewDist, s.terrainLod);
    // lane paint follows the live chunk set (one overlay built per frame max)
    this.markings.update(this.chunks.keys());
    // traffic lives and dies with the player (recycles around them)
    if (!this.paused && !this.photoMode) {
      this.traffic.update(dt, this.car.x, this.car.z);
      this.traffic.setNight(this.sky.daylight < 0.4);
    }
    // ghost car replays the best circuit lap alongside the player
    if (this.lap.active && this.ghostPlay.loaded) {
      const gp = this.ghostPlay.sample(this.lap.current);
      this.ghostMesh.visible = gp !== null;
      if (gp) {
        this.ghostMesh.position.set(gp.x, gp.y + 0.02, gp.z);
        this.ghostMesh.rotation.y = -gp.yaw;
      }
    } else {
      this.ghostMesh.visible = false;
    }
    // vegetation rebuilds are TIME-SLICED: rebuildAround() only stages the
    // job, tick() spends ~2.5 ms per frame placing instances. The old single
    // ~7k-ground-query rebuild hitched the main thread every 0.35 s while
    // streaming — a fat slice of the phone lag report.
    const keyStr = `${Math.floor(this.car.x / 128)},${Math.floor(this.car.z / 128)}|${this.chunks.chunksLive}`;
    this.propsTimer -= dt;
    if (keyStr !== this.lastChunkKeys && this.propsTimer <= 0) {
      this.lastChunkKeys = keyStr;
      this.propsTimer = 0.35;
      this.props.rebuildAround(this.car.x, this.car.z, this.chunks.keys());
    }
    this.props.tick(2.5);

    // systems
    this.skids.update(dt);
    this.particles.update(dt);

    // autopilot (after physics consumed this frame's input, computes next)
    this.updateAuto(dt);

    // audio (frame-rate based params) — SKIPPED while paused: step() ducks
    // every source to zero, and re-applying drive levels here each frame
    // would override that and drone forever (the 'sound never stops' bug).
    // The 2s unlock poke stays active in both states so a killed context
    // still self-heals, but a hidden tab stays suspended (rAF is stopped
    // while hidden, so the poke can't fight the suspend either).
    const rpmNorm = clamp((this.car.rpm - 900) / (7600 - 900), 0, 1);
    if (!this.paused && !this.photoMode) {
      const rearSlip = Math.max(
        Math.abs(this.car.wheels[2].slipAngle) + Math.abs(this.car.wheels[2].slipRatio) * 0.6,
        Math.abs(this.car.wheels[3].slipAngle) + Math.abs(this.car.wheels[3].slipRatio) * 0.6,
      );
      const suspImpact = Math.max(0, -this.car.vy);
      this.audio.update(dt, rpmNorm, this.car.engineLoad, rearSlip, this.car.speed, this.car.offRoad, !this.car.airborne, suspImpact);
      this.audio.setHorn(inp.horn);
      this.audio.setRain(this.weather.rain);
    }
    // sound self-heal: some browsers kill or never-start the context outside
    // gestures (strict autoplay, iOS media interruptions, device swaps). Every
    // 2s poke it — unlock() bootstraps if never built, resumes if suspended,
    // and is a cheap no-op when audio is healthy.
    this.audioWatch -= dt;
    if (this.audioWatch <= 0) {
      this.audioWatch = 2;
      this.audio.unlock();
    }

    // render
    // configure() every frame: the chain only rebuilds when the combination
    // changes, and settings can only be touched while paused — the old
    // `!paused` gate made bloom/vignette/grain/fxaa toggles appear dead.
    this.postfx.configure(s.bloom && s.materials > 0, s.vignette, s.grain, s.fxaa, this.time);
    this.postfx.render(dt);

    // HUD
    this.hud.update(dt, this.car, this.loop.stats, this.scoring, this.lap, s.showFps);
    this.telemetry.setVisible(s.showTelemetry);
    this.telemetry.update(this.car);
    this.menus.updateMapLive();
    // minimap roads refresh (car-relative window)
    this.minimapTimer -= dt;
    if (this.minimapTimer <= 0) {
      this.minimapTimer = 2;
      this.hud.setMinimapSegs(this.segsForMinimap());
    }

    // benchmark
    if (this.bench) {
      this.bench.t += dt;
      this.bench.sum += this.fpsAvg;
      this.bench.n++;
      if (this.bench.t > 5) this.finishBenchmark();
    } else {
      // thermal governor — wide deadband + quantized steps so the render
      // scale only changes when the device REALLY can't hold the target
      // (each change reallocates the drawing buffer: visible as a flash)
      this.govTimer += dt;
      if (this.govTimer > 4) {
        this.govTimer = 0;
        if (s.dynamicRes && !this.photoMode) {
          const target = this.touchDevice ? 46 : 56;
          let next = this.govScale;
          if (this.fpsAvg < target - 7) next = Math.max(0.55, next * 0.96);
          else if (this.fpsAvg > target + 8 && next < 1) next = Math.min(1, next * 1.04);
          next = Math.round(next * 50) / 50;
          if (next !== this.govScale) {
            this.govScale = next;
            this.applyPixelRatio();
          }
        }
      }
    }
  }

  private finishBenchmark() {
    const avg = this.bench!.sum / Math.max(1, this.bench!.n);
    this.bench = null;
    let preset: 'off' | 'low' | 'medium' | 'high' = 'off';
    if (this.touchDevice) {
      // phones: the bench runs at 'off' (fog 420, ~60 chunks, no bloom,
      // 0.65 scale) — a device that holds 50 FPS THERE will NOT hold medium
      // (fog 900 = ~3x the terrain window + bloom + 1.3 px ratio ≈ 4-5x the
      // GPU work). Auto-tuning phones straight to medium is exactly the
      // "LOT lag just in normal settings" report, so the ladder now caps at
      // 'low'; medium/high stay a deliberate manual choice.
      if (avg > 52) preset = 'low';
    } else {
      if (avg > 55) preset = 'high';
      else if (avg > 40) preset = 'medium';
      else if (avg > 26) preset = 'low';
    }
    this.settings.applyPreset(preset);
    this.applySettings('preset');
    try { localStorage.setItem(BENCH_KEY, '1'); } catch { /* ignore */ }
    this.hud.toast(`AUTO-TUNED: ${preset.toUpperCase()} (${avg.toFixed(0)} FPS)`, 3000);
  }

  startBenchmarkIfNeeded() {
    let benched = false;
    try { benched = localStorage.getItem(BENCH_KEY) === '1'; } catch { /* ignore */ }
    if (!benched) {
      this.settings.applyPreset(this.touchDevice ? 'off' : 'medium');
      this.applySettings('preset');
      this.bench = { t: 0, sum: 0, n: 0 };
      this.hud.toast('CALIBRATING GRAPHICS FOR YOUR DEVICE…', 4000);
    }
  }

  private updateCarVisual(_force: boolean) {
    const car = this.car;
    const g = this.carVisual.group;
    g.position.set(car.x, car.y, car.z);
    // physics yaw (forward = +X rotated by yaw in XZ) -> three.js rotation.y = -yaw
    g.rotation.y = -car.yaw;
    // pitch/roll: physics pitch = nose-up positive (slopePitch = atan2(ghR - ghF)) with forward +X;
    // in car local space (forward +X), nose-up = rotation about local -Z ... use local axes:
    // rotation.z = pitch (around left axis Z? local left is +Z) — pitch nose-up rotates around local left axis (Z) negatively.
    this.carVisual.bodyGroup.rotation.z = car.pitch;
    this.carVisual.bodyGroup.rotation.x = car.roll;
    // wheels: steer + spin + suspension travel
    for (let i = 0; i < 4; i++) {
      const w = car.wheels[i];
      const vis = this.carVisual.wheels[i];
      vis.rotation.y = -w.steerAngle;
      vis.position.y = 0.335 - w.compression;
    }
    this.updateWheelSpin();
    // brake lights
    const braking = this.carInput.brake > 0.15 || this.carInput.handbrake;
    (this.carVisual.brakeLights.material as THREE.MeshBasicMaterial).color.setHex(braking ? 0xff2a1a : 0x330505);
    // brake disc glow: rotors shine after hard braking from real speed
    const brakeGlow = clamp(this.carInput.brake * clamp((car.speed * 3.6 - 40) / 70, 0, 1), 0, 1);
    this.carVisual.setBrakeGlow(brakeGlow);
    // headlight BEAM: ramps in as dusk falls; pool+spot driven by one scalar
    const night01 = clamp((0.45 - this.sky.daylight) / 0.45, 0, 1);
    this.carVisual.setBeam(night01);
    // headlights: bright lenses after dusk (brake lights were already wired)
    this.carVisual.setHeadlights(this.sky.daylight < 0.4);
  }

  private updateWheelSpin() {
    for (let i = 0; i < 4; i++) {
      const vis = this.carVisual.wheels[i];
      const spin = (vis as unknown as { spin: THREE.Group }).spin;
      // axle is local +Z (car-left): forward roll (omega>0) spins about -Z
      spin.rotation.z = -this.wheelSpin[i];
    }
  }

  start() {
    this.loop.start();
  }

  stop() {
    this.loop.stop();
  }

  // boot async init is folded into constructor; expose world gen stats
  stats() {
    return {
      roadSegs: this.world.net.segs.length,
      chunks: this.chunks.chunksLive,
      queue: this.chunks.queueLen,
      trees: this.props.activeTreeCount,
      fps: this.fpsAvg,
      govScale: this.govScale,
    };
  }
}

const _tmp = new THREE.Vector3();

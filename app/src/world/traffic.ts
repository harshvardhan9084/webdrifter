// ADVANCED PASS — Traffic: sparse AI cars living on the endless road.
//
// Design: every car is TWO merged-geometry meshes (body + lights) → 2 draw
// calls each, ≤ 12 total at max density. They ride the same procedural path
// the player drives: right-lane traffic flows WITH you, left-lane traffic
// comes AT you (right-hand road rules) — dodging oncomers at speed is the
// point. Simple kinematics: accel toward a cruise target, brake for anything
// in the forward cone (player or another AI), respawn around the player when
// left far behind. Pure positioning math rides path.pointAt(); collisions are
// exported as circles the game resolves against the player car.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { RoadPath } from './roadpath';
import { hash2 } from '../core/mathx';

const LANE_OFFSET = 2.7;      // lane center from the road axis (m)
const CAR_R = 1.15;           // collision circle radius
const RESPAWN_DIST = 470;     // recycle beyond this (m)
const RESPAWN_AHEAD = 170;    // spawn window ahead (min)
const RESPAWN_AHEAD_MAX = 360;

interface TrafficCar {
  s: number;            // arc position along the path
  dir: 1 | -1;          // +1 with the flow, -1 oncoming
  v: number;            // current speed m/s
  cruise: number;       // preferred speed
  mesh: THREE.Group;
  painted: boolean;     // distinct paint index (round-robin)
}

/** muted civilian palette (linear-ish sRGB hex) — nothing screams for attention */
const PAINTS = [0xb8bcc4, 0x5a6470, 0x7a4a3a, 0x37465c, 0x8f8a7c, 0x27343c, 0x6e5f46];

function coloredBox(
  w: number, h: number, d: number,
  x: number, y: number, z: number,
  rz: number, hex: number,
): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rz !== 0) g.rotateZ(rz);
  g.translate(x, y, z);
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** merged low-poly civilian car (X forward, Y up, Z left — same as the player
    car). One Lambert mesh with baked vertex colors + one Basic mesh for the
    lights (dimmed by day, bright at night). */
function buildTrafficCar(paintIdx: number, lightsMat: THREE.MeshBasicMaterial, bodyMat: THREE.MeshLambertMaterial): THREE.Group {
  const paint = PAINTS[paintIdx % PAINTS.length];
  const DARK = 0x14161a;
  const glass = 0x1a242e;
  const bodyGeos: THREE.BufferGeometry[] = [];
  const add = (...parts: THREE.BufferGeometry[]) => bodyGeos.push(...parts);

  add(coloredBox(4.1, 0.52, 1.72, 0, 0.52, 0, 0, paint));            // main hull
  add(coloredBox(1.9, 0.5, 1.56, -0.25, 0.98, 0, 0, paint));         // cabin
  add(coloredBox(0.6, 0.36, 1.5, 0.85, 0.95, 0, -0.4, glass));       // windshield
  add(coloredBox(0.55, 0.34, 1.46, -1.12, 0.95, 0, 0.42, glass));    // rear glass
  add(coloredBox(4.24, 0.18, 1.78, 0, 0.26, 0, 0, DARK));            // skirt/bumper band
  for (const [wx, wz] of [[1.32, 0.82], [1.32, -0.82], [-1.3, 0.82], [-1.3, -0.82]]) {
    add(coloredBox(0.62, 0.62, 0.24, wx, 0.31, wz, 0, DARK));        // wheels
  }
  const body = new THREE.Mesh(mergeGeometries(bodyGeos, false)!, bodyMat);
  body.castShadow = true;

  // lights: separate mesh, vertex colors (white heads, red tail bar), one
  // basic material whose overall brightness the traffic system toggles
  const lightGeos = [
    coloredBox(0.08, 0.12, 0.34, 2.06, 0.58, 0.55, 0, 0xfff6dc),
    coloredBox(0.08, 0.12, 0.34, 2.06, 0.58, -0.55, 0, 0xfff6dc),
    coloredBox(0.08, 0.13, 1.5, -2.06, 0.6, 0, 0, 0xff2a1a),
  ];
  const lights = new THREE.Mesh(mergeGeometries(lightGeos, false)!, lightsMat);

  const group = new THREE.Group();
  group.add(body, lights);
  return group;
}

export class Traffic {
  group = new THREE.Group();
  count: number;
  private cars: TrafficCar[] = [];
  private path: RoadPath;
  private lightsMat: THREE.MeshBasicMaterial;
  private bodyMat: THREE.MeshLambertMaterial;
  private paintCursor = 0;
  private hint = 0;   // nearest() node hint — avoids full scans per frame

  constructor(path: RoadPath, count: number) {
    this.path = path;
    this.lightsMat = new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x8a8a8a });
    this.bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.count = Math.max(0, Math.round(count));
    for (let i = 0; i < this.count; i++) this.spawnCar(true);
    this.group.visible = this.count > 0;
  }

  setCount(n: number) {
    const c = Math.max(0, Math.min(8, Math.round(n)));
    while (this.cars.length > c) {
      const car = this.cars.pop()!;
      this.group.remove(car.mesh);
    }
    while (this.cars.length < c) this.spawnCar(true);
    this.count = c;
    this.group.visible = c > 0;
  }

  private spawnCar(initial: boolean) {
    const dir: 1 | -1 = hash2(this.cars.length, 91, 7) < 0.58 ? 1 : -1;
    const mesh = buildTrafficCar(this.paintCursor++, this.lightsMat, this.bodyMat);
    this.group.add(mesh);
    const car: TrafficCar = {
      s: 0, dir,
      v: 0, cruise: 12.5 + hash2(this.paintCursor, 37, 11) * 7,
      mesh, painted: true,
    };
    this.cars.push(car);
    this.respawn(car, initial, 0, 0);
  }

  /** place a car on the path around the player, avoiding overlaps */
  private respawn(car: TrafficCar, initial: boolean, px: number, pz: number) {
    const near = this.path.nearest(px, pz, 0);
    const base = initial ? Math.min(this.path.length * 0.5, 120) : near.s;
    const ahead = RESPAWN_AHEAD + Math.random() * (RESPAWN_AHEAD_MAX - RESPAWN_AHEAD);
    let s = base + (initial ? ahead * (0.4 + Math.random() * 0.9) : ahead);
    if (car.dir === -1) s = base + ahead * (1 + Math.random() * 0.8);
    s = Math.max(30, Math.min(this.path.length - 40, s));
    // keep 26 m of clearance from cars already on the same lane/direction
    for (let tries = 0; tries < 8; tries++) {
      let clash = false;
      for (const o of this.cars) {
        if (o === car || o.dir !== car.dir) continue;
        if (Math.abs(o.s - s) < 26) { clash = true; s += 30; break; }
      }
      if (!clash) break;
    }
    car.s = s;
    car.v = car.cruise * (0.5 + Math.random() * 0.5);
  }

  setNight(on: boolean) {
    this.lightsMat.color.setHex(on ? 0xffffff : 0x777777);
  }

  /** advance the fleet. Player pos decides recycling + braking behavior. */
  update(dt: number, px: number, pz: number) {
    if (this.count === 0) return;
    const near = this.path.nearest(px, pz, this.hint);
    this.hint = near.i;
    const playerS = near.s;
    const L = this.path.length;

    for (const car of this.cars) {
      // ---- look-ahead braking (player + other AI in the same lane) ----
      const scan = 7 + car.v * 1.5;
      let target = car.cruise;
      // other AI: ahead within scan on the same direction
      for (const o of this.cars) {
        if (o === car || o.dir !== car.dir) continue;
        let gap = (o.s - car.s) * car.dir;
        if (gap > 0 && gap < scan + 8) target = Math.min(target, Math.max(2, o.v * 0.92 - (scan + 8 - gap) * 0.3));
      }
      // player: brake if inside the forward corridor
      {
        const look = car.s + scan * car.dir;
        const p = this.path.pointAt(Math.max(30, Math.min(L - 10, look)));
        const rx = Math.sin(p.heading), rz = -Math.cos(p.heading); // right of path heading
        const ox = car.dir === 1 ? rx : -rx;
        const oz = car.dir === 1 ? rz : -rz;
        const laneX = p.x + ox * (car.dir === 1 ? LANE_OFFSET : LANE_OFFSET);
        const laneZ = p.z + oz * (car.dir === 1 ? LANE_OFFSET : LANE_OFFSET);
        const fx = Math.cos(p.heading) * car.dir, fz = Math.sin(p.heading) * car.dir;
        const dx = px - laneX, dz = pz - laneZ;
        const fwd = dx * fx + dz * fz;
        const lat = dx * -fz + dz * fx;
        if (fwd > -2 && fwd < scan + 12 && Math.abs(lat) < 3.6) {
          target = Math.min(target, Math.max(0, (fwd - 6) * 0.8));
        }
      }
      // ---- simple longitudinal dynamics ----
      if (car.v < target) car.v = Math.min(target, car.v + 4.2 * dt);
      else car.v = Math.max(target, car.v - 8.5 * dt);
      car.s += car.v * car.dir * dt;
      if (car.s < 25) car.s = L - 60;          // wrapped at path start
      if (car.s > L - 30) car.s = Math.max(30, L - 30);

      // ---- recycle when the player leaves them far behind ----
      const distP = Math.hypot(car.mesh.position.x - px, car.mesh.position.z - pz);
      if (!Number.isNaN(distP) && (distP > RESPAWN_DIST || (car.v < 0.5 && distP > 240))) {
        this.respawn(car, false, px, pz);
      }

      // ---- pose ----
      const ss = Math.max(30, Math.min(L - 10, car.s));
      const p = this.path.pointAt(ss);
      const rx = Math.sin(p.heading), rz = -Math.cos(p.heading);
      const ox = rx * car.dir, oz = rz * car.dir; // dir -1 = oncoming = player-left
      car.mesh.position.set(
        p.x + ox * LANE_OFFSET,
        p.y,
        p.z + oz * LANE_OFFSET,
      );
      const yaw = car.dir === 1 ? p.heading : p.heading + Math.PI;
      car.mesh.rotation.y = -yaw;
    }
  }

  /** collision circles [x, z, r] for cars within reach of (x,z) */
  collectCircles(x: number, z: number, reach: number, out: number[]) {
    for (const car of this.cars) {
      const p = car.mesh.position;
      const dx = p.x - x, dz = p.z - z;
      if (dx * dx + dz * dz > (reach + CAR_R + 2) * (reach + CAR_R + 2)) continue;
      out.push(p.x, p.z, CAR_R);
    }
  }

  /** nearest traffic distance to a point (player HUD/brake hints) */
  nearestDist(x: number, z: number): number {
    let best = Infinity;
    for (const car of this.cars) {
      const p = car.mesh.position;
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < best) best = d;
    }
    return best;
  }
}

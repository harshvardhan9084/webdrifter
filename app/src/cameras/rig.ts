// Camera rig: chase, chase-far, hood, orbit, top, cinematic, free, photo.
// Spring-damped follow, speed-reactive FOV/distance, terrain-clamped.

import * as THREE from 'three';
import { damp, clamp } from '../core/mathx';
import type { CarState } from '../vehicle/carphys';
import type { InputState } from '../core/input';

export type CamMode = 'chase' | 'chasefar' | 'hood' | 'orbit' | 'top' | 'cinematic' | 'free' | 'photo';

export const CAM_ORDER: CamMode[] = ['chase', 'chasefar', 'hood', 'orbit', 'top', 'cinematic', 'free'];
export const CAM_LABEL: Record<CamMode, string> = {
  chase: 'CHASE', chasefar: 'CHASE FAR', hood: 'HOOD', orbit: 'ORBIT',
  top: 'TOP', cinematic: 'CINEMATIC', free: 'FREE CAM', photo: 'PHOTO',
};

const _v = new THREE.Vector3();
const _look = new THREE.Vector3();

export class CameraRig {
  mode: CamMode = 'chase';
  private orbitYaw = 0;
  private orbitPitch = 0.32;
  private orbitDist = 9;
  private chaseLook = 0;   // temporary look-around offset in chase modes (auto-recenters)
  private chaseZoom = 1;   // persistent pinch-zoom factor for chase modes
  private cineTimer = 0;
  private cineAngle = 0;
  private cineDist = 8;
  private cineHeight = 2.4;
  private pos = new THREE.Vector3(0, 5, -10);
  private lookAt = new THREE.Vector3();
  private shake = 0;
  private freePos = new THREE.Vector3(0, 8, -14);
  private freeYaw = 0;
  private freePitch = -0.3;
  private groundY = (x: number, z: number) => 0;

  fovBoost = true;
  shakeEnabled = true;

  constructor(private cam: THREE.PerspectiveCamera) {}

  setGroundFn(f: (x: number, z: number) => number) {
    this.groundY = f;
  }

  next(): CamMode {
    const i = CAM_ORDER.indexOf(this.mode);
    this.mode = CAM_ORDER[(i + 1) % CAM_ORDER.length];
    return this.mode;
  }

  set(m: CamMode) {
    this.mode = m;
    if (m === 'free') {
      // seed free cam near current view: free view looks ALONG +f, so seed
      // freeYaw from the current view direction (lookAt - pos)
      this.freePos.copy(this.pos);
      const dir = _v.copy(this.lookAt).sub(this.pos);
      this.freeYaw = Math.atan2(dir.z, dir.x);
      this.freePitch = Math.asin(clamp(dir.y / Math.max(0.001, dir.length()), -1, 1));
    }
    if (m === 'photo') {
      this.orbitYaw = 0.6;
      this.orbitPitch = 0.28;
    }
  }

  kick(amount: number) {
    this.shake = Math.min(1.5, this.shake + amount);
  }

  update(dt: number, car: CarState, input: InputState, baseFov: number) {
    const speed = car.speed;

    // orbit look input applies in orbit/photo/free
    if (this.mode === 'orbit' || this.mode === 'photo') {
      this.orbitYaw -= input.lookX;
      this.orbitPitch = clamp(this.orbitPitch + input.lookY, 0.05, 1.35);
      this.orbitDist = clamp(this.orbitDist * input.zoom, 3.2, 60);
    } else if (this.mode === 'free') {
      this.freeYaw -= input.lookX * 1.4;
      this.freePitch = clamp(this.freePitch + input.lookY * 1.4, -1.4, 1.4);
    } else if (this.mode === 'chase' || this.mode === 'chasefar') {
      // drag to peek around while driving; recenters when released
      // (+ = drag right turns the view right, matching orbit/free conventions)
      this.chaseLook += input.lookX;
      this.chaseLook = clamp(this.chaseLook, -2.4, 2.4);
      if (Math.abs(input.lookX) < 1e-4) this.chaseLook = damp(this.chaseLook, 0, 2.2, dt);
      this.chaseZoom = clamp(this.chaseZoom * input.zoom, 0.55, 2.0);
    }

    let wantFov = baseFov;

    switch (this.mode) {
      case 'chase':
      case 'chasefar': {
        const far = this.mode === 'chasefar';
        // tighter than before: at 180 km/h the old (7.2 + v*0.09) shrank the
        // car to a speck in the wide phone FOV. Still pulls back with speed,
        // just half as fast.
        const dist = ((far ? 9.4 : 6.6) + speed * 0.055) * this.chaseZoom;
        const height = ((far ? 3.3 : 2.3) + speed * 0.013) * (0.75 + 0.25 * this.chaseZoom);
        // behind car along its heading (+ look-around offset), damped
        const lookYaw = car.yaw + this.chaseLook;
        const backX = -Math.cos(lookYaw), backZ = -Math.sin(lookYaw);
        const tx = car.x + backX * dist;
        const tz = car.z + backZ * dist;
        const ty = car.y + height;
        const lambda = 5.2 + speed * 0.05;
        this.pos.x = damp(this.pos.x, tx, lambda, dt);
        this.pos.y = damp(this.pos.y, ty, 6.5, dt);
        this.pos.z = damp(this.pos.z, tz, lambda, dt);
        // drift framing: look INTO the slide. The base look rides the velocity
        // vector; on top of that the target shifts toward the tail's direction
        // (perpendicular of heading, scaled by slip angle) so a drift keeps the
        // counter-steer and the slide direction both in frame instead of
        // pointing the camera at the road ahead while the car goes sideways.
        const slipRaw = Math.atan2(car.vz, car.vx) - car.yaw;
        const slip = Math.atan2(Math.sin(slipRaw), Math.cos(slipRaw));
        const drift01 = Math.min(1, Math.abs(car.driftAngleDeg) / 35);
        const frameK = 2.4 * drift01;
        _look.set(
          car.x + car.vx * 0.18 - Math.sin(car.yaw) * slip * frameK,
          car.y + 0.85,
          car.z + car.vz * 0.18 + Math.cos(car.yaw) * slip * frameK,
        );
        this.lookAt.lerp(_look, 1 - Math.exp(-9 * dt));
        if (this.fovBoost) wantFov = baseFov + clamp(speed * 0.20, 0, 9) + drift01 * 2.5;
        break;
      }
      case 'hood': {
        const fx = Math.cos(car.yaw), fz = Math.sin(car.yaw);
        this.pos.set(car.x + fx * 0.4, car.y + 1.06, car.z + fz * 0.4);
        _look.set(car.x + fx * 30, car.y + 0.4, car.z + fz * 30);
        this.lookAt.copy(_look);
        if (this.fovBoost) wantFov = baseFov + clamp(speed * 0.3, 0, 16);
        break;
      }
      case 'orbit':
      case 'photo': {
        const d = this.orbitDist;
        const cy = Math.cos(this.orbitPitch), sy = Math.sin(this.orbitPitch);
        const tx = car.x + Math.sin(this.orbitYaw) * d * cy;
        const tz = car.z + Math.cos(this.orbitYaw) * d * cy;
        const ty = car.y + 0.8 + d * sy;
        this.pos.set(tx, ty, tz);
        this.lookAt.set(car.x, car.y + 0.7, car.z);
        if (this.mode === 'photo') this.orbitYaw += dt * 0.06; // slow auto-orbit
        break;
      }
      case 'top': {
        this.pos.set(car.x - Math.cos(car.yaw) * 0.001, car.y + 26, car.z + 0.001);
        this.lookAt.set(car.x, car.y, car.z);
        break;
      }
      case 'cinematic': {
        this.cineTimer -= dt;
        if (this.cineTimer <= 0) {
          this.cineTimer = 3.2 + Math.random() * 2.5;
          this.cineAngle = Math.random() * Math.PI * 2;
          this.cineDist = 5.5 + Math.random() * 9;
          this.cineHeight = 0.6 + Math.random() * 3.4;
        }
        const tx = car.x + Math.sin(this.cineAngle) * this.cineDist;
        const tz = car.z + Math.cos(this.cineAngle) * this.cineDist;
        this.pos.x = damp(this.pos.x, tx, 2.2, dt);
        this.pos.y = damp(this.pos.y, car.y + this.cineHeight, 2.4, dt);
        this.pos.z = damp(this.pos.z, tz, 2.2, dt);
        this.lookAt.lerp(_v.set(car.x, car.y + 0.6, car.z), 1 - Math.exp(-5 * dt));
        break;
      }
      case 'free': {
        const f = 26 * dt;
        const fx = Math.cos(this.freeYaw), fz = Math.sin(this.freeYaw);
        if (input.flyF || input.flyB) {
          this.freePos.x += (input.flyF - input.flyB) * fx * f;
          this.freePos.z += (input.flyF - input.flyB) * fz * f;
        }
        if (input.flyL || input.flyR) {
          // screen-right for a camera looking along (fx, fz) is (-fz, fx)
          this.freePos.x += (input.flyR - input.flyL) * -fz * f;
          this.freePos.z += (input.flyR - input.flyL) * fx * f;
        }
        this.freePos.y += (input.flyUp - input.flyDown) * f;
        this.pos.copy(this.freePos);
        const cp = Math.cos(this.freePitch), sp = Math.sin(this.freePitch);
        // look ALONG +f (W moves where you look)
        this.lookAt.set(
          this.freePos.x + fx * cp,
          this.freePos.y + sp,
          this.freePos.z + fz * cp,
        );
        break;
      }
    }

    // terrain clamp: keep the eye above the ground with a little clearance —
    // the analytic sample sits below the coarse LOD mesh in dips, and a
    // margin-0 clamp left the camera INSIDE hillsides when the car went
    // off-road across slopes
    const gy = this.groundY(this.pos.x, this.pos.z) + 1.1;
    if (this.pos.y < gy) this.pos.y = gy;

    // shake
    if (this.shakeEnabled && this.shake > 0.001 && this.mode !== 'photo') {
      const s = this.shake * 0.12;
      this.pos.x += (Math.random() - 0.5) * s;
      this.pos.y += (Math.random() - 0.5) * s;
      this.pos.z += (Math.random() - 0.5) * s;
    }
    this.shake = damp(this.shake, 0, 7, dt);

    this.cam.position.copy(this.pos);
    this.cam.lookAt(this.lookAt);
    this.cam.fov = damp(this.cam.fov, wantFov, 6, dt);
    this.cam.updateProjectionMatrix();
  }
}

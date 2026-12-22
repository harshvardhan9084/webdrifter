// Skid marks: instanced dark quads laid behind slipping tires. Ring buffer.
// Modes: fading (color lerps back to asphalt over time) or persistent.

import * as THREE from 'three';

const MAX = 900;

export class SkidMarks {
  mesh: THREE.InstancedMesh;
  private cursor = 0;
  private ages: Float32Array;
  private baseColors: Float32Array;
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private up = new THREE.Vector3(0, 1, 0);
  private scale = new THREE.Vector3();
  private pos = new THREE.Vector3();
  enabled = true;
  persistent = false;

  constructor() {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2); // flat on ground
    const mat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.ages = new Float32Array(MAX);
    this.baseColors = new Float32Array(MAX * 3);
    // init all colors to road-ish (transparent black via color darkening trick)
    const c = new THREE.Color(0.05, 0.05, 0.06);
    for (let i = 0; i < MAX; i++) {
      this.mesh.setColorAt(i, c);
      this.baseColors[i * 3] = c.r; this.baseColors[i * 3 + 1] = c.g; this.baseColors[i * 3 + 2] = c.b;
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  }

  /** lay a mark segment from (x0,z0,y0) to (x1,z1,y1) */
  add(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, width: number, dark: number) {
    if (!this.enabled) return;
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX;
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.02) return;
    const ang = Math.atan2(dz, dx);
    this.q.setFromAxisAngle(this.up, -ang + Math.PI / 2);
    this.pos.set((x0 + x1) / 2, (y0 + y1) / 2 + 0.03, (z0 + z1) / 2);
    this.scale.set(width, 1, len + 0.05);
    this.m4.compose(this.pos, this.q, this.scale);
    this.mesh.setMatrixAt(i, this.m4);
    this.mesh.instanceMatrix.needsUpdate = true;
    const c = new THREE.Color(0.02 * dark, 0.02 * dark, 0.023 * dark);
    this.mesh.setColorAt(i, c);
    this.baseColors[i * 3] = c.r; this.baseColors[i * 3 + 1] = c.g; this.baseColors[i * 3 + 2] = c.b;
    this.ages[i] = 0;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    if (this.mesh.count < MAX) this.mesh.count = Math.min(MAX, Math.max(this.mesh.count, i + 1));
  }

  update(dt: number) {
    if (this.persistent) return;
    // fade colors toward road gray
    const target = new THREE.Color(0.17, 0.175, 0.19);
    const c = new THREE.Color();
    let dirty = false;
    for (let i = 0; i < this.mesh.count; i++) {
      this.ages[i] += dt;
      if (this.ages[i] > 14) continue; // fully faded
      const t = Math.min(1, this.ages[i] / 14);
      const b0 = this.baseColors[i * 3], b1 = this.baseColors[i * 3 + 1], b2 = this.baseColors[i * 3 + 2];
      c.setRGB(
        b0 + (target.r - b0) * t,
        b1 + (target.g - b1) * t,
        b2 + (target.b - b2) * t,
      );
      this.mesh.setColorAt(i, c);
      dirty = true;
    }
    if (dirty && this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  clear() {
    this.mesh.count = 0;
    this.cursor = 0;
  }
}

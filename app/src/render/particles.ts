// Tire smoke / dust particles: single THREE.Points draw call, per-particle
// size + alpha via custom shader. Pooled, zero allocations in steady state.

import * as THREE from 'three';

const MAX = 320;

function softTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.28)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export class Particles {
  points: THREE.Points;
  private pos: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private maxLife: Float32Array;
  private size: Float32Array;
  private alpha: Float32Array;
  private growth: Float32Array;
  private cursor = 0;
  private geo: THREE.BufferGeometry;
  amount = 1;

  constructor() {
    this.pos = new Float32Array(MAX * 3);
    this.vel = new Float32Array(MAX * 3);
    this.life = new Float32Array(MAX);
    this.maxLife = new Float32Array(MAX);
    this.size = new Float32Array(MAX);
    this.alpha = new Float32Array(MAX);
    this.growth = new Float32Array(MAX);
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('psize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('palpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { map: { value: softTexture() } },
      vertexShader: `
        attribute float psize;
        attribute float palpha;
        varying float vAlpha;
        void main() {
          vAlpha = palpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          // was 240: at the tighter chase distance a grown sprite covered the
          // whole road behind the car as a white flare
          gl_PointSize = min(psize * (170.0 / -mv.z), 96.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D map;
        varying float vAlpha;
        void main() {
          vec4 c = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(c.rgb, c.a * vAlpha);
        }`,
    });
    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false;
    // park all particles out of sight
    for (let i = 0; i < MAX; i++) this.pos[i * 3 + 1] = -1000;
  }

  spawn(x: number, y: number, z: number, vx: number, vz: number, size: number, life: number, growth: number) {
    if (this.amount <= 0.01) return;
    if (Math.random() > this.amount) return;
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx * 0.25 + (Math.random() - 0.5) * 1.6;
    this.vel[i * 3 + 1] = 1.1 + Math.random() * 1.4;
    this.vel[i * 3 + 2] = vz * 0.25 + (Math.random() - 0.5) * 1.6;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.size[i] = size;
    this.growth[i] = growth;
    // 0.5 alpha + bloom turned every slip into a blinding white orb; 0.3
    // reads as smoke, not a flare
    this.alpha[i] = 0.3;
  }

  update(dt: number) {
    for (let i = 0; i < MAX; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.pos[i * 3 + 1] = -1000;
        this.alpha[i] = 0;
        continue;
      }
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.vel[i * 3] *= 1 - 0.7 * dt;
      this.vel[i * 3 + 2] *= 1 - 0.7 * dt;
      const t = this.life[i] / this.maxLife[i];
      this.alpha[i] = Math.min(0.3, t * 0.62);
      this.size[i] += this.growth[i] * dt;
    }
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.psize as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.palpha as THREE.BufferAttribute).needsUpdate = true;
  }
}

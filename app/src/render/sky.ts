// Sky dome + sun/day cycle + light rig + procedural cloud layer. No textures.
// Clouds are fbm noise sampled where the view ray hits a virtual ceiling plane
// — only paid on sky pixels, drifts slowly with time, dims with the sun.

import * as THREE from 'three';

const VERT = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAG = `
varying vec3 vDir;
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
uniform float haze;
uniform float uTime;
uniform float uDaylight;

float skyHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float skyNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = skyHash(i);
  float b = skyHash(i + vec2(1.0, 0.0));
  float c = skyHash(i + vec2(0.0, 1.0));
  float d = skyHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float skyFbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * skyNoise(p);
    p = p * 2.13 + vec2(7.7, 3.1);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec3 dir = normalize(vDir);
  float t = clamp(dir.y * 1.4 + 0.12, 0.0, 1.0);
  vec3 col = mix(horizonColor, topColor, pow(t, 0.7));
  float sun = max(dot(dir, normalize(sunDir)), 0.0);
  col += sunColor * pow(sun, 220.0) * 2.2;          // disc
  col += sunColor * pow(sun, 8.0) * 0.28 * haze;    // glow
  // stars: 3D hash grid on the view ray — only sky pixels pay for it, and
  // they fade in with the daylight floor so dusk gets a soft sprinkle first
  float night = 1.0 - clamp(uDaylight * 1.6, 0.0, 1.0);
  if (night > 0.01 && dir.y > -0.04) {
    vec3 sp = dir * 90.0;
    vec3 cell = floor(sp);
    float hsh = fract(sin(dot(cell, vec3(12.989, 78.233, 37.719))) * 43758.5453);
    vec3 fp = fract(sp) - 0.5;
    float star = smoothstep(0.16, 0.0, length(fp)) * step(0.982, hsh);
    float tw = 0.55 + 0.45 * sin(uTime * (1.6 + hsh * 2.6) + hsh * 6.28);
    col += vec3(0.92, 0.95, 1.0) * star * tw * night * smoothstep(-0.02, 0.14, dir.y);
  }
  // moon: soft disc parked opposite the sun + a faint halo
  vec3 md = normalize(-sunDir);
  float m = max(dot(dir, md), 0.0);
  col += vec3(0.93, 0.95, 1.04) * (smoothstep(0.99965, 0.99985, m) * 1.5 + pow(m, 90.0) * 0.10) * night;
  // cloud layer: ray hits a virtual ceiling plane, fbm shapes the cover
  if (dir.y > 0.015) {
    vec2 cp = dir.xz / (dir.y + 0.14) * 1.9;
    cp += vec2(uTime * 0.0085, uTime * 0.0031);
    float cl = skyFbm(cp * 2.35);
    cl = smoothstep(0.52, 0.74, cl);
    cl *= smoothstep(0.015, 0.14, dir.y);           // dissolve at the horizon
    float shade = 0.55 + 0.45 * skyNoise(cp * 5.2 + vec2(0.0, uTime * 0.004));
    vec3 cloudCol = mix(vec3(1.02, 1.0, 0.97), sunColor * 1.05, 0.3) * shade;
    cloudCol = mix(cloudCol * 0.22, cloudCol, clamp(uDaylight + 0.15, 0.0, 1.0));
    col = mix(col, cloudCol, cl * 0.78);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

export class Sky {
  mesh: THREE.Mesh;
  sun: THREE.DirectionalLight;
  ambient: THREE.HemisphereLight;
  private mat: THREE.ShaderMaterial;
  /** current sun elevation factor 0..1 (used by fog/lighting sync) */
  daylight = 1;

  constructor() {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x2e63b8) },
        horizonColor: { value: new THREE.Color(0xaee0f2) },
        sunColor: { value: new THREE.Color(0xfff2cc) },
        sunDir: { value: new THREE.Vector3(0.5, 0.6, 0.3) },
        haze: { value: 1 },
        uTime: { value: 0 },
        uDaylight: { value: 1 },
      },
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), this.mat);
    this.mesh.scale.setScalar(4000);
    this.mesh.frustumCulled = false;

    this.sun = new THREE.DirectionalLight(0xffffff, 2.6);
    this.sun.position.set(300, 500, 200);
    this.ambient = new THREE.HemisphereLight(0xbdd8ff, 0x4a523f, 0.9);
  }

  /** time in hours 0..24; fogTarget color gets synced for seamless horizon */
  update(timeHours: number, fog: THREE.Fog | THREE.FogExp2, scene: THREE.Scene, shadowRange: number) {
    // sun angle: sunrise 6h, sunset 19h
    const dayT = (timeHours - 6) / 13;              // 0..1 across the day
    const elev = Math.sin(Math.PI * Math.min(1, Math.max(0, dayT)));
    const azimuth = Math.PI * dayT * 1.15 + 0.4;
    const dir = new THREE.Vector3(Math.cos(azimuth), Math.max(elev, -0.25), Math.sin(azimuth) * 0.6).normalize();
    this.daylight = Math.min(1, Math.max(0, elev * 1.4));

    this.mat.uniforms.sunDir.value.copy(dir);
    // palette by elevation
    const top = new THREE.Color(0x2e63b8).lerp(new THREE.Color(0x0a1030), 1 - this.daylight);
    const horizon = new THREE.Color(0xaee0f2)
      .lerp(new THREE.Color(0xffb26b), Math.max(0, 1 - Math.abs(elev - 0.12) * 3.2) * 0.85)
      .lerp(new THREE.Color(0x10162c), 1 - this.daylight);
    const sunCol = new THREE.Color(0xfff0c9).lerp(new THREE.Color(0xff8b3d), Math.max(0, 1 - elev * 2.4));
    this.mat.uniforms.topColor.value.copy(top);
    this.mat.uniforms.horizonColor.value.copy(horizon);
    this.mat.uniforms.sunColor.value.copy(sunCol);
    this.mat.uniforms.uDaylight.value = this.daylight;

    // lights — directional does the modeling, ambient only lifts the shadows
    // (a heavy ambient flattens slopes into the melted-plastic look)
    this.sun.position.copy(dir).multiplyScalar(600);
    this.sun.intensity = 2.85 * Math.max(0.12, elev);
    this.sun.color.copy(sunCol).lerp(new THREE.Color(0xffffff), 0.55);
    this.ambient.intensity = 0.22 + 0.62 * this.daylight;
    this.ambient.color.copy(horizon).lerp(new THREE.Color(0xbdd8ff), 0.5);

    // fog matches horizon
    fog.color.copy(horizon).lerp(top, 0.25);

    // shadow camera follows origin-ish (game sets position each frame)
    const c = this.sun.shadow.camera as THREE.OrthographicCamera;
    c.left = -shadowRange; c.right = shadowRange;
    c.top = shadowRange; c.bottom = -shadowRange;
    c.near = 50; c.far = 1500;
    c.updateProjectionMatrix();

    this.mesh.position.set(scene.position.x, 0, scene.position.z);
    // keep sky centered on camera via game (mesh.position set externally)
  }

  /** advance cloud drift (call with real elapsed seconds each frame) */
  tick(dt: number) {
    this.mat.uniforms.uTime.value += dt;
  }

  follow(x: number, z: number) {
    this.mesh.position.set(x, 0, z);
  }

  /** keep the dome inside the camera far plane so the gradient always fills the sky */
  setExtent(viewDist: number) {
    this.mesh.scale.setScalar(Math.max(500, viewDist * 0.95));
  }
}

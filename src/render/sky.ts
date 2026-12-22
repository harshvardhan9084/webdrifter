// Sky dome + sun/day cycle + light rig. Cheap gradient shader, no textures.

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
void main() {
  float t = clamp(vDir.y * 1.4 + 0.12, 0.0, 1.0);
  vec3 col = mix(horizonColor, topColor, pow(t, 0.7));
  float sun = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
  col += sunColor * pow(sun, 220.0) * 2.2;          // disc
  col += sunColor * pow(sun, 8.0) * 0.28 * haze;    // glow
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
      },
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), this.mat);
    this.mesh.scale.setScalar(4000);
    this.mesh.frustumCulled = false;

    this.sun = new THREE.DirectionalLight(0xffffff, 2.6);
    this.sun.position.set(300, 500, 200);
    this.ambient = new THREE.HemisphereLight(0xbdd8ff, 0x5a6a52, 0.9);
  }

  /** time in hours 0..24; fogTarget color gets synced for seamless horizon */
  update(timeHours: number, fog: THREE.Fog, scene: THREE.Scene, shadowRange: number) {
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

    // lights
    this.sun.position.copy(dir).multiplyScalar(600);
    this.sun.intensity = 2.7 * Math.max(0.12, elev);
    this.sun.color.copy(sunCol).lerp(new THREE.Color(0xffffff), 0.55);
    this.ambient.intensity = 0.25 + 0.75 * this.daylight;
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

  follow(x: number, z: number) {
    this.mesh.position.set(x, 0, z);
  }

  /** keep the dome inside the camera far plane so the gradient always fills the sky */
  setExtent(viewDist: number) {
    this.mesh.scale.setScalar(Math.max(500, viewDist * 0.95));
  }
}

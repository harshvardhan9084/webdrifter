// Post FX chain: bloom + vignette/grain + output (tone map + sRGB). FXAA optional.
// All individually toggleable; chain rebuilt only when the set of enabled effects changes.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';

const VignetteGrainShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    vignette: { value: 1.0 },
    grain: { value: 0.0 },
    time: { value: 0.0 },
    aspect: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float vignette;
    uniform float grain;
    uniform float time;
    uniform float aspect;
    varying vec2 vUv;
    float rand(vec2 co) { return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (vignette > 0.0) {
        vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
        float v = 1.0 - dot(p, p) * 0.55 * vignette;
        c.rgb *= clamp(v, 0.0, 1.0);
      }
      if (grain > 0.0) {
        float g = (rand(vUv * vec2(1920.0, 1080.0) + time) - 0.5) * grain;
        c.rgb += g * 0.055;
      }
      gl_FragColor = c;
    }`,
};

export class PostFX {
  composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private vg: ShaderPass | null = null;
  private fxaa: ShaderPass | null = null;
  private key = '';
  private w = 0;
  private h = 0;
  private dpr = 1;

  constructor(private scene: THREE.Scene, private camera: THREE.PerspectiveCamera, private renderer: THREE.WebGLRenderer) {}

  /** rebuild chain if the effect combination changed */
  configure(bloomOn: boolean, vignette: boolean, grain: boolean, fxaa: boolean, t: number) {
    const key = `${bloomOn}|${vignette}|${grain}|${fxaa}`;
    if (key === this.key && this.composer) {
      if (this.vg) this.vg.uniforms.time.value = t;
      return;
    }
    this.key = key;
    if (!bloomOn && !vignette && !grain && !fxaa) {
      this.composer = null; // direct render path
      this.bloom = this.vg = this.fxaa = null;
      return;
    }
    const composer = new EffectComposer(this.renderer);
    composer.addPass(new RenderPass(this.scene, this.camera));
    if (bloomOn) {
      const b = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.45, 0.5, 0.82);
      composer.addPass(b);
      this.bloom = b;
    } else this.bloom = null;
    if (vignette || grain) {
      const vg = new ShaderPass(VignetteGrainShader);
      vg.uniforms.vignette.value = vignette ? 1 : 0;
      vg.uniforms.grain.value = grain ? 1 : 0;
      composer.addPass(vg);
      this.vg = vg;
    } else this.vg = null;
    if (fxaa) {
      const f = new ShaderPass(FXAAShader);
      composer.addPass(f);
      this.fxaa = f;
    } else this.fxaa = null;
    composer.addPass(new OutputPass());
    this.composer = composer;
    // a fresh composer's internal targets are tiny (bloom is built at 256²) —
    // size it to the real viewport immediately, not on the next resize event
    this.setSize(this.w, this.h, this.dpr);
  }

  setSize(w: number, h: number, dpr: number) {
    this.w = w; this.h = h; this.dpr = dpr;
    if (!this.composer) return;
    this.composer.setSize(w, h);
    const pw = Math.floor(w * dpr), ph = Math.floor(h * dpr);
    if (this.fxaa) {
      this.fxaa.material.uniforms['resolution'].value.set(1 / pw, 1 / ph);
    }
    if (this.vg) this.vg.uniforms.aspect.value = w / h;
    if (this.bloom) {
      // bloom is a GLOW — half resolution is indistinguishable at gameplay
      // distance and cuts its 5-mip blur chain to a quarter of the cost
      // (the biggest single GPU saving in the medium preset)
      this.bloom.setSize(Math.max(160, pw >> 1), Math.max(160, ph >> 1));
    }
  }

  render(dt: number) {
    if (this.composer) {
      if (this.vg) this.vg.uniforms.time.value += dt;
      this.composer.render(dt);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

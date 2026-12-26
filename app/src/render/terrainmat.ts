// Terrain material factory: tier 0/1/2 map/unlit+detail, lambert+detail,
// standard+detail. Injects a per-pixel procedural detail layer into the
// standard three chunks (onBeforeCompile — no custom shader pass, lighting
// and fog keep working). This is what kills the "melted plastic" vertex-
// color wash: asphalt gets aggregate speckle, grass gets clumpy grain, dirt
// gets pebble mottling, rock gets striation — all fading with distance so
// nothing shimmers on the horizon.
//
// Inputs per vertex (from the mesher):
//   aSurf — surface id 0 road / 1 lot / 2 dirt / 3 grass
//   aRock — rock+snow blend 0..1
// Zero textures, zero extra draw calls: ~3 value-noise taps per fragment.

import * as THREE from 'three';

const NOISE_GLSL = /* glsl */ `
float tdHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float tdNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = tdHash(i);
  float b = tdHash(i + vec2(1.0, 0.0));
  float c = tdHash(i + vec2(0.0, 1.0));
  float d = tdHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float tdFbm(vec2 p, int oct) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    v += a * tdNoise(p);
    p = p * 2.17 + vec2(11.3, 7.9);
    a *= 0.5;
  }
  return v;
}
`;

/** injected right after #include <color_fragment>: diffuseColor.rgb carries
    the interpolated vertex color (linear space) at that point */
const DETAIL_GLSL = /* glsl */ `
{
  vec2 tp = vWPos.xz;
  float camD = distance(vWPos, cameraPosition);
  float hf = 1.0 - clamp(camD / 170.0, 0.0, 1.0);   // high-freq detail fades out by ~170 m
  // mid-freq detail also fades (240..540 m) — unfaded it shimmers on far hills
  float mf = 1.0 - clamp((camD - 240.0) / 300.0, 0.0, 1.0);
  float lum = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
  float snowM = smoothstep(0.5, 0.72, lum);          // snow stays clean and smooth
  // macro variation — broad value shifts so flats never read as flat plastic
  // (weights lowered: at phone draw distances the old ±0.20 band plus the
  // vertex grain aliased into a diamond moiré across hillsides)
  float macro = tdFbm(tp * 0.011, 2);
  diffuseColor.rgb *= 0.90 + 0.14 * macro;
  float n1 = 0.0; float n2 = 0.0;
  if (vSurf < 0.5) {            // asphalt road: aggregate + mottling
    n1 = tdNoise(tp * 1.7);
    n2 = tdNoise(tp * 9.0) * hf;
    diffuseColor.rgb *= 0.9 + 0.13 * n1 + 0.1 * (n2 - 0.5);
    // wet asphalt: darker, rain sheen handled by the dimmer sky itself
    diffuseColor.rgb *= 1.0 - uWet * 0.34;
  } else if (vSurf < 1.5) {     // lot slab: large patched concrete feel
    n1 = tdFbm(tp * 0.33, TD_OCT - 1);
    n2 = tdNoise(tp * 5.0) * hf;
    diffuseColor.rgb *= 0.9 + 0.15 * n1 + 0.08 * (n2 - 0.5);
    diffuseColor.rgb *= 1.0 - uWet * 0.30;
  } else if (vSurf < 2.5) {     // dirt / gravel / mountain ground: pebble mottling
    n1 = mix(0.5, tdFbm(tp * 0.8, TD_OCT - 1), mf);
    n2 = tdNoise(tp * 3.2) * hf;
    diffuseColor.rgb *= 0.86 + 0.2 * n1 + 0.12 * (n2 - 0.5);
    // large rock-face banding on steep mountain ground (not road shoulders)
    float band = tdFbm(tp * vec2(0.16, 0.55), 2);
    diffuseColor.rgb *= 1.0 - 0.12 * band * vRock;
  } else {                      // grass: clumpy grain + hue wobble + blade flecks
    n1 = mix(0.5, tdFbm(tp * 0.55, TD_OCT - 1), mf);
    n2 = tdNoise(tp * 2.6) * hf;
    diffuseColor.rgb *= 0.88 + 0.16 * n1 + 0.09 * (n2 - 0.5);
    // hue wobble — warm yellow-green vs cool green patches, breaks the
    // single-hue felt look without fighting the vertex-level biome colors
    float hue = tdFbm(tp * 0.023, 2);
    diffuseColor.rgb *= mix(vec3(1.05, 1.0, 0.84), vec3(0.93, 1.0, 1.08), hue);
    // near-camera blade flecks: bright tips / dark gaps, gone by ~170 m
    float fl = tdNoise(tp * 7.0);
    diffuseColor.rgb *= 1.0 + smoothstep(0.72, 0.92, fl) * hf * 0.20;
    diffuseColor.rgb *= 1.0 - (1.0 - smoothstep(0.18, 0.5, fl)) * hf * 0.12;
  }
  // rock striation, weighted by the slope/altitude blend (not on snow)
  float rockD = tdFbm(tp * vec2(0.9, 1.7), TD_OCT - 1);
  diffuseColor.rgb *= mix(1.0, 0.8 + 0.3 * rockD, vRock * (1.0 - snowM));
}
`;

export type TerrainTier = 0 | 1 | 2;

export function terrainMaterial(tier: TerrainTier): THREE.Material {
  let mat: THREE.MeshBasicMaterial | THREE.MeshLambertMaterial | THREE.MeshStandardMaterial;
  if (tier === 0) {
    mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  } else if (tier === 1) {
    mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  } else {
    mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.02, side: THREE.DoubleSide });
  }
  // detail budget: potato gets macro-only, mid gets full, ultra gets an extra octave
  const oct = tier === 0 ? 2 : tier === 1 ? 3 : 4;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWet = { value: 0 };
    (mat.userData as Record<string, unknown>).uWet = shader.uniforms.uWet;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute float aSurf;
attribute float aRock;
varying float vSurf;
varying float vRock;
varying vec3 vWPos;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
vSurf = aSurf;
vRock = aRock;
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying float vSurf;
varying float vRock;
varying vec3 vWPos;
uniform float uWet;
#define TD_OCT ${oct}
${NOISE_GLSL}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
${DETAIL_GLSL}`,
      );
  };
  mat.customProgramCacheKey = () => 'wd-terrain-' + tier;
  return mat;
}

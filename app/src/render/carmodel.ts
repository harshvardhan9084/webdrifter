// Procedural low-poly drift car. Built from primitives with proper materials;
// supports paint color, brake lights, headlight look, steer + spin + suspension.
// Layout: X = forward, Y = up, Z = left; wheel hub axis = local +Z.

import * as THREE from 'three';

export interface CarVisual {
  group: THREE.Group;
  bodyGroup: THREE.Group;     // pitch/roll applied here
  wheels: THREE.Group[];      // FL FR RL RR (position + steer + spin)
  brakeLights: THREE.Mesh;
  headLights: THREE.Mesh;
  setPaint(hex: number): void;
  /** headlight look: bright warm lenses at night, dim glass by day */
  setHeadlights(on: boolean): void;
  /** brake disc glow 0..1 — hard braking from speed makes the rotors shine */
  setBrakeGlow(v: number): void;
  /** headlight BEAM 0..1: real spotlight + additive ground pool for night runs */
  setBeam(v: number): void;
  /** exhaust backfire flame quads (game times the ~90 ms flash) */
  flashExhaust(on: boolean): void;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material): THREE.Mesh {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y, z);
  return m;
}

/** box with a slight rotation about Z (rakes: windshields, noses) */
function raked(w: number, h: number, d: number, x: number, y: number, z: number, rz: number, mat: THREE.Material): THREE.Mesh {
  const m = box(w, h, d, x, y, z, mat);
  m.rotation.z = rz;
  return m;
}

export function buildCar(paintHex = 0xe8542f): CarVisual {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const paintMat = new THREE.MeshStandardMaterial({ color: paintHex, metalness: 0.22, roughness: 0.36 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x14161c, metalness: 0.1, roughness: 0.62 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x16222e, metalness: 0.35, roughness: 0.12, transparent: true, opacity: 0.9 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x22252d, metalness: 0.2, roughness: 0.5 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.75, roughness: 0.3 });

  const cast = (m: THREE.Mesh) => { m.castShadow = true; return m; };

  // ---- lower shell + wedge nose (X forward) ----
  bodyGroup.add(cast(box(4.3, 0.4, 1.78, 0, 0.5, 0, paintMat)));
  bodyGroup.add(cast(raked(1.15, 0.3, 1.72, 1.55, 0.63, 0, -0.1, paintMat)));   // hood slope
  bodyGroup.add(cast(raked(0.9, 0.3, 1.7, -1.78, 0.68, 0, 0.14, paintMat)));    // trunk
  // cabin + raked glass
  bodyGroup.add(cast(box(1.9, 0.42, 1.52, -0.2, 0.93, 0, paintMat)));
  bodyGroup.add(cast(raked(0.62, 0.44, 1.46, 0.78, 0.92, 0, -0.42, glassMat)));  // windshield
  bodyGroup.add(cast(raked(0.52, 0.4, 1.42, -1.18, 0.94, 0, 0.5, glassMat)));    // rear glass
  bodyGroup.add(box(1.5, 0.3, 0.05, -0.2, 0.97, 0.765, glassMat));               // side glass L
  bodyGroup.add(box(1.5, 0.3, 0.05, -0.2, 0.97, -0.765, glassMat));              // side glass R
  bodyGroup.add(box(1.28, 0.05, 1.4, -0.25, 1.16, 0, paintMat));                 // roof
  bodyGroup.add(box(1.28, 0.02, 0.42, -0.25, 1.185, 0, trimMat));                // roof stripe

  // ---- bumpers, splitter, diffuser, skirts ----
  bodyGroup.add(box(0.5, 0.26, 1.8, 2.05, 0.42, 0, darkMat));
  bodyGroup.add(box(0.55, 0.08, 1.86, 2.2, 0.26, 0, darkMat));
  bodyGroup.add(box(0.45, 0.28, 1.78, -2.02, 0.42, 0, darkMat));
  bodyGroup.add(box(0.4, 0.1, 1.7, -2.1, 0.24, 0, darkMat));
  bodyGroup.add(box(2.7, 0.12, 0.14, 0, 0.27, 0.9, darkMat));
  bodyGroup.add(box(2.7, 0.12, 0.14, 0, 0.27, -0.9, darkMat));

  // ---- rear wing with endplates ----
  bodyGroup.add(cast(box(0.34, 0.05, 1.76, -2.02, 1.14, 0, trimMat)));
  bodyGroup.add(box(0.32, 0.16, 0.05, -2.02, 1.1, 0.88, trimMat));
  bodyGroup.add(box(0.32, 0.16, 0.05, -2.02, 1.1, -0.88, trimMat));
  bodyGroup.add(box(0.07, 0.26, 0.07, -2.0, 1.0, 0.62, trimMat));
  bodyGroup.add(box(0.07, 0.26, 0.07, -2.0, 1.0, -0.62, trimMat));

  // ---- mirrors + exhaust tips ----
  bodyGroup.add(box(0.2, 0.09, 0.1, 0.62, 1.04, 0.94, trimMat));
  bodyGroup.add(box(0.2, 0.09, 0.1, 0.62, 1.04, -0.94, trimMat));
  for (const s of [0.45, -0.45]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 10), chromeMat);
    tip.rotation.z = Math.PI / 2; // axis along X
    tip.position.set(-2.18, 0.36, s);
    bodyGroup.add(tip);
  }

  // ---- lights: full-width tail bar + angular headlights ----
  const brakeMat = new THREE.MeshBasicMaterial({ color: 0x330505 });
  const brakeLights = box(0.06, 0.11, 1.6, -2.24, 0.72, 0, brakeMat);
  bodyGroup.add(brakeLights);
  bodyGroup.add(box(0.05, 0.06, 1.3, -2.24, 0.58, 0, trimMat)); // tail trim
  const headMat = new THREE.MeshBasicMaterial({ color: 0xf5f2d8 });
  const headLights = box(0.06, 0.1, 1.44, 2.26, 0.62, 0, headMat);
  bodyGroup.add(headLights);
  bodyGroup.add(box(0.05, 0.05, 1.2, 2.27, 0.5, 0, darkMat));   // DRL trim

  // ---- wheels: torus tire + spoked rim + brake disc, hub axis = local +Z ----
  const wheels: THREE.Group[] = [];
  const tireGeo = new THREE.TorusGeometry(0.235, 0.115, 7, 18); // lies in XY, axis +Z already
  const rimBarrel = new THREE.CylinderGeometry(0.21, 0.21, 0.2, 12);
  rimBarrel.rotateX(Math.PI / 2);
  const rimLip = new THREE.TorusGeometry(0.205, 0.022, 5, 14);
  const discGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.035, 10);
  discGeo.rotateX(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.05, 0.36, 0.045); // radial, spun about Z below

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.92 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd6dae2, metalness: 0.7, roughness: 0.3 });
  // brake discs glow hot orange under hard braking (emissive driven per frame)
  const discMat = new THREE.MeshStandardMaterial({ color: 0x3a3d44, metalness: 0.5, roughness: 0.55, emissive: 0xff5a18, emissiveIntensity: 0 });

  const POS = [
    [1.22, 0.87], [1.22, -0.87], [-1.38, 0.83], [-1.38, -0.83],
  ];
  for (const [wx, wz] of POS) {
    const wg = new THREE.Group();
    const spin = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    const barrel = new THREE.Mesh(rimBarrel, rimMat);
    const lip = new THREE.Mesh(rimLip, rimMat);
    lip.position.z = 0.1;
    const lip2 = new THREE.Mesh(rimLip, rimMat);
    lip2.position.z = -0.1;
    const disc = new THREE.Mesh(discGeo, discMat);
    spin.add(tire, barrel, lip, lip2, disc);
    for (let k = 0; k < 6; k++) {
      const sp = new THREE.Mesh(spokeGeo, rimMat);
      sp.rotation.z = (k / 6) * Math.PI;
      sp.position.z = 0.09 * Math.sign(wz); // spokes sit on the outward face
      spin.add(sp);
    }
    wg.add(spin);
    wg.position.set(wx, 0.335, wz);
    // steer applies to wg.rotation.y, spin rolls about local Z (axle)
    (wg as unknown as { spin: THREE.Group }).spin = spin;
    wheels.push(wg);
    group.add(wg);
  }

  // ---- night beam: ONE spotlight (intensity-driven, always in the graph so
  // toggling never recompiles materials) + an additive ground pool so even
  // the FLAT material tier reads headlights ----
  const beam = new THREE.SpotLight(0xffeecb, 0, 85, 0.62, 0.75, 1.55);
  beam.position.set(2.1, 0.72, 0);
  const beamTarget = new THREE.Object3D();
  beamTarget.position.set(34, -1.6, 0);
  beam.target = beamTarget;
  beam.castShadow = false;
  group.add(beam, beamTarget);

  const poolMat = new THREE.MeshBasicMaterial({
    color: 0xffedbe, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  // radial falloff texture so the pool reads as light, not a beige rug
  {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const g2 = cv.getContext('2d')!;
    const grad = g2.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.32)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g2.fillStyle = grad;
    g2.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(cv);
    poolMat.map = tex;
    poolMat.alphaMap = tex;
  }
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(15, 8.5), poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(7.4, -0.28, 0);
  pool.renderOrder = 2;
  group.add(pool);

  // ---- exhaust backfire flames (additive quads behind the tips) ----
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0xffa640, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const flames: THREE.Mesh[] = [];
  for (const s of [0.45, -0.45]) {
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.28), flameMat);
    fl.rotation.y = Math.PI / 2;
    fl.position.set(-2.34, 0.36, s);
    fl.visible = false;
    flames.push(fl);
    group.add(fl);
  }

  return {
    group,
    bodyGroup,
    wheels,
    brakeLights,
    headLights,
    setPaint(hex: number) {
      paintMat.color.setHex(hex);
    },
    setHeadlights(on: boolean) {
      headMat.color.setHex(on ? 0xfff8dc : 0x3a3d45);
    },
    setBrakeGlow(v: number) {
      discMat.emissiveIntensity = v * 2.4;
    },
    setBeam(v: number) {
      beam.intensity = v * 130;
      poolMat.opacity = v * 0.09;
    },
    flashExhaust(on: boolean) {
      for (const fl of flames) fl.visible = on;
    },
  };
}

// Procedural low-poly drift car. Built from primitives with vertex-color-like
// material tinting; supports paint color, brake lights, steer + spin + suspension.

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
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, mat: THREE.Material): THREE.Mesh {
  const g = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(g, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

export function buildCar(paintHex = 0xe8542f): CarVisual {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);

  const paintMat = new THREE.MeshLambertMaterial({ color: paintHex });
  const darkMat = new THREE.MeshLambertMaterial({ color: 0x14161c });
  const glassMat = new THREE.MeshLambertMaterial({ color: 0x2a3644, transparent: true, opacity: 0.85 });
  const trimMat = new THREE.MeshLambertMaterial({ color: 0x22252d });

  // body: main shell 4.4 x 0.55 x 1.85 (X forward, Z left)
  bodyGroup.add(box(4.35, 0.5, 1.8, 0, 0.52, 0, paintMat));
  // cabin
  const cab = box(2.0, 0.5, 1.6, -0.15, 0.95, 0, paintMat);
  bodyGroup.add(cab);
  // greenhouse (glass band)
  bodyGroup.add(box(2.02, 0.34, 1.62, -0.15, 1.0, 0, glassMat));
  // hood slope + trunk
  bodyGroup.add(box(1.1, 0.3, 1.7, 1.7, 0.62, 0, paintMat));
  bodyGroup.add(box(0.9, 0.3, 1.7, -1.85, 0.66, 0, paintMat));
  // splitter + diffuser
  bodyGroup.add(box(0.5, 0.12, 1.9, 2.15, 0.24, 0, darkMat));
  bodyGroup.add(box(0.4, 0.16, 1.85, -2.1, 0.26, 0, darkMat));
  // side skirts
  bodyGroup.add(box(2.6, 0.14, 0.12, 0, 0.28, 0.92, trimMat));
  bodyGroup.add(box(2.6, 0.14, 0.12, 0, 0.28, -0.92, trimMat));
  // rear wing
  bodyGroup.add(box(0.35, 0.06, 1.7, -2.0, 1.15, 0, trimMat));
  bodyGroup.add(box(0.08, 0.3, 0.08, -2.0, 1.0, 0.6, trimMat));
  bodyGroup.add(box(0.08, 0.3, 0.08, -2.0, 1.0, -0.6, trimMat));
  // mirrors
  bodyGroup.add(box(0.18, 0.1, 0.1, 0.65, 1.02, 0.95, trimMat));
  bodyGroup.add(box(0.18, 0.1, 0.1, 0.65, 1.02, -0.95, trimMat));

  // lights
  const brakeMat = new THREE.MeshBasicMaterial({ color: 0x330505 });
  const brakeLights = box(0.06, 0.12, 1.5, -2.22, 0.72, 0, brakeMat);
  bodyGroup.add(brakeLights);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xf5f2d8 });
  const headLights = box(0.06, 0.1, 1.4, 2.26, 0.6, 0, headMat);
  bodyGroup.add(headLights);

  // wheels — axle along Z (car forward is +X, so the hub axis must point
  // LEFT). The old rotateZ(PI/2) put the axle along X: every tyre rendered
  // rolled across the car (visually rotated 90°) even though physics was fine.
  const wheels: THREE.Group[] = [];
  const tireGeo = new THREE.CylinderGeometry(0.335, 0.335, 0.26, 14);
  tireGeo.rotateX(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.27, 8);
  rimGeo.rotateX(Math.PI / 2);
  const tireMat = new THREE.MeshLambertMaterial({ color: 0x17181c });
  const rimMat = new THREE.MeshLambertMaterial({ color: 0xb9bec7 });
  const POS = [
    [1.22, 0.78], [1.22, -0.78], [-1.38, 0.74], [-1.38, -0.74],
  ];
  for (const [wx, wz] of POS) {
    const wg = new THREE.Group();
    const spin = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    const rim = new THREE.Mesh(rimGeo, rimMat);
    spin.add(tire, rim);
    wg.add(spin);
    wg.position.set(wx, 0.335, wz);
    // steer applies to wg.rotation.y, spin to spin.rotation.x (X forward => roll around X)
    (wg as unknown as { spin: THREE.Group }).spin = spin;
    wheels.push(wg);
    group.add(wg);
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
  };
}

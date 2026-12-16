import * as THREE from "three";
import { BLOCKS, SITE } from "./config";

type Shape = "box" | "sphere" | "cylinder";
type Placement = { position: THREE.Vector3; scale: THREE.Vector3; rotation: number };

/** Instanced geometry keeps thousands of facade details within a small draw-call budget. */
export function createResidenceModel() {
  const root = new THREE.Group();
  root.name = "Ikh Buyant Residence-2 — reference-based approximation";
  root.userData = { blockCount: BLOCKS.length, floors: SITE.floors, approximate: true };
  const materials: Record<string, THREE.MeshStandardMaterial> = {};
  const palette = {
    cream: "#e4dfd1", pale: "#d2c49c", gold: "#a88739", seam: "#886d3c",
    orange: "#b9713d", frame: "#e1e6e3", glass: "#536d78", glassLight: "#81999e",
    glassDark: "#354b59", roof: "#777d80", pavement: "#bdc1bb", asphalt: "#434b50",
    marking: "#d9d6c6", lawn: "#6e854a", leaf: "#66804a", leafLight: "#82965b",
    trunk: "#76624e", white: "#e7e6df", car: "#7d8f9b", carDark: "#394f61",
    court: "#7778a2", terracotta: "#bc8b77", wood: "#755e4a", play: "#82a6a8",
  };
  for (const [key, color] of Object.entries(palette)) {
    materials[key] = new THREE.MeshStandardMaterial({
      color, roughness: key.startsWith("glass") ? 0.24 : 0.85,
      metalness: key.startsWith("glass") ? 0.32 : 0,
    });
  }
  const buckets = new Map<string, { material: string; shape: Shape; placements: Placement[] }>();
  let origin = { x: 0, z: 0, rotation: 0 };
  function add(material: string, x: number, y: number, z: number, w: number, h: number, d: number, shape: Shape = "box", rotation = 0) {
    const key = `${shape}:${material}`;
    if (!buckets.has(key)) buckets.set(key, { material, shape, placements: [] });
    const c = Math.cos(origin.rotation), s = Math.sin(origin.rotation);
    buckets.get(key)!.placements.push({
      position: new THREE.Vector3(origin.x + x * c + z * s, y, origin.z - x * s + z * c),
      scale: new THREE.Vector3(w, h, d), rotation: rotation + origin.rotation,
    });
  }
  function window(x: number, y: number, z: number, width: number, height: number, variant: number) {
    add("frame", x, y, z, width + 0.14, height + 0.14, 0.16);
    add(variant % 5 === 0 ? "glassLight" : variant % 3 === 0 ? "glassDark" : "glass", x, y, z + Math.sign(z) * 0.1, width, height, 0.09);
    add("frame", x, y, z + Math.sign(z) * 0.16, 0.055, height, 0.04);
    add("frame", x, y - height * 0.19, z + Math.sign(z) * 0.16, width, 0.055, 0.04);
  }
  function facade(side: number) {
    const z = side * 8.04;
    // The parking elevation has a central mustard stair core. The courtyard
    // elevation alternates cream and gold bays with enclosed glazed balconies.
    if (side === -1) add("gold", 0, 24.7, z, 7.4, 48, 0.24);
    else for (const x of [-10.2, 0, 10.2]) add("gold", x, 24.7, z, 3.8, 48, 0.24);
    for (let floor = 0; floor < SITE.floors; floor++) {
      const y = 0.85 + floor * SITE.floorHeight + 1.5;
      add("orange", 0, y + 1.42, z + side * 0.08, 36, 0.07, 0.1);
      for (let bay = 0; bay < 9; bay++) {
        const x = -16 + bay * 4;
        const balcony = side === 1 ? bay % 2 === 0 : bay === 2 || bay === 6;
        if (balcony) {
          const bz = z + side * 0.68;
          add("roof", x, y - 1.34, bz, 2.85, 0.16, 1.5);
          window(x, y, bz + side * 0.7, 2.65, 2.62, floor + bay);
          add("frame", x - 1.37, y, bz, 0.07, 2.8, 1.5);
          add("frame", x + 1.37, y, bz, 0.07, 2.8, 1.5);
          add("glass", x - 1.32, y, bz, 0.04, 2.52, 1.3);
          add("glass", x + 1.32, y, bz, 0.04, 2.52, 1.3);
          add("frame", x, y + 1.32, bz + side * 0.7, 2.9, 0.08, 0.12);
        } else window(x, y, z + side * 0.18, side === -1 && bay === 4 ? 1.0 : 1.9, 1.65, floor + bay);
      }
    }
    // Panel joints in the gold core remain legible on close inspection.
    if (side === -1) {
      for (const x of [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6]) add("seam", x, 24.7, z - 0.15, 0.025, 48, 0.025);
      add("glassDark", 0, 2.1, z - 0.23, 2, 2.7, 0.12);
      add("white", 0, 3.65, z - 1.3, 5.2, 0.25, 2.8);
    }
  }

  for (const block of BLOCKS) {
    origin = { ...block };
    const marker = new THREE.Group();
    marker.name = `block-${block.id}`;
    marker.userData.floors = SITE.floors;
    root.add(marker);
    add("cream", 0, 24.7, 0, 36, 48, 16);
    add("gold", 0, 3.7, 0, 36.14, 6, 16.14);
    for (const x of [-17.2, 17.2]) {
      add("pale", x, 27.7, 0, 1.5, 42, 16.15);
      add("orange", x + Math.sign(x) * 0.45, 24.8, 0, 0.22, 48.1, 16.3);
    }
    facade(1);
    facade(-1);
    // Both narrow ends have cream / pale yellow panels and aligned windows.
    for (const end of [-1, 1]) {
      add("pale", end * 18.06, 27.7, -3.1, 0.16, 42, 6.1);
      for (let floor = 0; floor < SITE.floors; floor++) {
        const y = 2.35 + floor * 3;
        add("orange", end * 18.17, y + 1.42, 0, 0.06, 0.07, 16.2);
        for (const z of [-4.3, 3.8]) {
          add("frame", end * 18.18, y, z, 0.16, 1.79, 2.04);
          add("glass", end * 18.29, y, z, 0.08, 1.65, 1.9);
          add("frame", end * 18.34, y, z, 0.04, 1.65, 0.06);
        }
      }
    }
    add("roof", 0, 48.86, 0, 36.7, 0.38, 16.7);
    for (const side of [-1, 1]) {
      add("frame", 0, 49.12, side * 8.2, 36.6, 0.45, 0.17);
      add("frame", side * 18.2, 49.12, 0, 0.17, 0.45, 16.5);
    }
    add("gold", 0, 51, -3, 7.6, 4.2, 7);
    add("roof", 0, 53.2, -3, 8, 0.23, 7.4);
    for (const x of [-12, -6, 6, 12]) {
      add("cream", x, 49.6, 1.2, 1.2, 1.2, 1.1);
      add("roof", x, 50.23, 1.2, 1.5, 0.12, 1.4);
    }
  }
  origin = { x: 0, z: 0, rotation: 0 };
  add("pavement", 0, -0.5, 0, SITE.width, 1, SITE.depth);
  add("asphalt", 0, 0.06, 0, 153, 0.14, 108);
  for (const x of [-54, 2, 57]) add("pavement", x, 0.25, 9, 20.8, 0.4, 77);
  add("pavement", -26, 0.25, -38, 40, 0.4, 21);
  // Central planted courtyard, loop road, and sports podium from the masterplan.
  add("pavement", -26, 0.23, 0, 29, 0.35, 38);
  add("lawn", -26, 0.45, 0, 27.6, 0.16, 36.6);
  add("terracotta", -26, 0.56, 0, 5.5, 0.08, 33);
  add("terracotta", -26, 0.57, 0, 24, 0.08, 4.5, "box", 0.45);
  add("cream", -26, 1.3, 36, 30, 2.5, 19);
  add("pavement", -26, 2.6, 36, 30.7, 0.2, 19.7);
  add("court", -22, 2.73, 36, 20, 0.08, 16);
  add("terracotta", -37, 2.73, 36, 7.5, 0.08, 16);
  for (const z of [28.8, 43.2, 36]) add("marking", -22, 2.8, z, 18.5, 0.035, 0.09);
  for (const x of [-31.2, -12.8]) add("marking", x, 2.8, 36, 0.09, 0.035, 14.5);
  // Court centre circle uses actual geometry.
  const circle = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.045, 4, 40), materials.marking);
  circle.rotation.x = -Math.PI / 2;
  circle.position.set(-22, 2.82, 36);
  root.add(circle);
  for (const z of [29, 43]) {
    add("roof", -22, 4.2, z, 0.16, 3, 0.16);
    add("white", -22, 5.3, z, 2.1, 1.2, 0.1);
  }
  // Playground and pergolas.
  for (const z of [-11, -6]) {
    add("play", -32, 1.3, z, 2.4, 1.6, 2.2);
    add("gold", -32, 2.4, z, 3, 0.2, 2.8);
  }
  add("play", -29, 1.1, -6, 4, 0.18, 1, "box", -0.25);
  function pergola(x: number, z: number, ground = 0.6) {
    for (const dx of [-1.6, 1.6]) for (const dz of [-1.1, 1.1]) add("wood", x + dx, ground + 1.3, z + dz, 0.13, 2.6, 0.13);
    for (let i = 0; i < 8; i++) add("wood", x - 1.8 + i * 0.52, ground + 2.7, z, 0.22, 0.18, 3);
    add("wood", x, ground + 0.4, z, 2.7, 0.22, 0.8);
  }
  pergola(-18, -10); pergola(-34, 9); pergola(-37, 36, 2.8);

  function tree(x: number, z: number, i: number) {
    add("trunk", x, 1.65, z, 0.35, 3, 0.35, "cylinder");
    add(i % 2 ? "leaf" : "leafLight", x, 3.6 + (i % 3) * 0.25, z, 3.4, 4, 3.4, "sphere");
  }
  for (let i = 0; i < 12; i++) {
    tree(-39 + (i % 3) * 12, -14 + Math.floor(i / 3) * 9, i);
  }
  for (let i = 0; i < 16; i++) {
    tree(-68 + i * 9, 50, i);
    add("lawn", -68 + i * 9, 0.24, 50, 5, 0.12, 3.6);
  }
  for (let i = 0; i < 10; i++) {
    tree(72, -40 + i * 9, i);
    add("lawn", 72, 0.24, -40 + i * 9, 3.5, 0.12, 5);
  }
  // Parking rows occupy the eastern court and outer western edge.
  for (const x of [-72, 21, 43]) {
    for (let i = 0; i < 24; i++) {
      const z = -36 + i * 3.2;
      add("marking", x, 0.17, z, 5.4, 0.025, 0.07);
      if (i % 4 !== 0) {
        add(i % 3 ? "car" : "carDark", x, 0.81, z + 1.55, 4.1, 1.25, 1.8);
        add("glassDark", x - 0.15, 1.6, z + 1.55, 2.2, 0.65, 1.6);
        for (const dx of [-1.35, 1.35]) for (const dz of [-0.86, 0.86]) add("asphalt", x + dx, 0.5, z + 1.55 + dz, 0.65, 0.65, 0.23, "cylinder", Math.PI / 2);
      }
    }
  }
  // A low service / garage entrance building visible beside the parking court.
  add("cream", 32, 2, 40, 12, 3.7, 9);
  add("roof", 32, 3.95, 40, 12.5, 0.3, 9.5);
  add("glassDark", 32, 1.5, 44.6, 6, 2.7, 0.08);

  const geometries = {
    box: new THREE.BoxGeometry(1, 1, 1),
    sphere: new THREE.IcosahedronGeometry(0.5, 1),
    cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 7),
  };
  const dummy = new THREE.Object3D();
  for (const [key, bucket] of buckets) {
    const mesh = new THREE.InstancedMesh(geometries[bucket.shape], materials[bucket.material], bucket.placements.length);
    mesh.name = key;
    mesh.castShadow = !["marking", "glass", "glassDark", "glassLight", "frame"].includes(bucket.material);
    mesh.receiveShadow = true;
    bucket.placements.forEach((p, index) => {
      dummy.position.copy(p.position);
      dummy.scale.copy(p.scale);
      dummy.rotation.set(0, p.rotation, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    root.add(mesh);
  }
  return root;
}

export function disposeResidenceModel(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  root.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      geometries.add(object.geometry);
      (Array.isArray(object.material) ? object.material : [object.material]).forEach((m) => materials.add(m));
      if (object instanceof THREE.InstancedMesh) object.dispose();
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}

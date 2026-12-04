import type { BufferGeometry, Line, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, Object3D } from "three";
import type { Stage, StageOptions } from "../stage";

// About hero: "The Connected Blueprint". A masterplan that draws itself —
// contours and grid, footprints with corner guides, gold avenues between the
// seven volumes, then masses that rise from the linework — and rewinds cleanly.
export const options: StageOptions = { radius: 18, polar: 1.0, azimuth: 0.62, autoRotate: 0.06, target: [0.2, 1.0, 0.4], fov: 30 };

const CYCLE = 30;
const HOLD = 21;

const smooth = (t: number) => {
  const k = Math.min(1, Math.max(0, t));
  return k * k * (3 - 2 * k);
};

const BUILDINGS = [
  { x: 0.0, z: -0.8, w: 2.1, d: 2.1, h: 4.4 },   // anchor volume
  { x: -3.1, z: -0.5, w: 1.7, d: 1.5, h: 2.4 },
  { x: 3.3, z: -0.9, w: 2.4, d: 1.4, h: 1.7 },
  { x: -1.5, z: 2.2, w: 1.4, d: 1.4, h: 1.1 },
  { x: 2.1, z: 1.9, w: 1.5, d: 1.5, h: 3.0 },
  { x: -3.5, z: 2.3, w: 1.9, d: 1.1, h: 0.8 },
  { x: 4.3, z: 1.7, w: 1.0, d: 1.0, h: 2.0 },
];

// Orthogonal avenue routes between building centres — drawn like a plan, not a web.
const AVENUES: [number, number][][] = [
  [[0, -0.8], [-3.1, -0.8], [-3.1, -0.5]],
  [[0, -0.8], [3.3, -0.8], [3.3, -0.9]],
  [[0, -0.8], [0, 2.2], [-1.5, 2.2]],
  [[-1.5, 2.2], [-3.5, 2.2], [-3.5, 2.3]],
  [[3.3, -0.9], [4.3, -0.9], [4.3, 1.7]],
  [[2.1, 1.9], [4.3, 1.9], [4.3, 1.7]],
];

export function build(stage: Stage) {
  const { THREE, scene, track } = stage;
  const root = new THREE.Group();
  scene.add(root);

  const champagne = (opacity: number) =>
    track(new THREE.LineBasicMaterial({ color: 0xe8cc91, transparent: true, opacity }));

  // Progressive line: remembers its vertex count so drawRange can grow it.
  const progressive = <T extends Line | LineSegments>(line: T): T => {
    (line.geometry as BufferGeometry).setDrawRange(0, 0);
    return line;
  };
  const lineOf = (points: [number, number, number][], material: LineBasicMaterial) => {
    const geo = track(new THREE.BufferGeometry());
    geo.setAttribute("position", new THREE.Float32BufferAttribute(points.flat(), 3));
    return progressive(new THREE.Line(geo, material));
  };
  const segmentsOf = (points: number[], material: LineBasicMaterial) => {
    const geo = track(new THREE.BufferGeometry());
    geo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    return progressive(new THREE.LineSegments(geo, material));
  };
  const setGrow = (obj: Line | LineSegments, k: number, even = false) => {
    const count = (obj.geometry as BufferGeometry).getAttribute("position").count;
    let n = Math.floor(count * Math.min(1, Math.max(0, k)));
    if (even) n -= n % 2;
    (obj.geometry as BufferGeometry).setDrawRange(0, n);
  };

  // STATE 1 — the ground: slab, topographic contours, site frame, survey grid.
  const slab = track(new THREE.MeshStandardMaterial({ color: 0x21130b, roughness: 0.82, metalness: 0.18 }));
  const ground = new THREE.Mesh(track(new THREE.BoxGeometry(24, 0.18, 17)), slab);
  ground.position.y = -0.09;
  root.add(ground);

  const contours: Line[] = [];
  [3.1, 4.4, 5.7].forEach((radius, ring) => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const wobble = 1 + Math.sin(a * 3 + ring * 1.7) * 0.09 + Math.cos(a * 5 + ring) * 0.05;
      pts.push([0.4 + Math.cos(a) * radius * wobble, 0.015, 0.5 + Math.sin(a) * radius * wobble * 0.62]);
    }
    const line = lineOf(pts, stage.brass(0.22 - ring * 0.04));
    contours.push(line);
    root.add(line);
  });

  const frame = lineOf([[-6.4, 0.02, -3.4], [6.8, 0.02, -3.4], [6.8, 0.02, 4.4], [-6.4, 0.02, 4.4], [-6.4, 0.02, -3.4]], champagne(0.5));
  root.add(frame);

  const gridPts: number[] = [];
  for (let x = -6; x <= 6.8; x += 1.33) gridPts.push(x, 0.012, -3.4, x, 0.012, 4.4);
  for (let z = -3.4; z <= 4.4; z += 1.3) gridPts.push(-6.4, 0.012, z, 6.8, 0.012, z);
  const grid = segmentsOf(gridPts, stage.brass(0.1));
  root.add(grid);

  // STATE 2 — the drawing: footprints, corner guides and intersection nodes.
  const footprints: Line[] = [];
  const guides: LineSegments[] = [];
  const nodes: Mesh[] = [];
  const nodeMat = track(new THREE.MeshBasicMaterial({ color: 0xe8cc91, transparent: true, opacity: 0 }));
  const nodeGeo = track(new THREE.CircleGeometry(0.07, 20));
  BUILDINGS.forEach((b) => {
    const hw = b.w / 2, hd = b.d / 2;
    footprints.push(lineOf(
      [[b.x - hw, 0.03, b.z - hd], [b.x + hw, 0.03, b.z - hd], [b.x + hw, 0.03, b.z + hd], [b.x - hw, 0.03, b.z + hd], [b.x - hw, 0.03, b.z - hd]],
      champagne(0.75),
    ));
    const g: number[] = [];
    [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].forEach(([cx, cz]) => {
      g.push(b.x + cx, 0.03, b.z + cz, b.x + cx, b.h, b.z + cz);
    });
    guides.push(segmentsOf(g, stage.brass(0.32)));
    const node = new THREE.Mesh(nodeGeo, nodeMat);
    node.rotation.x = -Math.PI / 2;
    node.position.set(b.x, 0.03, b.z);
    node.scale.setScalar(0.01);
    nodes.push(node);
    root.add(node);
  });
  footprints.forEach((f) => root.add(f));
  guides.forEach((g) => root.add(g));

  // STATE 3 — the avenues: orthogonal champagne paths plus a node at each end.
  const avenues: Line[] = AVENUES.map((route) => {
    const line = lineOf(route.map(([x, z]): [number, number, number] => [x, 0.04, z]), champagne(0.9));
    root.add(line);
    return line;
  });
  const avenueNodes: Mesh[] = [];
  AVENUES.forEach((route) => {
    [route[0], route[route.length - 1]].forEach(([x, z]) => {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.rotation.x = -Math.PI / 2;
      node.position.set(x, 0.045, z);
      node.scale.setScalar(0.01);
      avenueNodes.push(node);
      root.add(node);
    });
  });

  // STATE 4 — form: masses rise from the linework, edges keep a faint gold trace.
  const masses: { mesh: Mesh; edge: LineSegments; mat: MeshStandardMaterial; edgeMat: LineBasicMaterial; h: number; cap?: Mesh }[] = [];
  const tints = [0x4a301c, 0x3d2716, 0x422913, 0x352211, 0x462d18, 0x2f1e0f, 0x3e2714];
  BUILDINGS.forEach((b, i) => {
    const mat = track(new THREE.MeshStandardMaterial({ color: tints[i], roughness: 0.5, metalness: 0.22, transparent: true, opacity: 0 }));
    const geo = track(new THREE.BoxGeometry(b.w, b.h, b.d));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.x, b.h / 2 + 0.02, b.z);
    mesh.scale.y = 0.001;
    root.add(mesh);
    const edgeMat = champagne(0.55);
    const edge = new THREE.LineSegments(track(new THREE.EdgesGeometry(geo)), edgeMat);
    mesh.add(edge);
    let cap: Mesh | undefined;
    if (i === 0 || i === 4) {
      cap = new THREE.Mesh(track(new THREE.BoxGeometry(b.w * 0.94, 0.05, b.d * 0.94)), track(new THREE.MeshBasicMaterial({ color: 0xe8cc91, transparent: true, opacity: 0 })));
      cap.position.set(b.x, b.h + 0.05, b.z);
      root.add(cap);
    }
    masses.push({ mesh, edge, mat, edgeMat, h: b.h, cap });
  });

  // A pair of lit window columns on the anchor volume — warmth, not decoration.
  const litMat = track(new THREE.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0 }));
  const anchor = BUILDINGS[0];
  for (let f = 0; f < 5; f++) {
    const pane = new THREE.Mesh(track(new THREE.PlaneGeometry(0.5, 0.22)), litMat);
    pane.position.set(anchor.x + (f % 2 === 0 ? -0.45 : 0.45), 0.8 + f * 0.72, anchor.z + anchor.d / 2 + 0.012);
    root.add(pane);
  }

  // A soft key light that arrives with the solid masses.
  const glow = new THREE.PointLight(0xffc878, 0, 18, 1.8);
  glow.position.set(0.2, 6.5, 2.5);
  scene.add(glow);

  const basePol = options.polar ?? 1;
  const baseRadius = options.radius;

  stage.onFrame((dt, time) => {
    const T = stage.reduce ? HOLD : time % CYCLE;

    // Phase envelopes.
    const groundK = smooth(T / 5);
    const drawK = smooth((T - 4) / 5.5);
    const linkK = smooth((T - 8.5) / 5);
    const formK = smooth((T - 13) / 4.5);
    const holdK = smooth((T - 17.5) / 3);
    const outMass = smooth((T - 23.5) / 2.5);
    const outDraw = smooth((T - 24.5) / 3);
    const outGround = smooth((T - 26) / 3.5);

    const g = groundK * (1 - outGround);
    contours.forEach((line, i) => setGrow(line, g * 1.6 - i * 0.22));
    setGrow(frame, g * 1.3 - 0.15);
    setGrow(grid, g * 1.25 - 0.25, true);

    const d = drawK * (1 - outDraw);
    footprints.forEach((fp, i) => setGrow(fp, d * 1.9 - i * 0.13));
    guides.forEach((gu, i) => setGrow(gu, d * 2 - 0.35 - i * 0.12, true));
    const nodeK = smooth(d * 2 - 0.5);
    nodes.forEach((n) => n.scale.setScalar(Math.max(0.01, nodeK)));

    const l = linkK * (1 - outDraw);
    avenues.forEach((av, i) => setGrow(av, l * 1.9 - i * 0.14));
    const aNodeK = smooth(l * 2.1 - 0.7);
    avenueNodes.forEach((n) => n.scale.setScalar(Math.max(0.01, aNodeK)));
    nodeMat.opacity = Math.max(nodeK, aNodeK) * 0.9;

    masses.forEach((m, i) => {
      const k = smooth(formK * 1.8 - i * 0.1) * (1 - outMass);
      m.mesh.visible = k > 0.004;
      m.mesh.scale.y = Math.max(0.001, k);
      m.mat.opacity = Math.min(1, k * 1.4);
      m.edgeMat.opacity = 0.28 + formK * (1 - outMass) * 0.3;
      if (m.cap) { const capK = smooth((k - 0.82) / 0.18); (m.cap.material as MeshStandardMaterial).opacity = capK * 0.7; m.cap.visible = capK > 0.02; }
    });
    const lit = smooth((T - 18.5) / 2.5) * (1 - outMass);
    litMat.opacity = lit * (0.72 + Math.sin(time * 1.7) * 0.16);
    glow.intensity = (formK * (1 - outMass)) * 22 + holdK * (1 - outMass) * Math.sin(time * 0.8) * 3;

    // Cinematic camera: plan view while drawing, settle into perspective as it forms.
    if (!stage.reduce && !stage.pointer.down) {
      const polT = basePol - drawK * 0.22 + formK * 0.18;
      stage.rig.pol += (polT - stage.rig.pol) * stage.ease(dt, 1.1);
      stage.rig.radius += (baseRadius * (1 + holdK * 0.05) - stage.rig.radius) * stage.ease(dt, 1.1);
    }
  });
}

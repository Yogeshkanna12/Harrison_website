/**
 * Generates public/models/network-globe.glb — an abstract, brand-coloured
 * "global business network" globe used by the ModelViewer in "Markets We Serve".
 *
 * It is NOT a geographic map: the nodes are deliberately abstract. Only the
 * Singapore node sits at its real latitude/longitude and is highlighted in gold.
 * Malaysia (Kuala Lumpur) and Indonesia (Jakarta) are marked as small outline
 * rings to signal "planned expansion", not established operations.
 *
 * Run: node scripts/generate-network-globe.mjs
 */
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Minimal FileReader polyfill so GLTFExporter can emit binary output in Node.
globalThis.FileReader ??= class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(buf => { this.result = buf; this.onloadend?.(); });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then(buf => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`;
      this.onloadend?.();
    });
  }
};

// Obsidian + Warm Gold palette.
const OBSIDIAN = 0x161412;
const BRONZE = 0x8a6a2c;
const GOLD = 0xc9a24b;
const HIGHLIGHT = 0xf1d58a;
const OFFWHITE = 0xf4efe6;
const R = 1;

const toVec = (latDeg, lonDeg, r = R) => {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  return new THREE.Vector3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon));
};

const scene = new THREE.Scene();
const globe = new THREE.Group();
globe.name = 'NetworkGlobe';
scene.add(globe);

// Core sphere — obsidian, slightly glossy.
const core = new THREE.Mesh(
  new THREE.SphereGeometry(R * 0.985, 48, 32),
  new THREE.MeshStandardMaterial({ color: OBSIDIAN, roughness: 0.45, metalness: 0.2, emissive: 0x0f0d0b, emissiveIntensity: 0.6 })
);
core.name = 'Core';
globe.add(core);

// Graticule — thin bronze tubes (lines render 1px in WebGL, tubes keep weight).
const gratMat = new THREE.MeshStandardMaterial({ color: BRONZE, emissive: BRONZE, emissiveIntensity: 0.35, roughness: 0.6, transparent: true, opacity: 0.35 });
const ring = (points, radius = 0.0028) =>
  new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 72, radius, 3, true), gratMat);
for (let lat = -60; lat <= 60; lat += 30) {
  const pts = [];
  for (let lon = 0; lon < 360; lon += 6) pts.push(toVec(lat, lon, R * 1.002));
  globe.add(ring(pts));
}
for (let lon = 0; lon < 180; lon += 30) {
  const pts = [];
  for (let a = 0; a < 360; a += 6) {
    const t = THREE.MathUtils.degToRad(a);
    const v = new THREE.Vector3(Math.sin(t), Math.cos(t), 0).multiplyScalar(R * 1.002);
    v.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(lon));
    pts.push(v);
  }
  globe.add(ring(pts));
}

// Nodes.
const nodeGeo = new THREE.SphereGeometry(1, 16, 12);
const addNode = (pos, size, color, intensity, name) => {
  const m = new THREE.Mesh(nodeGeo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.3 }));
  m.position.copy(pos);
  m.scale.setScalar(size);
  m.name = name;
  globe.add(m);
  return m;
};

const SG = toVec(1.35, 103.82, R * 1.01);
addNode(SG, 0.042, GOLD, 1.4, 'Singapore');
// Halo ring around Singapore.
const halo = new THREE.Mesh(
  new THREE.TorusGeometry(0.085, 0.006, 8, 64),
  new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 1.1, transparent: true, opacity: 0.85 })
);
halo.position.copy(SG);
halo.lookAt(SG.clone().multiplyScalar(2));
halo.name = 'SingaporeHalo';
globe.add(halo);

// Planned expansion markets: outline rings only (no filled node).
for (const [name, lat, lon] of [['Malaysia (planned)', 3.14, 101.69], ['Indonesia (planned)', -6.2, 106.85]]) {
  const p = toVec(lat, lon, R * 1.008);
  const r = new THREE.Mesh(
    new THREE.TorusGeometry(0.03, 0.004, 6, 40),
    new THREE.MeshStandardMaterial({ color: OFFWHITE, emissive: OFFWHITE, emissiveIntensity: 0.4, transparent: true, opacity: 0.7 })
  );
  r.position.copy(p);
  r.lookAt(p.clone().multiplyScalar(2));
  r.name = name;
  globe.add(r);
}

// Abstract international nodes (deterministic pseudo-random — not real offices or clients).
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const arcMat = new THREE.MeshStandardMaterial({ color: HIGHLIGHT, emissive: HIGHLIGHT, emissiveIntensity: 0.9, roughness: 0.4, transparent: true, opacity: 0.85 });
for (let i = 0; i < 14; i++) {
  const lat = -45 + rand() * 105;
  const lon = rand() * 360 - 180;
  const p = toVec(lat, lon, R * 1.006);
  if (p.distanceTo(SG) < 0.35) continue;
  addNode(p, 0.016 + rand() * 0.01, OFFWHITE, 0.7, `Node${i}`);
  // Great-circle-ish arc to Singapore, lifted above the surface.
  const mid = p.clone().add(SG).multiplyScalar(0.5);
  const lift = 1 + p.distanceTo(SG) * 0.32;
  mid.normalize().multiplyScalar(R * lift);
  const curve = new THREE.QuadraticBezierCurve3(p, mid, SG);
  const arc = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.0042, 4, false), arcMat);
  arc.name = `Arc${i}`;
  globe.add(arc);
}

// Orbit ring — gold hairline, tilted.
const orbit = new THREE.Mesh(
  new THREE.TorusGeometry(R * 1.28, 0.0035, 4, 120),
  new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 0.6, transparent: true, opacity: 0.55 })
);
orbit.rotation.set(THREE.MathUtils.degToRad(72), THREE.MathUtils.degToRad(12), 0);
orbit.name = 'Orbit';
globe.add(orbit);

// Face Singapore toward +Z (camera) by default.
globe.rotation.y = -THREE.MathUtils.degToRad(103.82);
globe.rotation.x = THREE.MathUtils.degToRad(1.35);

// UVs are unused (no textures) — strip them to keep the file small.
scene.traverse(o => { if (o.isMesh) o.geometry.deleteAttribute('uv'); });

const exporter = new GLTFExporter();
const glb = await exporter.parseAsync(scene, { binary: true });
const out = fileURLToPath(new URL('../public/models/network-globe.glb', import.meta.url));
await writeFile(out, Buffer.from(glb));
console.log(`Wrote ${out} (${(glb.byteLength / 1024).toFixed(1)} KB)`);

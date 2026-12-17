/**
 * Generates public/models/network-globe.glb, the "Markets We Serve" globe shown by the
 * React Bits ModelViewer.
 *
 * What it shows (and only that):
 *  - Land as a fine dot grid built from Natural Earth country shapes (world-atlas, public domain).
 *  - Singapore: a gold beacon at its real position (primary market, active).
 *  - Malaysia and Indonesia: their land dots in ivory (planned expansion, not established).
 *  - Arcs: illustrative "international business → Singapore" links. Their start points are
 *    pseudo-random land dots, NOT real offices, clients or partners.
 *  - A layered gold atmosphere rim so the sphere reads as 3D on the obsidian background.
 *
 * The globe is baked to face Southeast Asia (+Z, towards the camera).
 * Output is quantised and meshopt-compressed (decoded by drei's bundled MeshoptDecoder).
 *
 * Run: npm run generate:globe
 */
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, quantize, weld } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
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
const CORE = 0x2a2520; // lifted from #161412 so the key light can shape the sphere
const BRONZE = 0x9c7a3c; // other land
const GOLD = 0xc9a24b;
const HIGHLIGHT = 0xf1d58a;
const IVORY = 0xf4efe6; // planned markets
const R = 1;

const SINGAPORE = { lat: 1.35, lon: 103.82 };
const ISO = { malaysia: '458', indonesia: '360', singapore: '702', antarctica: '010' };

const toVec = (latDeg, lonDeg, r = R) => {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  return new THREE.Vector3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon));
};

// ---------------------------------------------------------------- geography
const require = createRequire(import.meta.url);
const topo = JSON.parse(await readFile(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
const countries = feature(topo, topo.objects.countries).features.filter(f => f.id !== ISO.antarctica);
const byId = id => countries.find(f => f.id === id);
const malaysia = byId(ISO.malaysia);
const indonesia = byId(ISO.indonesia);
const others = countries.filter(f => f !== malaysia && f !== indonesia && f.id !== ISO.singapore);

// Fibonacci sphere: evenly spaced sample points, then keep those on land.
const SAMPLES = 15000;
const dots = { planned: [], land: [] };
const golden = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < SAMPLES; i++) {
  const y = 1 - (i / (SAMPLES - 1)) * 2;
  const lat = THREE.MathUtils.radToDeg(Math.asin(y));
  if (lat < -58) continue; // no Antarctica / Southern Ocean dots
  const lon = ((THREE.MathUtils.radToDeg(i * golden) + 180) % 360) - 180;
  const pt = [lon, lat];
  if (geoContains(malaysia, pt) || geoContains(indonesia, pt)) dots.planned.push([lat, lon]);
  else if (others.some(f => geoContains(f, pt))) dots.land.push([lat, lon]);
}

// One merged mesh of small flat hexagons per colour (unlit → no normals needed).
const DOT_RADIUS = 0.0085;
const hex = new THREE.CircleGeometry(DOT_RADIUS, 6);
hex.deleteAttribute('normal');
hex.deleteAttribute('uv');
const dotMesh = (list, color, name, radius = R * 1.001) => {
  const parts = list.map(([lat, lon]) => {
    const g = hex.clone();
    const p = toVec(lat, lon, radius);
    const m = new THREE.Matrix4().lookAt(p, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0));
    m.setPosition(p);
    g.applyMatrix4(m);
    return g;
  });
  const mesh = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
  mesh.name = name;
  return mesh;
};

const scene = new THREE.Scene();
const globe = new THREE.Group();
globe.name = 'NetworkGlobe';
scene.add(globe);

// Core sphere: lit by the viewer's key light, with a faint warm emissive so the night side never goes flat black.
const core = new THREE.Mesh(
  new THREE.SphereGeometry(R * 0.995, 64, 40),
  new THREE.MeshStandardMaterial({ color: CORE, roughness: 0.55, metalness: 0.1, emissive: 0x120f0c, emissiveIntensity: 1 })
);
core.name = 'Core';
globe.add(core);

globe.add(dotMesh(dots.land, BRONZE, 'Land'));
globe.add(dotMesh(dots.planned, IVORY, 'PlannedMarkets_Malaysia_Indonesia', R * 1.0015));

// Atmosphere: inside-out shells of decreasing opacity give a soft gold rim around the silhouette.
// glTF has no back-face-only mode, so the triangle winding is flipped instead of using THREE.BackSide.
const insideOut = geometry => {
  const idx = geometry.index.array;
  for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  return geometry;
};
[
  [1.018, 0.2],
  [1.04, 0.11],
  [1.07, 0.055],
  [1.11, 0.025],
].forEach(([scale, opacity], i) => {
  const shell = new THREE.Mesh(
    insideOut(new THREE.SphereGeometry(R * scale, 64, 32)),
    new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity, depthWrite: false })
  );
  shell.name = `Atmosphere${i}`;
  globe.add(shell);
});

// Singapore beacon: bright core, two flat rings and a short vertical light spike.
const SG = toVec(SINGAPORE.lat, SINGAPORE.lon, R * 1.004);
const normal = SG.clone().normalize();
const beacon = new THREE.Group();
beacon.name = 'Singapore';
beacon.position.copy(SG);
beacon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
globe.add(beacon);
const unlit = (color, opacity = 1) =>
  new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, side: THREE.DoubleSide, depthWrite: opacity === 1 });
const sgCore = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), unlit(HIGHLIGHT));
sgCore.name = 'SingaporeCore';
beacon.add(sgCore);
[
  [0.04, 0.048, 0.95],
  [0.07, 0.075, 0.45],
].forEach(([inner, outer, opacity], i) => {
  const ring = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 48), unlit(GOLD, opacity));
  ring.name = `SingaporeRing${i}`;
  beacon.add(ring);
});
const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0012, 0.22, 6, 1, true), unlit(HIGHLIGHT, 0.85));
spike.rotation.x = Math.PI / 2; // cylinder runs along Y → point it along the surface normal (+Z here)
spike.position.z = 0.11;
spike.name = 'SingaporeSpike';
beacon.add(spike);

// Illustrative arcs from pseudo-random land dots (deterministic; not real offices or clients).
let seed = 11;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const arcMat = unlit(HIGHLIGHT, 0.75);
const startMat = unlit(IVORY);
const starts = [];
// Starts stay on the hemisphere around Singapore (28–80° away) so arcs read clearly from the
// default view, and are spread by compass bearing: at most one per 45° sector.
const east = new THREE.Vector3(0, 1, 0).cross(normal).normalize();
const north = normal.clone().cross(east);
const sectors = new Set();
for (let tries = 0; tries < 20000 && starts.length < 8; tries++) {
  const [lat, lon] = dots.land[Math.floor(rand() * dots.land.length)];
  const p = toVec(lat, lon, R * 1.002);
  const angle = THREE.MathUtils.radToDeg(p.angleTo(SG));
  if (angle < 28 || angle > 80) continue;
  const dir = p.clone().sub(SG);
  const bearing = (THREE.MathUtils.radToDeg(Math.atan2(dir.dot(east), dir.dot(north))) + 360) % 360;
  const sector = Math.floor(bearing / 45);
  if (sectors.has(sector)) continue;
  sectors.add(sector);
  starts.push(p);
}
starts.forEach((p, i) => {
  // Great-circle path lifted above the surface in proportion to distance.
  const angle = p.angleTo(SG);
  const from = new THREE.Quaternion();
  const to = new THREE.Quaternion().setFromUnitVectors(p.clone().normalize(), SG.clone().normalize());
  const pts = [];
  for (let k = 0; k <= 40; k++) {
    const t = k / 40;
    const q = from.clone().slerp(to, t); // true great-circle interpolation
    const lift = 1 + Math.sin(Math.PI * t) * angle * 0.16;
    pts.push(p.clone().normalize().applyQuaternion(q).multiplyScalar(R * 1.003 * lift));
  }
  const arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0032, 3, false), arcMat);
  arc.name = `Arc${i}`;
  globe.add(arc);
  const node = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), startMat);
  node.position.copy(p);
  node.name = `ArcStart${i}`;
  globe.add(node);
});

// Face Southeast Asia toward +Z (the camera).
globe.rotation.y = -THREE.MathUtils.degToRad(SINGAPORE.lon + 4);
globe.rotation.x = THREE.MathUtils.degToRad(-2);

// Unused attributes cost bytes: unlit meshes need no normals, nothing is textured.
scene.traverse(o => {
  if (!o.isMesh) return;
  o.geometry.deleteAttribute('uv');
  if (o.material.isMeshBasicMaterial) o.geometry.deleteAttribute('normal');
});

const exporter = new GLTFExporter();
const glb = await exporter.parseAsync(scene, { binary: true });

// Quantise + meshopt-compress.
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const doc = await io.readBinary(new Uint8Array(glb));
await doc.transform(dedup(), weld(), prune(), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
const out = fileURLToPath(new URL('../public/models/network-globe.glb', import.meta.url));
const bytes = await io.writeBinary(doc);
await writeFile(out, bytes);
console.log(
  `Wrote ${out} (${(bytes.byteLength / 1024).toFixed(1)} KB; raw ${(glb.byteLength / 1024).toFixed(1)} KB) — ` +
    `${dots.land.length} land dots, ${dots.planned.length} planned-market dots, ${starts.length} arcs`
);

import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { applyPlanarRotation, colorizeModel, extractPalette, removeEdgeBackground, suggestPlanarAlignment } from '../src/colorize.js';

test('extractPalette returns the requested number of stable hex colors', () => {
  const pixels = new Uint8ClampedArray([
    255, 0, 0, 255, 250, 0, 0, 255,
    0, 0, 255, 255, 0, 10, 250, 255
  ]);
  const first = extractPalette(pixels, 2);
  assert.equal(first.length, 2);
  assert.deepEqual(first, extractPalette(pixels, 2));
  assert.ok(first.every((color) => /^#[\da-f]{6}$/i.test(color)));
});

test('extractPalette rejects fully transparent images', () => {
  assert.throws(() => extractPalette(new Uint8ClampedArray([20, 40, 60, 0]), 2), /no visible pixels/);
});

test('extractPalette avoids using dark photo shadows as a filament color', () => {
  const pixels = new Uint8ClampedArray([
    28, 4, 35, 255, 28, 4, 35, 255, 28, 4, 35, 255, 28, 4, 35, 255,
    225, 170, 208, 255, 225, 170, 208, 255,
    242, 28, 20, 255, 240, 30, 22, 255,
    230, 0, 180, 255, 225, 5, 190, 255,
    0, 198, 230, 255, 0, 200, 232, 255
  ]);
  const palette = extractPalette(pixels, 3);
  assert.equal(palette.length, 3);
  assert.ok(palette.every((hex) => {
    const color = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
    return Math.max(...color) > 96 && (Math.max(...color) - Math.min(...color)) / Math.max(...color) > 0.35;
  }));
  assert.ok(palette.some((hex) => {
    const [red, green, blue] = [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
    return red > 180 && green < 60 && blue > 120;
  }));
});

test('removeEdgeBackground inpaints a checkerboard border without erasing the colorful subject', () => {
  const width = 12;
  const height = 12;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * 4;
      const inside = x >= 3 && x <= 8 && y >= 3 && y <= 8;
      const shade = (x + y) % 2 ? 238 : 255;
      pixels[offset] = inside ? 240 : shade;
      pixels[offset + 1] = inside ? 24 : shade;
      pixels[offset + 2] = inside ? 20 : shade;
      pixels[offset + 3] = 255;
    }
  }

  const prepared = removeEdgeBackground({ data: pixels, width, height });
  assert.deepEqual([...prepared.slice(0, 3)], [240, 24, 20]);
  assert.equal(prepared[3], 0);
  assert.equal(prepared[((5 * width + 5) * 4) + 3], 255);
  assert.deepEqual(extractPalette(prepared, 1), ['#f01814']);
});

test('removeEdgeBackground finds a checkerboard behind a dark screenshot frame', () => {
  const width = 64;
  const height = 64;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * 4;
      const frame = x === 0 || y === 0 || x === width - 1 || y === height - 1;
      const subject = x >= 20 && x <= 43 && y >= 20 && y <= 43;
      const shade = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? 238 : 255;
      pixels[offset] = frame ? 0 : subject ? 240 : shade;
      pixels[offset + 1] = frame ? 0 : subject ? 24 : shade;
      pixels[offset + 2] = frame ? 0 : subject ? 20 : shade;
      pixels[offset + 3] = 255;
    }
  }

  const prepared = removeEdgeBackground({ data: pixels, width, height });
  assert.equal(prepared[3], 0);
  assert.equal(prepared[(4 * width + 4) * 4 + 3], 0);
  assert.equal(prepared[(30 * width + 30) * 4 + 3], 255);
  assert.deepEqual(extractPalette(prepared, 1), ['#f01814']);
});

test('removeEdgeBackground preserves a neutral image instead of removing its subject', () => {
  const pixels = new Uint8ClampedArray(16).fill(0);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = pixels[i + 1] = pixels[i + 2] = 128;
    pixels[i + 3] = 255;
  }
  const prepared = removeEdgeBackground({ data: pixels, width: 2, height: 2 });
  assert.deepEqual([...prepared], [...pixels]);
});

test('suggestPlanarAlignment fits a rotated, scaled, and offset star silhouette', () => {
  const vertices = [];
  for (let i = 0; i < 16; i += 1) {
    const angle = i * Math.PI / 8;
    const outerRadii = [1, 0.9, 1.12, 0.94, 1.05, 0.87, 1.15, 0.96];
    const radius = i % 2 === 0 ? outerRadii[i / 2] : 0.55;
    const vertex = new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);
    vertices.push(vertex);
  }
  const contains = (polygon, x, y) => {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const modelPositions = [];
  for (let i = 0; i < vertices.length; i += 1) {
    const current = vertices[i];
    const next = vertices[(i + 1) % vertices.length];
    modelPositions.push(0, 0, 0, current.x, current.y, 0, next.x, next.y, 0);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(modelPositions, 3));
  const root = new THREE.Group();
  root.add(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial()));

  const width = 128;
  const height = 128;
  const pixels = new Uint8ClampedArray(width * height * 4);
  const rotation = -15 * Math.PI / 180;
  const scale = 0.85;
  const offsetX = 0.04;
  const offsetY = -0.03;
  const minX = Math.min(...vertices.map(({ x }) => x));
  const maxX = Math.max(...vertices.map(({ x }) => x));
  const minY = Math.min(...vertices.map(({ y }) => y));
  const maxY = Math.max(...vertices.map(({ y }) => y));
  const silhouette = vertices.map(({ x, y }) => [
    (((x - minX) / (maxX - minX) - 0.5) * Math.cos(rotation)
      - ((y - minY) / (maxY - minY) - 0.5) * Math.sin(rotation)) * scale + 0.5 + offsetX,
    (((x - minX) / (maxX - minX) - 0.5) * Math.sin(rotation)
      + ((y - minY) / (maxY - minY) - 0.5) * Math.cos(rotation)) * scale + 0.5 + offsetY
  ]);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!contains(silhouette, (x + 0.5) / width, 1 - (y + 0.5) / height)) continue;
      const offset = (y * width + x) * 4;
      pixels[offset] = 220;
      pixels[offset + 1] = 30;
      pixels[offset + 2] = 150;
      pixels[offset + 3] = 255;
    }
  }

  const alignment = suggestPlanarAlignment(root, {
    data: pixels,
    colorData: pixels,
    width,
    height
  });
  assert.ok(alignment);
  assert.ok(alignment.fitScore > 0.9, JSON.stringify(alignment));
  assert.ok(Math.abs(alignment.scale - scale) < 0.12);
  assert.ok(Math.abs(alignment.offsetX - offsetX * 100) < 3);
  assert.ok(Math.abs(alignment.offsetY - offsetY * 100) < 6);
});

test('applyPlanarRotation turns a model around its center without shifting it', () => {
  const geometry = new THREE.BoxGeometry(4, 2, 1);
  const root = new THREE.Group();
  root.position.set(8, -3, 2);
  root.add(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial()));
  root.updateMatrixWorld(true);
  const center = new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3());
  const before = new THREE.Vector3(2, 1, 0.5).applyMatrix4(root.matrixWorld);

  applyPlanarRotation(root, 90, 'xy');

  const after = new THREE.Vector3(2, 1, 0.5).applyMatrix4(root.matrixWorld);
  const newCenter = new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3());
  assert.ok(center.distanceTo(newCenter) < 1e-6);
  assert.ok(after.distanceTo(new THREE.Vector3(7, -1, 2.5)) < 1e-6);
});

test('planar colorization samples individual vertices and preserves normals', () => {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0, 1, 0, 0, 0, 1, 0
  ], 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute([
    0, 0, 1, 0, 0, 1, 0, 0, 1
  ], 3));
  const root = new THREE.Group();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
  root.add(mesh);

  colorizeModel(root, {
    width: 2,
    height: 2,
    data: new Uint8ClampedArray([
      255, 0, 0, 255, 0, 255, 0, 255,
      0, 0, 255, 255, 255, 255, 0, 255
    ])
  }, {
    mode: 'planar',
    axis: 'xy',
    rotation: 0,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    filamentCount: 6,
    palette: []
  });

  const colors = mesh.geometry.attributes.color;
  assert.notDeepEqual(
    [colors.getX(0), colors.getY(0), colors.getZ(0)],
    [colors.getX(1), colors.getY(1), colors.getZ(1)]
  );
  for (let i = 0; i < mesh.geometry.attributes.normal.count; i += 1) {
    assert.equal(mesh.geometry.attributes.normal.getZ(i), 1);
  }
});

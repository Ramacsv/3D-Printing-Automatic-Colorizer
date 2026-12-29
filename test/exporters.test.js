import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import * as THREE from 'three';
import { export3MF, exportAMF, exportOBJ, exportSTL } from '../src/exporters.js';

function triangle() {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0, 1, 0, 0, 0, 1, 0
  ], 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute([
    1, 0, 0, 1, 0, 0, 1, 0, 0
  ], 3));
  const root = new THREE.Group();
  root.add(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true })));
  return root;
}

test('OBJ export preserves per-vertex color and transformed coordinates', () => {
  const root = triangle();
  root.position.x = 4;
  const output = new TextDecoder().decode(exportOBJ(root));
  assert.match(output, /v 4\.000000 0\.000000 0\.000000 1\.0000 0\.0000 0\.0000/);
  assert.match(output, /f 1 2 3/);
});

test('exports convert linear vertex colors to sRGB and constrain them to the filament palette', () => {
  const root = triangle();
  root.userData.colorPalette = ['#00ff00'];
  const output = new TextDecoder().decode(exportOBJ(root));
  assert.match(output, /v 0\.000000 0\.000000 0\.000000 0\.0000 1\.0000 0\.0000/);
});

test('exports snap colors using perceptual distance rather than raw RGB distance', () => {
  const root = triangle();
  root.userData.colorPalette = ['#00ff00', '#0000ff'];
  const output = new TextDecoder().decode(exportOBJ(root));
  assert.match(output, /v 0\.000000 0\.000000 0\.000000 0\.0000 1\.0000 0\.0000/);
});

test('3MF export is a package with embedded base-material colors', async () => {
  const archive = await JSZip.loadAsync(await export3MF(triangle()));
  const model = await archive.file('3D/3dmodel.model').async('string');
  assert.match(model, /<basematerials/);
  assert.match(model, /displaycolor="#ff0000"/);
  assert.match(model, /<triangle v1="0" v2="1" v3="2"/);
});

test('AMF export associates triangle volume with color material', () => {
  const output = new TextDecoder().decode(exportAMF(triangle()));
  assert.match(output, /<volume materialid="1">/);
  assert.match(output, /<r>1<\/r><g>0<\/g><b>0<\/b>/);
});

test('binary STL export contains triangle geometry and no color attributes', () => {
  const output = exportSTL(triangle());
  const view = new DataView(output.buffer, output.byteOffset, output.byteLength);
  assert.equal(view.getUint32(80, true), 1);
  assert.equal(output.byteLength, 134);
});

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { ThreeMFLoader } from 'three/addons/loaders/3MFLoader.js';
import { AMFLoader } from 'three/addons/loaders/AMFLoader.js';
import UTIF from 'utif';
import { extractPalette, colorizeModel, removeEdgeBackground, suggestPlanarAlignment, applyPlanarRotation } from './colorize.js';
import { serializeModel } from './exporters.js';
import { locale, t } from './i18n.js';

const $ = (selector) => document.querySelector(selector);
const canvas = $('#three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x000000, 0);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 10000);
camera.position.set(2.7, 2.5, 3.5);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
scene.add(new THREE.HemisphereLight(0xe9f1ff, 0x363443, 2.1));
const keyLight = new THREE.DirectionalLight(0xfff1df, 3.2);
keyLight.position.set(3, 5, 4);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0x9fb8ff, 1.2);
fillLight.position.set(-4, 1, -3);
scene.add(fillLight);
const grid = new THREE.GridHelper(10, 20, 0x4b4d57, 0x303139);
grid.material.transparent = true;
grid.material.opacity = 0.32;
scene.add(grid);

let model = null;
let originalModel = null;
let modelFile = null;
let imageData = null;
let currentImageUrl = null;
let palette = [];
let axis = 'xy';
let currentView = 'model';
let projectionAutoAligned = false;
let toastTimer;
let stepImporterPromise;
let activeToast = null;
let activeStatus = { message: 'Ready when you are', values: {} };

function localizeMessage(message) {
  const unsupportedFormat = message.match(/^Unsupported model format: \.(.+)$/);
  if (unsupportedFormat) {
    return t('Unsupported model format: .{extension}', { extension: unsupportedFormat[1] });
  }
  return t(message);
}

const mappingControls = () => ({
  mode: $('#mapping-mode').value,
  axis,
  rotation: Number($('#rotation').value),
  scale: Number($('#scale').value),
  offsetX: Number($('#offset-x').value),
  offsetY: Number($('#offset-y').value),
  filamentCount: Number($('#filament-count').value),
  palette
});

function resize() {
  const bounds = $('#viewport').getBoundingClientRect();
  renderer.setSize(bounds.width, bounds.height, false);
  camera.aspect = bounds.width / bounds.height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('#viewport'));

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

function toast(message, error = false) {
  activeToast = { message, error };
  const element = $('#toast');
  element.textContent = localizeMessage(message);
  element.classList.toggle('error', error);
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('visible'), 3600);
}

function setStatus(message, values = {}) {
  activeStatus = { message, values };
  $('#status-text').textContent = t(message, values);
}

window.addEventListener('localechange', () => {
  $('#status-text').textContent = t(activeStatus.message, activeStatus.values);
  $('#filament-value').textContent = t('{count} colors', { count: $('#filament-count').value });
  if (activeToast) $('#toast').textContent = localizeMessage(activeToast.message);
});
setStatus('Ready when you are');
$('#filament-value').textContent = t('{count} colors', { count: $('#filament-count').value });

function setLoading(loading) {
  $('#loading-state').hidden = !loading;
  $('#empty-state').hidden = loading || Boolean(model);
}

function dispose(object) {
  if (!object) return;
  object.traverse((child) => {
    child.geometry?.dispose();
    if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
    else child.material?.dispose();
  });
}

function fitModel(root) {
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(root);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const maxSize = Math.max(size.x, size.y, size.z, 0.1);
  controls.target.copy(center);
  const axes = [
    { length: size.x, direction: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0) },
    { length: size.y, direction: new THREE.Vector3(0, 1, 0), up: new THREE.Vector3(0, 0, 1) },
    { length: size.z, direction: new THREE.Vector3(0, 0, 1), up: new THREE.Vector3(0, 1, 0) }
  ];
  const thinnestAxis = axes.reduce((thin, axis) => axis.length < thin.length ? axis : thin);
  if (thinnestAxis.length < maxSize * 0.18) {
    camera.up.copy(thinnestAxis.up);
    camera.position.copy(center).addScaledVector(thinnestAxis.direction, maxSize * 2.2);
  } else {
    camera.up.set(0, 1, 0);
    camera.position.copy(center).add(new THREE.Vector3(maxSize * 1.8, maxSize * 1.4, maxSize * 2));
  }
  camera.near = Math.max(maxSize / 1000, 0.001);
  camera.far = maxSize * 100;
  camera.updateProjectionMatrix();
  controls.update();
  const formatDimension = (value) => `${value.toFixed(value >= 100 ? 0 : 1)} mm`;
  $('#model-dimensions').textContent = `${formatDimension(size.x)} × ${formatDimension(size.y)} × ${formatDimension(size.z)}`;
  $('#model-dimensions').removeAttribute('data-i18n');
}

async function loadStep(file) {
  if (!window.occtimportjs) {
    stepImporterPromise ||= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('../occt-import-js.js', import.meta.url).href;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('The STEP importer could not be loaded.'));
      document.head.append(script);
    });
    await stepImporterPromise;
  }
  const wasmUrl = new URL('../occt-import-js.wasm', import.meta.url).href;
  const occt = await window.occtimportjs({ locateFile: () => wasmUrl });
  const result = occt.ReadStepFile(new Uint8Array(await file.arrayBuffer()), null);
  if (!result.success || !result.meshes?.length) throw new Error('STEP import failed. Check that the file contains a valid solid.');
  const group = new THREE.Group();
  for (const mesh of result.meshes) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(mesh.attributes.position.array, 3));
    if (mesh.attributes.normal?.array) geometry.setAttribute('normal', new THREE.Float32BufferAttribute(mesh.attributes.normal.array, 3));
    if (mesh.index?.array) geometry.setIndex(mesh.index.array);
    const color = mesh.color || [0.72, 0.76, 0.82];
    group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: new THREE.Color(...color) })));
  }
  return group;
}

async function parseModel(file) {
  const extension = file.name.split('.').pop().toLowerCase();
  if (extension === 'step' || extension === 'stp') return loadStep(file);
  if (extension === 'stl') return new THREE.Mesh(new STLLoader().parse(await file.arrayBuffer()), new THREE.MeshStandardMaterial({ color: 0x9ba2af, roughness: 0.78 }));
  if (extension === 'obj') return new OBJLoader().parse(await file.text());
  if (extension === '3mf') return new ThreeMFLoader().parse(await file.arrayBuffer());
  if (extension === 'amf') return new AMFLoader().parse(await file.text());
  throw new Error(`Unsupported model format: .${extension}`);
}

async function openModel(file) {
  if (!file) return;
  setLoading(true);
  setStatus('Loading {filename}…', { filename: file.name });
  try {
    const parsed = await parseModel(file);
    if (model) {
      scene.remove(model);
      dispose(model);
    }
    model = parsed;
    originalModel = parsed.clone(true);
    modelFile = file;
    projectionAutoAligned = false;
    scene.add(model);
    fitModel(model);
    $('#empty-state').hidden = true;
    $('#model-file-name').textContent = file.name;
    $('#model-file-name').removeAttribute('data-i18n');
    $('#model-file-meta').textContent = `${(file.size / 1048576).toFixed(2)} MB · ${file.name.split('.').pop().toUpperCase()}`;
    $('#project-title').textContent = file.name.replace(/\.[^.]+$/, '');
    $('#project-title').removeAttribute('data-i18n');
    $('#export-button').disabled = false;
    $('#reset-colors').disabled = !imageData;
    setStatus('Model loaded — add a reference image');
    if (imageData) applyColorization();
  } catch (error) {
    toast(error.message || 'Could not load this model.', true);
    setStatus('Model could not be loaded');
  } finally {
    setLoading(false);
  }
}

async function decodeImage(file) {
  const extension = file.name.split('.').pop().toLowerCase();
  let blob = file;
  if (['heic', 'heif'].includes(extension)) {
    const convert = (await import('heic2any')).default;
    const converted = await convert({ blob: file, toType: 'image/png' });
    blob = Array.isArray(converted) ? converted[0] : converted;
  }
  if (['tif', 'tiff'].includes(extension)) {
    const buffer = await file.arrayBuffer();
    const pages = UTIF.decode(buffer);
    if (!pages.length) throw new Error('Could not read this TIFF image.');
    UTIF.decodeImage(buffer, pages[0]);
    const rgba = UTIF.toRGBA8(pages[0]);
    const data = new Uint8ClampedArray(rgba);
    return { data, width: pages[0].width, height: pages[0].height, preview: await bitmapFromPixels(data, pages[0].width, pages[0].height) };
  }
  const bitmap = await createImageBitmap(blob);
  const offscreen = document.createElement('canvas');
  offscreen.width = bitmap.width;
  offscreen.height = bitmap.height;
  const context = offscreen.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  const pixels = context.getImageData(0, 0, bitmap.width, bitmap.height);
  return { data: pixels.data, width: bitmap.width, height: bitmap.height, preview: await createImageBitmap(blob) };
}

async function bitmapFromPixels(data, width, height) {
  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  offscreen.getContext('2d').putImageData(new ImageData(data, width, height), 0, 0);
  return createImageBitmap(offscreen);
}

async function openImage(file) {
  if (!file) return;
  setStatus('Analyzing {filename}…', { filename: file.name });
  try {
    const decoded = await decodeImage(file);
    imageData = { ...decoded, colorData: removeEdgeBackground(decoded) };
    projectionAutoAligned = false;
    if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = URL.createObjectURL(await createImageBlob(decoded));
    $('#reference-image').src = currentImageUrl;
    $('#image-file-name').textContent = file.name;
    $('#image-file-name').removeAttribute('data-i18n');
    $('#image-file-meta').textContent = `${decoded.width} × ${decoded.height} px`;
    palette = extractPalette(imageData.colorData, Number($('#filament-count').value));
    renderPalette();
    $('#reset-colors').disabled = !model;
    $('#export-button').disabled = !model;
    setStatus(model ? 'Reference ready — colorization updated' : 'Reference loaded — add a 3D model');
    if (model) applyColorization();
  } catch (error) {
    toast(error.message || 'Could not read this image.', true);
    setStatus('Reference image could not be loaded');
  }
}

async function createImageBlob(decoded) {
  const canvas = document.createElement('canvas');
  canvas.width = decoded.width;
  canvas.height = decoded.height;
  canvas.getContext('2d').putImageData(new ImageData(decoded.data, decoded.width, decoded.height), 0, 0);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

function renderPalette() {
  const container = $('#palette-swatches');
  container.replaceChildren(...palette.map((color) => {
    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.backgroundColor = color;
    swatch.title = color.toUpperCase();
    return swatch;
  }));
}

function applyColorization() {
  if (!model || !imageData) return;
  try {
    const settings = mappingControls();
    if (!projectionAutoAligned && settings.mode !== 'triplanar') {
      projectionAutoAligned = true;
      const alignment = suggestPlanarAlignment(model, imageData, settings.axis);
      if (alignment) {
        applyPlanarRotation(model, alignment.rotation, settings.axis);
        fitModel(model);
        settings.rotation = Number(alignment.rotation.toFixed(0));
        settings.scale = Number(alignment.scale.toFixed(2));
        settings.offsetX = Number(alignment.offsetX.toFixed(0));
        settings.offsetY = Number(alignment.offsetY.toFixed(0));
        $('#rotation').value = String(settings.rotation);
        $('#rotation-value').textContent = `${settings.rotation}°`;
        $('#scale').value = String(settings.scale);
        $('#scale-value').textContent = `${settings.scale.toFixed(2)}×`;
        $('#offset-x').value = String(settings.offsetX);
        $('#offset-x-value').textContent = `${settings.offsetX}%`;
        $('#offset-y').value = String(settings.offsetY);
        $('#offset-y-value').textContent = `${settings.offsetY}%`;
      }
    }
    colorizeModel(model, imageData, settings);
    $('#reference-preview').hidden = true;
    setStatus('Colorization updated');
  } catch (error) {
    toast(error.message || 'Colorization failed.', true);
    setStatus('Colorization failed');
  }
}

function updatePaletteAndColorize() {
  if (imageData) {
    palette = extractPalette(imageData.colorData, Number($('#filament-count').value));
    renderPalette();
  }
  applyColorization();
}

function exportName() {
  const baseName = modelFile.name.replace(/\.[^.]+$/, '');
  const extension = $('#export-format').value;
  return `${baseName} colorized.${extension}`;
}

async function exportModel() {
  if (!model || !modelFile) return;
  const format = $('#export-format').value;
  try {
    setStatus('Preparing export…');
    const data = await serializeModel(model, format);
    const result = await window.chromaForge.saveFile({ defaultPath: exportName(), data, locale });
    if (result.canceled) {
      setStatus('Export canceled');
      return;
    }
    setStatus('Exported {filename}', { filename: result.filePath.split(/[\\/]/).pop() });
    toast('Model exported successfully.');
  } catch (error) {
    toast(error.message || 'Export failed.', true);
    setStatus('Export failed');
  }
}

function activateFilePicker(input) {
  input.click();
}

$('#model-picker').addEventListener('click', (event) => {
  if (event.target !== $('#model-input')) activateFilePicker($('#model-input'));
});
$('#image-picker').addEventListener('click', (event) => {
  if (event.target !== $('#image-input')) activateFilePicker($('#image-input'));
});
$('#browse-model').addEventListener('click', () => activateFilePicker($('#model-input')));
$('#model-input').addEventListener('change', (event) => openModel(event.target.files[0]));
$('#image-input').addEventListener('change', (event) => openImage(event.target.files[0]));
$('#export-button').addEventListener('click', () => {
  if ($('#export-format').value === 'stl') $('#modal-backdrop').hidden = false;
  else exportModel();
});
$('#cancel-export').addEventListener('click', () => { $('#modal-backdrop').hidden = true; });
$('#confirm-export').addEventListener('click', () => { $('#modal-backdrop').hidden = true; exportModel(); });
$('#export-format').addEventListener('change', (event) => { $('#stl-warning').hidden = event.target.value !== 'stl'; });
$('#mapping-mode').addEventListener('change', () => {
  $('#projection-controls').classList.toggle('muted-controls', $('#mapping-mode').value === 'palette');
  applyColorization();
});
$('#axis-control').addEventListener('click', (event) => {
  const button = event.target.closest('[data-axis]');
  if (!button) return;
  axis = button.dataset.axis;
  $('#axis-control').querySelectorAll('button').forEach((item) => item.classList.toggle('selected', item === button));
  applyColorization();
});
for (const id of ['rotation', 'scale', 'offset-x', 'offset-y']) {
  $(`#${id}`).addEventListener('input', () => {
    const val = Number($(`#${id}`).value);
    const display = id === 'rotation' ? `${val}°` : id === 'scale' ? `${val.toFixed(2)}×` : `${val}%`;
    $(`#${id}-value`).textContent = display;
    applyColorization();
  });
}
$('#filament-count').addEventListener('input', (event) => {
  $('#filament-value').textContent = t('{count} colors', { count: event.target.value });
  updatePaletteAndColorize();
});
$('#fit-view').addEventListener('click', () => model && fitModel(model));
$('#reset-colors').addEventListener('click', () => {
  if (!model || !originalModel) return;
  scene.remove(model);
  dispose(model);
  model = originalModel.clone(true);
  projectionAutoAligned = false;
  scene.add(model);
  if (imageData) applyColorization();
  setStatus('Colorization reset');
});
$('#theme-toggle').addEventListener('click', () => document.body.classList.toggle('light-theme'));
$('#help-button').addEventListener('click', () => toast('Tip: use the mouse to orbit and zoom. Drag model and image files into the viewport.'));
document.querySelectorAll('.view-tab').forEach((button) => button.addEventListener('click', () => {
  currentView = button.dataset.view;
  document.querySelectorAll('.view-tab').forEach((tab) => tab.classList.toggle('active', tab === button));
  $('#reference-preview').hidden = currentView !== 'reference' || !imageData;
  canvas.style.opacity = currentView === 'reference' ? '0.12' : '1';
}));

const viewport = $('#viewport');
viewport.addEventListener('dragover', (event) => {
  event.preventDefault();
  viewport.classList.add('drag-over');
});
viewport.addEventListener('dragleave', (event) => {
  if (!viewport.contains(event.relatedTarget)) viewport.classList.remove('drag-over');
});
viewport.addEventListener('drop', (event) => {
  event.preventDefault();
  viewport.classList.remove('drag-over');
  for (const file of event.dataTransfer.files) {
    const extension = file.name.split('.').pop().toLowerCase();
    if (['3mf', 'stl', 'obj', 'amf', 'step', 'stp'].includes(extension)) openModel(file);
    else if (['jpg', 'jpeg', 'png', 'svg', 'tif', 'tiff', 'heic', 'heif', 'webp'].includes(extension)) openImage(file);
  }
});
window.addEventListener('keydown', (event) => {
  if (event.key === '?' && !['INPUT', 'SELECT'].includes(document.activeElement.tagName)) {
    toast('Drag to orbit · Scroll to zoom · Use the sidebar to adjust projection and filament colors.');
  }
});

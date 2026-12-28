import * as THREE from 'three';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function extractPalette(pixels, count) {
  const samples = [];
  const step = Math.max(4, Math.floor(pixels.length / (4 * 12000)) * 4);
  for (let i = 0; i < pixels.length; i += step) {
    if (pixels[i + 3] > 32) samples.push([pixels[i], pixels[i + 1], pixels[i + 2]]);
  }
  if (!samples.length) throw new Error('The reference image has no visible pixels.');

  const centers = [samples[0]];
  while (centers.length < count) {
    let farthest = samples[0];
    let maxDistance = -1;
    for (const sample of samples) {
      const distance = Math.min(...centers.map((center) => colorDistance(sample, center)));
      if (distance > maxDistance) {
        farthest = sample;
        maxDistance = distance;
      }
    }
    centers.push([...farthest]);
  }

  for (let iteration = 0; iteration < 8; iteration += 1) {
    const sums = centers.map(() => [0, 0, 0, 0]);
    for (const sample of samples) {
      const index = nearestColor(sample, centers);
      sums[index][0] += sample[0];
      sums[index][1] += sample[1];
      sums[index][2] += sample[2];
      sums[index][3] += 1;
    }
    for (let i = 0; i < centers.length; i += 1) {
      if (sums[i][3]) centers[i] = sums[i].slice(0, 3).map((value) => Math.round(value / sums[i][3]));
    }
  }
  return centers.map(([r, g, b]) => `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`);
}

function colorDistance(a, b) {
  const r = a[0] - b[0];
  const g = a[1] - b[1];
  const bl = a[2] - b[2];
  return r * r * 0.30 + g * g * 0.59 + bl * bl * 0.11;
}

function nearestColor(color, palette) {
  let nearest = 0;
  let distance = Infinity;
  for (let i = 0; i < palette.length; i += 1) {
    const candidate = typeof palette[i] === 'string'
      ? [1, 3, 5].map((offset) => Number.parseInt(palette[i].slice(offset, offset + 2), 16))
      : palette[i];
    const nextDistance = colorDistance(color, candidate);
    if (nextDistance < distance) {
      distance = nextDistance;
      nearest = i;
    }
  }
  return nearest;
}

export function colorizeModel(root, imageData, settings) {
  root.updateMatrixWorld(true);
  const inverseRoot = root.matrixWorld.clone().invert();
  const meshes = [];
  const bounds = new THREE.Box3();
  root.traverse((object) => {
    if (!object.isMesh || !object.geometry?.attributes?.position) return;
    const transform = inverseRoot.clone().multiply(object.matrixWorld);
    const position = object.geometry.attributes.position;
    for (let i = 0; i < position.count; i += 1) {
      bounds.expandByPoint(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(transform));
    }
    meshes.push({ object, transform });
  });
  if (!meshes.length || bounds.isEmpty()) throw new Error('No printable mesh geometry was found.');

  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const image = {
    data: imageData.data,
    width: imageData.width,
    height: imageData.height
  };
  const palette = settings.palette || [];
  const limits = Math.max(2, settings.filamentCount);

  for (const { object, transform } of meshes) {
    let geometry = object.geometry;
    if (geometry.index) geometry = geometry.toNonIndexed();
    else geometry = geometry.clone();
    const position = geometry.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(transform);

    for (let i = 0; i < position.count; i += 3) {
      const points = [];
      const normal = new THREE.Vector3();
      for (let vertex = 0; vertex < 3; vertex += 1) {
        const point = new THREE.Vector3().fromBufferAttribute(position, i + vertex).applyMatrix4(transform);
        points.push(point);
      }
      if (geometry.attributes.normal) {
        normal.fromBufferAttribute(geometry.attributes.normal, i).applyMatrix3(normalMatrix).normalize();
      } else {
        normal.subVectors(points[1], points[0]).cross(new THREE.Vector3().subVectors(points[2], points[0])).normalize();
      }
      const point = points[0].add(points[1]).add(points[2]).multiplyScalar(1 / 3);
      let sampled;
      if (settings.mode === 'palette' && palette.length) {
        const sample = sampleImage(image, point, bounds, size, settings, normal).map((value) => value * 255);
        const index = Math.min(nearestColor(sample, palette), limits - 1);
        sampled = parseHex(palette[index]);
      } else {
        const raw = settings.mode === 'triplanar'
          ? sampleTriplanar(image, point, bounds, size, settings, normal)
          : sampleImage(image, point, bounds, size, settings, normal);
        sampled = palette.length
          ? parseHex(palette[Math.min(nearestColor(raw.map((value) => value * 255), palette), limits - 1)])
          : raw.map((value) => value / 255);
      }
      for (let vertex = 0; vertex < 3; vertex += 1) colors.set(sampled, (i + vertex) * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    object.geometry = geometry;
    object.material = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      vertexColors: true,
      roughness: 0.76,
      metalness: 0
    });
    object.material.side = THREE.DoubleSide;
  }
  root.userData.colorized = true;
}

function sampleTriplanar(image, point, bounds, size, settings, normal) {
  const weights = [Math.abs(normal.x), Math.abs(normal.y), Math.abs(normal.z)];
  const power = 4;
  const sum = weights.reduce((total, value) => total + value ** power, 0) || 1;
  const x = sampleImage(image, point, bounds, size, { ...settings, axis: 'yz' }, normal);
  const y = sampleImage(image, point, bounds, size, { ...settings, axis: 'xz' }, normal);
  const z = sampleImage(image, point, bounds, size, { ...settings, axis: 'xy' }, normal);
  return [0, 1, 2].map((channel) => (
    (x[channel] * weights[0] ** power + y[channel] * weights[1] ** power + z[channel] * weights[2] ** power) / sum
  ));
}

function sampleImage(image, point, bounds, size, settings) {
  let u;
  let v;
  if (settings.axis === 'xz') {
    u = (point.x - bounds.min.x) / (size.x || 1);
    v = (point.z - bounds.min.z) / (size.z || 1);
  } else if (settings.axis === 'yz') {
    u = (point.z - bounds.min.z) / (size.z || 1);
    v = (point.y - bounds.min.y) / (size.y || 1);
  } else {
    u = (point.x - bounds.min.x) / (size.x || 1);
    v = (point.y - bounds.min.y) / (size.y || 1);
  }
  const angle = (settings.rotation || 0) * Math.PI / 180;
  const scale = settings.scale || 1;
  const x = ((u - 0.5) * Math.cos(angle) - (v - 0.5) * Math.sin(angle)) / scale + 0.5 + (settings.offsetX || 0) / 100;
  const y = ((u - 0.5) * Math.sin(angle) + (v - 0.5) * Math.cos(angle)) / scale + 0.5 + (settings.offsetY || 0) / 100;
  const px = Math.round(clamp(x, 0, 1) * (image.width - 1));
  const py = Math.round((1 - clamp(y, 0, 1)) * (image.height - 1));
  const index = (py * image.width + px) * 4;
  return [image.data[index] / 255, image.data[index + 1] / 255, image.data[index + 2] / 255];
}

function parseHex(hex) {
  return [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
}

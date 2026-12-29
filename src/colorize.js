import * as THREE from 'three';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function isNeutral(data, offset) {
  const red = data[offset];
  const green = data[offset + 1];
  const blue = data[offset + 2];
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  return maximum === 0 || (
    (maximum - minimum) / maximum <= 0.16
    || (maximum <= 64 && maximum - minimum <= 16)
  );
}

export function removeEdgeBackground(imageData) {
  const { data, width, height } = imageData;
  const pixelCount = width * height;
  if (data.length !== pixelCount * 4) throw new Error('Reference image pixel data is incomplete.');

  const background = new Uint8Array(pixelCount);
  const stride = Math.max(1, Math.floor((width + height) / 1000));
  const borderBand = Math.max(1, Math.floor(Math.min(width, height) / 16));
  let borderSamples = 0;
  let neutralBorderSamples = 0;
  const sampleBorder = (x, y) => {
    borderSamples += 1;
    if (isNeutral(data, (y * width + x) * 4)) neutralBorderSamples += 1;
  };
  for (let inset = 0; inset <= borderBand; inset += stride) {
    for (let x = 0; x < width; x += stride) {
      sampleBorder(x, inset);
      sampleBorder(x, height - 1 - inset);
    }
    for (let y = inset + stride; y < height - inset; y += stride) {
      sampleBorder(inset, y);
      sampleBorder(width - 1 - inset, y);
    }
  }
  const sampleStep = Math.max(1, Math.floor(pixelCount / 50000));
  let visibleSamples = 0;
  let colorfulSamples = 0;
  for (let pixel = 0; pixel < pixelCount; pixel += sampleStep) {
    const offset = pixel * 4;
    if (data[offset + 3] <= 32) continue;
    visibleSamples += 1;
    if (!isNeutral(data, offset)) colorfulSamples += 1;
  }
  const hasNeutralBackground = borderSamples > 0
    && neutralBorderSamples / borderSamples >= 0.55
    && colorfulSamples / Math.max(visibleSamples, 1) >= 0.05;

  for (let i = 0; i < pixelCount; i += 1) {
    const offset = i * 4;
    if (data[offset + 3] <= 32 || (hasNeutralBackground && isNeutral(data, offset))) {
      background[i] = 1;
    }
  }

  const queue = new Uint32Array(pixelCount);
  let head = 0;
  let tail = 0;
  const enqueue = (index) => {
    if (background[index] !== 1) return;
    background[index] = 2;
    queue[tail++] = index;
  };

  for (let inset = 0; inset <= borderBand; inset += 1) {
    for (let x = 0; x < width; x += 1) {
      enqueue(inset * width + x);
      enqueue((height - 1 - inset) * width + x);
    }
    for (let y = inset + 1; y < height - inset - 1; y += 1) {
      enqueue(y * width + inset);
      enqueue(y * width + width - 1 - inset);
    }
  }
  for (let i = 0; i < pixelCount; i += 1) {
    if (data[i * 4 + 3] <= 32) enqueue(i);
  }
  while (head < tail) {
    const index = queue[head++];
    const x = index % width;
    if (x > 0) enqueue(index - 1);
    if (x + 1 < width) enqueue(index + 1);
    if (index >= width) enqueue(index - width);
    if (index + width < pixelCount) enqueue(index + width);
  }

  const nearestSource = new Int32Array(pixelCount);
  nearestSource.fill(-1);
  head = 0;
  tail = 0;
  const addSource = (index, source) => {
    if (background[index] !== 2 || nearestSource[index] !== -1) return;
    nearestSource[index] = source;
    queue[tail++] = index;
  };
  for (let index = 0; index < pixelCount; index += 1) {
    if (background[index] !== 2) continue;
    const x = index % width;
    if (x > 0 && background[index - 1] !== 2) addSource(index, index - 1);
    if (x + 1 < width && background[index + 1] !== 2) addSource(index, index + 1);
    if (index >= width && background[index - width] !== 2) addSource(index, index - width);
    if (index + width < pixelCount && background[index + width] !== 2) addSource(index, index + width);
  }
  while (head < tail) {
    const index = queue[head++];
    const source = nearestSource[index];
    const x = index % width;
    if (x > 0) addSource(index - 1, source);
    if (x + 1 < width) addSource(index + 1, source);
    if (index >= width) addSource(index - width, source);
    if (index + width < pixelCount) addSource(index + width, source);
  }

  const result = new Uint8ClampedArray(data);
  for (let index = 0; index < pixelCount; index += 1) {
    if (background[index] !== 2) continue;
    const source = nearestSource[index];
    if (source < 0) {
      result[index * 4 + 3] = 0;
      continue;
    }
    const sourceOffset = source * 4;
    const offset = index * 4;
    result[offset] = data[sourceOffset];
    result[offset + 1] = data[sourceOffset + 1];
    result[offset + 2] = data[sourceOffset + 2];
    result[offset + 3] = 0;
  }
  return result;
}

export function extractPalette(pixels, count) {
  const visibleSamples = [];
  const vividSamples = [];
  const step = Math.max(4, Math.floor(pixels.length / (4 * 12000)) * 4);
  for (let i = 0; i < pixels.length; i += step) {
    if (pixels[i + 3] <= 32) continue;
    const sample = [pixels[i], pixels[i + 1], pixels[i + 2]];
    visibleSamples.push(sample);
    const maximum = Math.max(...sample);
    const minimum = Math.min(...sample);
    if (maximum >= 96 && (maximum - minimum) / maximum >= 0.35) vividSamples.push(sample);
  }
  const samples = vividSamples.length >= Math.min(count * 4, visibleSamples.length * 0.1)
    ? vividSamples
    : visibleSamples;
  if (!samples.length) throw new Error('The reference image has no visible pixels.');

  const sampleLabs = samples.map(rgbToLab);
  let firstCenter = 0;
  let mostChroma = -1;
  for (let i = 0; i < sampleLabs.length; i += 1) {
    const chroma = sampleLabs[i][1] ** 2 + sampleLabs[i][2] ** 2;
    if (chroma > mostChroma) {
      mostChroma = chroma;
      firstCenter = i;
    }
  }
  const centers = [[...samples[firstCenter]]];
  let centerLabs = [sampleLabs[firstCenter]];
  while (centers.length < count) {
    let farthest = 0;
    let maxDistance = -1;
    for (let i = 0; i < samples.length; i += 1) {
      const distance = Math.min(...centerLabs.map((center) => labDistance(sampleLabs[i], center)));
      if (distance > maxDistance) {
        farthest = i;
        maxDistance = distance;
      }
    }
    centers.push([...samples[farthest]]);
    centerLabs.push(sampleLabs[farthest]);
  }

  for (let iteration = 0; iteration < 8; iteration += 1) {
    const clusters = centers.map(() => []);
    for (let i = 0; i < samples.length; i += 1) {
      clusters[nearestLab(sampleLabs[i], centerLabs)].push(i);
    }
    for (let cluster = 0; cluster < clusters.length; cluster += 1) {
      const members = clusters[cluster];
      if (!members.length) continue;
      const meanLab = [0, 0, 0];
      for (const member of members) {
        for (let channel = 0; channel < 3; channel += 1) meanLab[channel] += sampleLabs[member][channel];
      }
      for (let channel = 0; channel < 3; channel += 1) meanLab[channel] /= members.length;
      let representative = members[0];
      let closest = labDistance(sampleLabs[representative], meanLab);
      for (const member of members.slice(1)) {
        const distance = labDistance(sampleLabs[member], meanLab);
        if (distance < closest) {
          representative = member;
          closest = distance;
        }
      }
      centers[cluster] = [...samples[representative]];
      centerLabs[cluster] = sampleLabs[representative];
    }
  }
  return centers.map(([r, g, b]) => `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`);
}

export function suggestPlanarAlignment(root, imageData, axis = 'xy') {
  const image = imageData.colorData || imageData.data;
  const imageStep = Math.max(1, Math.floor(imageData.width * imageData.height / 50000));
  const referenceX = [];
  const referenceY = [];
  for (let pixel = 0; pixel < imageData.width * imageData.height; pixel += imageStep) {
    if (image[pixel * 4 + 3] <= 32) continue;
    referenceX.push((pixel % imageData.width) / Math.max(imageData.width - 1, 1));
    referenceY.push(1 - Math.floor(pixel / imageData.width) / Math.max(imageData.height - 1, 1));
  }
  if (referenceX.length < 20) return null;

  root.updateMatrixWorld(true);
  const inverseRoot = root.matrixWorld.clone().invert();
  const meshes = [];
  const bounds = new THREE.Box2();
  const projectedPoint = new THREE.Vector2();
  root.traverse((object) => {
    if (!object.isMesh || !object.geometry?.attributes?.position) return;
    const transform = inverseRoot.clone().multiply(object.matrixWorld);
    const position = object.geometry.attributes.position;
    const point = new THREE.Vector3();
    for (let i = 0; i < position.count; i += 1) {
      point.fromBufferAttribute(position, i).applyMatrix4(transform);
      const [x, y] = projectPoint(point, axis);
      projectedPoint.set(x, y);
      bounds.expandByPoint(projectedPoint);
    }
    meshes.push({ object, transform });
  });
  if (!meshes.length || bounds.isEmpty()) return null;

  const size = bounds.getSize(new THREE.Vector2());
  if (!size.x || !size.y) return null;
  const modelX = [];
  const modelY = [];
  const modelTriangles = [];
  for (const { object, transform } of meshes) {
    const geometry = object.geometry;
    const position = geometry.attributes.position;
    const index = geometry.index;
    const pointStride = Math.max(1, Math.ceil(position.count / 24000));
    const point = new THREE.Vector3();
    for (let i = 0; i < position.count; i += pointStride) {
      point.fromBufferAttribute(position, i).applyMatrix4(transform);
      const [x, y] = projectPoint(point, axis);
      modelX.push((x - bounds.min.x) / size.x);
      modelY.push((y - bounds.min.y) / size.y);
    }

    const triangleCount = Math.floor((index?.count || position.count) / 3);
    const triangleStride = Math.max(1, Math.ceil(triangleCount / 12000));
    const vertices = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    for (let triangle = 0; triangle < triangleCount; triangle += triangleStride) {
      const offset = triangle * 3;
      for (let vertex = 0; vertex < 3; vertex += 1) {
        const vertexIndex = index ? index.getX(offset + vertex) : offset + vertex;
        vertices[vertex].fromBufferAttribute(position, vertexIndex).applyMatrix4(transform);
      }
      const normalized = vertices.map((vertex) => {
        const [x, y] = projectPoint(vertex, axis);
        return [(x - bounds.min.x) / size.x, (y - bounds.min.y) / size.y];
      });
      modelTriangles.push(normalized);
      point.copy(vertices[0]).add(vertices[1]).add(vertices[2]).multiplyScalar(1 / 3);
      const [x, y] = projectPoint(point, axis);
      modelX.push((x - bounds.min.x) / size.x);
      modelY.push((y - bounds.min.y) / size.y);
    }
  }

  const reference = radialStats(referenceX, referenceY);
  const modelStats = radialStats(modelX, modelY);
  if (
    reference.strength < 0.12
    || modelStats.strength < 0.12
    || !Number.isFinite(reference.topAngle)
    || !Number.isFinite(modelStats.topAngle)
  ) return null;

  const resolution = 96;
  const referenceMask = new Uint8Array(resolution * resolution);
  const referenceMaskX = [];
  const referenceMaskY = [];
  for (let y = 0; y < resolution; y += 1) {
    const imageY = Math.min(imageData.height - 1, Math.floor((1 - (y + 0.5) / resolution) * imageData.height));
    for (let x = 0; x < resolution; x += 1) {
      const imageX = Math.min(imageData.width - 1, Math.floor((x + 0.5) / resolution * imageData.width));
      if (image[(imageY * imageData.width + imageX) * 4 + 3] > 32) {
        referenceMask[y * resolution + x] = 1;
        referenceMaskX.push((x + 0.5) / resolution);
        referenceMaskY.push(1 - (y + 0.5) / resolution);
      }
    }
  }
  const referenceArea = referenceMask.reduce((total, value) => total + value, 0);
  const rasterizeTriangle = (mask, triangle, cosine, sine, scale, offsetX, offsetY) => {
    const transformed = triangle.map(([x, y]) => {
      const normalizedX = 0.5 + ((x - 0.5) * cosine - (y - 0.5) * sine) * scale + offsetX;
      const normalizedY = 0.5 + ((x - 0.5) * sine + (y - 0.5) * cosine) * scale + offsetY;
      return [normalizedX * resolution, (1 - normalizedY) * resolution];
    });
    const [a, b, c] = transformed;
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (Math.abs(area) < 0.001) return;
    const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
    const maxX = Math.min(resolution - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
    const maxY = Math.min(resolution - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const px = x + 0.5;
        const py = y + 0.5;
        const edgeAB = (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
        const edgeBC = (c[0] - b[0]) * (py - b[1]) - (c[1] - b[1]) * (px - b[0]);
        const edgeCA = (a[0] - c[0]) * (py - c[1]) - (a[1] - c[1]) * (px - c[0]);
        if ((edgeAB >= 0 && edgeBC >= 0 && edgeCA >= 0)
          || (edgeAB <= 0 && edgeBC <= 0 && edgeCA <= 0)) {
          mask[y * resolution + x] = 1;
        }
      }
    }
  };
  const modelMask = new Uint8Array(resolution * resolution);
  for (const triangle of modelTriangles) rasterizeTriangle(modelMask, triangle, 1, 0, 1, 0, 0);
  const modelSamples = [];
  for (let y = 0; y < resolution; y += 1) {
    for (let x = 0; x < resolution; x += 1) {
      if (modelMask[y * resolution + x]) {
        modelSamples.push([(x + 0.5) / resolution, 1 - (y + 0.5) / resolution]);
      }
    }
  }
  const fitReference = radialStats(referenceMaskX, referenceMaskY);
  const fitModel = radialStats(modelSamples.map(([x]) => x), modelSamples.map(([, y]) => y));
  const startingRotation = Number.isFinite(fitReference.topAngle) && Number.isFinite(fitModel.topAngle)
    ? normalizeDegrees(fitReference.topAngle - fitModel.topAngle)
    : normalizeDegrees(reference.topAngle - modelStats.topAngle);
  let best = null;
  const evaluate = (rotation, scale, adjustmentX, adjustmentY) => {
    const radians = rotation * Math.PI / 180;
    const cosine = Math.cos(radians);
    const sine = Math.sin(radians);
    const centerX = 0.5 + ((fitModel.centerX - 0.5) * cosine - (fitModel.centerY - 0.5) * sine) * scale;
    const centerY = 0.5 + ((fitModel.centerX - 0.5) * sine + (fitModel.centerY - 0.5) * cosine) * scale;
    const offsetX = fitReference.centerX - centerX + adjustmentX;
    const offsetY = fitReference.centerY - centerY + adjustmentY;
    const mask = new Uint8Array(resolution * resolution);
    if (modelSamples.length) {
      for (const [modelPointX, modelPointY] of modelSamples) {
        const x = 0.5 + ((modelPointX - 0.5) * cosine - (modelPointY - 0.5) * sine) * scale + offsetX;
        const y = 0.5 + ((modelPointX - 0.5) * sine + (modelPointY - 0.5) * cosine) * scale + offsetY;
        if (x < 0 || x >= 1 || y < 0 || y >= 1) continue;
        const pixelX = Math.floor(x * resolution);
        const pixelY = Math.floor((1 - y) * resolution);
        mask[pixelY * resolution + pixelX] = 1;
      }
    } else {
      for (let i = 0; i < modelX.length; i += 1) {
        const x = 0.5 + ((modelX[i] - 0.5) * cosine - (modelY[i] - 0.5) * sine) * scale + offsetX;
        const y = 0.5 + ((modelX[i] - 0.5) * sine + (modelY[i] - 0.5) * cosine) * scale + offsetY;
        if (x >= 0 && x < 1 && y >= 0 && y < 1) {
          mask[Math.floor((1 - y) * resolution) * resolution + Math.floor(x * resolution)] = 1;
        }
      }
    }
    let intersection = 0;
    let modelArea = 0;
    for (let i = 0; i < mask.length; i += 1) {
      if (!mask[i]) continue;
      modelArea += 1;
      if (referenceMask[i]) intersection += 1;
    }
    const score = intersection / (modelArea + referenceArea - intersection);
    if (!best || score > best.score) {
      best = { rotation, scale, offsetX, offsetY, adjustmentX, adjustmentY, score };
    }
  };

  for (let rotation = startingRotation - 22.5; rotation <= startingRotation + 22.501; rotation += 3) {
    for (let scale = 0.6; scale <= 1.2001; scale += 0.05) {
      for (let adjustmentX = -0.05; adjustmentX <= 0.0501; adjustmentX += 0.025) {
        for (let adjustmentY = -0.05; adjustmentY <= 0.0501; adjustmentY += 0.025) {
          evaluate(rotation, scale, adjustmentX, adjustmentY);
        }
      }
    }
  }

  const refinement = best;
  for (let rotation = refinement.rotation - 3; rotation <= refinement.rotation + 3.001; rotation += 1) {
    const firstScale = Math.max(0.6, refinement.scale - 0.03);
    const lastScale = Math.min(1.2, refinement.scale + 0.03);
    for (let scale = firstScale; scale <= lastScale + 0.0001; scale += 0.01) {
      for (let adjustmentX = Math.max(-0.08, refinement.adjustmentX - 0.02);
        adjustmentX <= Math.min(0.08, refinement.adjustmentX + 0.0201);
        adjustmentX += 0.01) {
        for (let adjustmentY = Math.max(-0.08, refinement.adjustmentY - 0.02);
          adjustmentY <= Math.min(0.08, refinement.adjustmentY + 0.0201);
          adjustmentY += 0.01) {
          evaluate(rotation, scale, adjustmentX, adjustmentY);
        }
      }
    }
  }

  return {
    rotation: best.rotation,
    scale: best.scale,
    offsetX: best.offsetX * 100,
    offsetY: best.offsetY * 100,
    fitScore: best.score
  };
}

export function applyPlanarRotation(root, degrees, axis = 'xy') {
  const rotationAxis = { xy: 'z', xz: 'y', yz: 'x' }[axis];
  if (!rotationAxis || !degrees) return;

  root.updateMatrixWorld(true);
  const inverseRoot = root.matrixWorld.clone().invert();
  const pivot = new THREE.Box3().setFromObject(root)
    .getCenter(new THREE.Vector3())
    .applyMatrix4(inverseRoot);
  const originalPivot = pivot.clone().applyMatrix4(root.matrixWorld);

  root.rotation[rotationAxis] += degrees * Math.PI / 180;
  root.updateMatrixWorld(true);
  const rotatedPivot = pivot.clone().applyMatrix4(root.matrixWorld);
  root.position.add(originalPivot.sub(rotatedPivot));
  root.updateMatrixWorld(true);
}

function projectPoint(point, axis) {
  if (axis === 'xz') return [point.x, point.z];
  if (axis === 'yz') return [point.z, point.y];
  return [point.x, point.y];
}

function radialStats(x, y) {
  const centerX = x.reduce((sum, value) => sum + value, 0) / x.length;
  const centerY = y.reduce((sum, value) => sum + value, 0) / y.length;
  let real = 0;
  let imaginary = 0;
  let totalWeight = 0;
  let topX = 0;
  let topY = 0;
  let topCount = 0;
  let minimumY = Infinity;
  let maximumY = -Infinity;
  for (const value of y) {
    minimumY = Math.min(minimumY, value);
    maximumY = Math.max(maximumY, value);
  }
  const topLimit = maximumY - (maximumY - minimumY) * 0.02;
  for (let i = 0; i < x.length; i += 1) {
    const dx = x[i] - centerX;
    const dy = y[i] - centerY;
    const weight = dx * dx + dy * dy;
    const angle = Math.atan2(dy, dx);
    real += weight * Math.cos(8 * angle);
    imaginary += weight * Math.sin(8 * angle);
    totalWeight += weight;
    if (y[i] >= topLimit) {
      topX += x[i];
      topY += y[i];
      topCount += 1;
    }
  }
  return {
    centerX,
    centerY,
    strength: Math.hypot(real, imaginary) / Math.max(totalWeight, Number.EPSILON),
    topAngle: topCount
      ? Math.atan2(topY / topCount - centerY, topX / topCount - centerX) * 180 / Math.PI
      : NaN
  };
}

function normalizeDegrees(angle) {
  return ((angle + 180) % 360 + 360) % 360 - 180;
}

function rgbToLab([red, green, blue]) {
  const linear = (value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  const r = linear(red);
  const g = linear(green);
  const b = linear(blue);
  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const labCurve = (value) => value > 0.008856 ? Math.cbrt(value) : 7.787 * value + 16 / 116;
  const fx = labCurve(x);
  const fy = labCurve(y);
  const fz = labCurve(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

function labDistance(a, b) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

function nearestLab(colorLab, paletteLabs) {
  let nearest = 0;
  let distance = Infinity;
  for (let i = 0; i < paletteLabs.length; i += 1) {
    const nextDistance = labDistance(colorLab, paletteLabs[i]);
    if (nextDistance < distance) {
      distance = nextDistance;
      nearest = i;
    }
  }
  return nearest;
}

function nearestColor(color, palette, paletteLabs = palette.map((hex) => rgbToLab(
  [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16))
))) {
  return nearestLab(rgbToLab(color), paletteLabs);
}

export function nearestPaletteColor(color, palette) {
  return palette[nearestColor(color, palette)];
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
  const image = {
    data: imageData.colorData || imageData.data,
    width: imageData.width,
    height: imageData.height
  };
  const palette = (settings.palette || []).slice(0, Math.max(1, settings.filamentCount));
  const paletteLabs = palette.map((hex) => rgbToLab(
    [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16))
  ));
  for (const { object, transform } of meshes) {
    let geometry = object.geometry.clone();
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    if (geometry.index) geometry = geometry.toNonIndexed();
    const position = geometry.attributes.position;
    const vertexNormals = geometry.attributes.normal;
    const colors = new Float32Array(position.count * 3);
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(transform);

    for (let i = 0; i < position.count; i += 3) {
      for (let vertex = 0; vertex < 3; vertex += 1) {
        const point = new THREE.Vector3().fromBufferAttribute(position, i + vertex).applyMatrix4(transform);
        const normal = new THREE.Vector3().fromBufferAttribute(vertexNormals, i + vertex).applyMatrix3(normalMatrix).normalize();
        const raw = settings.mode === 'triplanar'
          ? sampleTriplanar(image, point, bounds, size, settings, normal)
          : sampleImage(image, point, bounds, size, settings, normal);
        const sampled = palette.length
          ? parseHex(palette[nearestColor(raw.map((value) => value * 255), palette, paletteLabs)])
          : raw.map(srgbToLinear);
        colors.set(sampled, (i + vertex) * 3);
      }
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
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
  root.userData.colorPalette = palette;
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
  const x = ((u - 0.5) * Math.cos(angle) - (v - 0.5) * Math.sin(angle)) * scale + 0.5 + (settings.offsetX || 0) / 100;
  const y = ((u - 0.5) * Math.sin(angle) + (v - 0.5) * Math.cos(angle)) * scale + 0.5 + (settings.offsetY || 0) / 100;
  const px = clamp(x, 0, 1) * (image.width - 1);
  const py = (1 - clamp(y, 0, 1)) * (image.height - 1);
  const x0 = Math.floor(px);
  const y0 = Math.floor(py);
  const x1 = Math.min(x0 + 1, image.width - 1);
  const y1 = Math.min(y0 + 1, image.height - 1);
  const tx = px - x0;
  const ty = py - y0;
  const channels = [];
  for (let channel = 0; channel < 3; channel += 1) {
    const topLeft = image.data[(y0 * image.width + x0) * 4 + channel] / 255;
    const topRight = image.data[(y0 * image.width + x1) * 4 + channel] / 255;
    const bottomLeft = image.data[(y1 * image.width + x0) * 4 + channel] / 255;
    const bottomRight = image.data[(y1 * image.width + x1) * 4 + channel] / 255;
    const top = topLeft + (topRight - topLeft) * tx;
    const bottom = bottomLeft + (bottomRight - bottomLeft) * tx;
    channels.push(top + (bottom - top) * ty);
  }
  return channels;
}

function parseHex(hex) {
  return [1, 3, 5].map((offset) => srgbToLinear(Number.parseInt(hex.slice(offset, offset + 2), 16) / 255));
}

function srgbToLinear(value) {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

import * as THREE from 'three';
import JSZip from 'jszip';
import { nearestPaletteColor } from './colorize.js';

function getTriangles(root) {
  root.updateMatrixWorld(true);
  const triangles = [];
  root.traverse((object) => {
    if (!object.isMesh || !object.geometry?.attributes?.position) return;
    const geometry = object.geometry;
    const position = geometry.attributes.position;
    const color = geometry.attributes.color;
    const index = geometry.index;
    const count = index ? index.count : position.count;
    const vertexAt = (i) => {
      const vertexIndex = index ? index.getX(i) : i;
      const point = new THREE.Vector3().fromBufferAttribute(position, vertexIndex).applyMatrix4(object.matrixWorld);
      return [point.x, point.y, point.z];
    };
    for (let i = 0; i + 2 < count; i += 3) {
      const vertices = [vertexAt(i), vertexAt(i + 1), vertexAt(i + 2)];
      let rgb = [0.72, 0.76, 0.82];
      if (color) {
        const colors = [0, 1, 2].map((offset) => {
          const vertexIndex = index ? index.getX(i + offset) : i + offset;
          return [color.getX(vertexIndex), color.getY(vertexIndex), color.getZ(vertexIndex)];
        });
        rgb = [0, 1, 2].map((channel) => colors.reduce((total, entry) => total + entry[channel], 0) / 3);
      }
      triangles.push({ vertices, color: exportedColor(rgb, root.userData.colorPalette) });
    }
  });
  if (!triangles.length) throw new Error('There is no triangle geometry to export.');
  return triangles;
}

function colorKey(color) {
  return color.map((value) => Math.round(value * 255)).join(',');
}

function exportedColor(linearColor, palette) {
  const color = linearColor.map((value) => {
    const linear = Math.max(0, Math.min(1, value));
    if (linear === 0 || linear === 1) return linear;
    return linear <= 0.0031308 ? linear * 12.92 : 1.055 * linear ** (1 / 2.4) - 0.055;
  });
  if (!palette?.length) return color;

  const selected = nearestPaletteColor(color.map((value) => value * 255), palette);
  return [1, 3, 5].map((offset) => Number.parseInt(selected.slice(offset, offset + 2), 16) / 255);
}

function rgbHex(color) {
  return `#${color.map((value) => Math.round(value * 255).toString(16).padStart(2, '0')).join('')}`;
}

function xmlEscape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

export function exportOBJ(root) {
  const triangles = getTriangles(root);
  const lines = ['# ChromaForge colorized model'];
  let index = 1;
  for (const triangle of triangles) {
    for (const vertex of triangle.vertices) {
      lines.push(`v ${vertex.map((value) => value.toFixed(6)).join(' ')} ${triangle.color.map((value) => value.toFixed(4)).join(' ')}`);
    }
    lines.push(`f ${index} ${index + 1} ${index + 2}`);
    index += 3;
  }
  return new TextEncoder().encode(lines.join('\n') + '\n');
}

export async function export3MF(root) {
  const triangles = getTriangles(root);
  const colors = [...new Map(triangles.map((triangle) => [colorKey(triangle.color), triangle.color])).values()];
  const colorIds = new Map(colors.map((color, index) => [colorKey(color), index]));
  const vertices = [];
  const faces = [];
  for (const triangle of triangles) {
    const ids = triangle.vertices.map((vertex) => {
      vertices.push(vertex);
      return vertices.length - 1;
    });
    faces.push(`<triangle v1="${ids[0]}" v2="${ids[1]}" v3="${ids[2]}" pid="1" p1="${colorIds.get(colorKey(triangle.color))}"/>`);
  }
  const model = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
 <resources><basematerials id="1">${colors.map((color, index) => `<base name="Filament ${index + 1}" displaycolor="${rgbHex(color)}"/>`).join('')}</basematerials>
  <object id="2" type="model"><mesh><vertices>${vertices.map(([x, y, z]) => `<vertex x="${x}" y="${y}" z="${z}"/>`).join('')}</vertices><triangles>${faces.join('')}</triangles></mesh></object>
 </resources><build><item objectid="2"/></build>
</model>`;
  const zip = new JSZip();
  zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>');
  zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>');
  zip.file('3D/3dmodel.model', model);
  return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
}

export function exportAMF(root) {
  const triangles = getTriangles(root);
  const materials = [...new Map(triangles.map((triangle) => [colorKey(triangle.color), triangle.color])).values()];
  const materialIds = new Map(materials.map((color, index) => [colorKey(color), index]));
  const vertices = [];
  const volumes = materials.map((color) => ({ color, triangles: [] }));
  for (const triangle of triangles) {
    const ids = triangle.vertices.map((vertex) => {
      vertices.push(vertex);
      return vertices.length - 1;
    });
    volumes[materialIds.get(colorKey(triangle.color))].triangles.push(`<triangle><v1>${ids[0]}</v1><v2>${ids[1]}</v2><v3>${ids[2]}</v3></triangle>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?><amf unit="millimeter" version="1.1">
 <object id="1"><mesh><vertices>${vertices.map(([x, y, z]) => `<vertex><coordinates><x>${x}</x><y>${y}</y><z>${z}</z></coordinates></vertex>`).join('')}</vertices>
 ${volumes.map((volume, index) => `<volume materialid="${index + 1}"><color><r>${volume.color[0]}</r><g>${volume.color[1]}</g><b>${volume.color[2]}</b></color>${volume.triangles.join('')}</volume>`).join('')}
 </mesh></object>
 ${materials.map((color, index) => `<material id="${index + 1}"><metadata type="name">Filament ${index + 1}</metadata><color><r>${color[0]}</r><g>${color[1]}</g><b>${color[2]}</b></color></material>`).join('')}
 <constellation id="1"><instance objectid="1"/></constellation></amf>`;
  return new TextEncoder().encode(xml);
}

export function exportSTL(root) {
  const triangles = getTriangles(root);
  const buffer = new ArrayBuffer(84 + triangles.length * 50);
  const view = new DataView(buffer);
  const header = new TextEncoder().encode('ChromaForge geometry export - STL does not support color');
  new Uint8Array(buffer, 0, header.length).set(header);
  view.setUint32(80, triangles.length, true);
  triangles.forEach(({ vertices }, index) => {
    const offset = 84 + index * 50;
    const [a, b, c] = vertices;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz) || 1;
    nx /= length; ny /= length; nz /= length;
    [nx, ny, nz, ...a, ...b, ...c].forEach((value, axis) => view.setFloat32(offset + axis * 4, value, true));
    view.setUint16(offset + 48, 0, true);
  });
  return new Uint8Array(buffer);
}

export async function serializeModel(root, format) {
  if (format === '3mf') return export3MF(root);
  if (format === 'obj') return exportOBJ(root);
  if (format === 'amf') return exportAMF(root);
  if (format === 'stl') return exportSTL(root);
  throw new Error(`Unsupported export format: ${xmlEscape(format)}`);
}

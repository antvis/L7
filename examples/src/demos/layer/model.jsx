import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

function box(width, depth, bottom, top) {
  const x = width / 2;
  const z = depth / 2;
  const p = [
    [-x, bottom, -z], [x, bottom, -z], [x, top, -z], [-x, top, -z],
    [-x, bottom, z], [x, bottom, z], [x, top, z], [-x, top, z],
  ];
  const faces = [
    [0, 1, 2, 0, 2, 3], [5, 4, 7, 5, 7, 6],
    [4, 0, 3, 4, 3, 7], [1, 5, 6, 1, 6, 2],
    [3, 2, 6, 3, 6, 7],
  ];
  return faces.flatMap((face) => face.flatMap((index) => p[index]));
}

function pyramid(width, depth, bottom, top) {
  const x = width / 2;
  const z = depth / 2;
  const p = [[-x, bottom, -z], [x, bottom, -z], [x, bottom, z], [-x, bottom, z]];
  const tip = [0, top, 0];
  return [[0, 1], [1, 2], [2, 3], [3, 0]].flatMap(([a, b]) => [
    ...p[a], ...p[b], ...tip,
  ]);
}

function makeLandmarkModel() {
  const parts = [
    { positions: box(6, 6, 0, 2), color: [0.12, 0.35, 0.65, 1] },
    { positions: box(4.4, 4.4, 2, 8), color: [0.2, 0.65, 0.95, 1] },
    { positions: box(3.2, 3.2, 8, 12), color: [0.55, 0.85, 1, 1] },
    { positions: pyramid(3.2, 3.2, 12, 17), color: [1, 0.45, 0.16, 1] },
  ];
  const arrays = parts.map((part) => new Float32Array(part.positions));
  const byteLength = arrays.reduce((sum, values) => sum + values.byteLength, 0);
  const bytes = new Uint8Array(byteLength);
  const bufferViews = [];
  const accessors = [];
  const primitives = [];
  let byteOffset = 0;
  arrays.forEach((values, index) => {
    bytes.set(new Uint8Array(values.buffer), byteOffset);
    bufferViews.push({ buffer: 0, byteOffset, byteLength: values.byteLength });
    accessors.push({ bufferView: index, componentType: 5126, count: values.length / 3, type: 'VEC3' });
    primitives.push({ attributes: { POSITION: index }, material: index });
    byteOffset += values.byteLength;
  });
  let binary = '';
  bytes.forEach((value) => { binary += String.fromCharCode(value); });
  const gltf = {
    asset: { version: '2.0' },
    buffers: [{ byteLength, uri: `data:application/octet-stream;base64,${btoa(binary)}` }],
    bufferViews,
    accessors,
    materials: parts.map((part) => ({
      pbrMetallicRoughness: { baseColorFactor: part.color, metallicFactor: 0.3, roughnessFactor: 0.55 },
    })),
    meshes: [{ primitives }],
    nodes: [{ mesh: 0 }],
    scenes: [{ nodes: [0] }],
    scene: 0,
  };
  return `data:model/gltf+json,${encodeURIComponent(JSON.stringify(gltf))}`;
}

export function ModelDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({
        center: [121.49, 31.24],
        zoom: 13.2,
        pitch: 68,
        rotation: -24,
        viewMode: '3D',
        mapStyle: 'amap://styles/darkblue',
      }),
    });
    const model = makeLandmarkModel();
    const config = { scale: 55, heading: 0 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'landmark-model',
      type: 'model',
      data: model,
      coordinates: [121.49, 31.24],
      scale: config.scale,
      rotation: [0, config.heading, 24],
    }));
    panel.gui.add(config, 'scale', 20, 90, 1).name('缩放');
    panel.gui.add(config, 'heading', 0, 360, 1).name('朝向 (°)');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

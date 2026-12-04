import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const width = 80;
const height = 60;
const elevations = [];
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const nx = x / width;
    const ny = y / height;
    const peakA = 3600 * Math.exp(-((nx - 0.28) ** 2 * 45 + (ny - 0.38) ** 2 * 55));
    const peakB = 2800 * Math.exp(-((nx - 0.55) ** 2 * 70 + (ny - 0.58) ** 2 * 60));
    const peakC = 2200 * Math.exp(-((nx - 0.76) ** 2 * 90 + (ny - 0.3) ** 2 * 75));
    const ridge = 1500 * Math.exp(-((ny - 0.58 + Math.sin(nx * 9) * 0.08) ** 2) * 55);
    const detail = 140 * (Math.sin(nx * 38) * Math.cos(ny * 31) + 1);
    const envelope = Math.sin(Math.PI * nx) * Math.sin(Math.PI * ny);
    elevations.push((peakA + peakB + peakC + ridge + detail) * envelope);
  }
}

function makeTerrainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 512, 384);
  gradient.addColorStop(0, '#163b2b');
  gradient.addColorStop(0.45, '#7d8f3b');
  gradient.addColorStop(0.72, '#b8894b');
  gradient.addColorStop(1, '#e3ddd0');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 384);
  context.globalAlpha = 0.28;
  for (let index = 0; index < 70; index++) {
    context.strokeStyle = index % 3 === 0 ? '#d7efc1' : '#493722';
    context.lineWidth = 1 + index % 2;
    context.beginPath();
    for (let x = 0; x <= 512; x += 8) {
      const y = 30 + index * 5 + Math.sin(x / 35 + index * 0.7) * (8 + index % 5);
      if (x === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }
  return canvas.toDataURL();
}

export function TerrainDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({
        center: [101.5, 30.5],
        zoom: 9.4,
        pitch: 65,
        rotation: -28,
        viewMode: '3D',
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg', 'road'],
      }),
    });
    const image = makeTerrainTexture();
    const config = { textured: true, elevationScale: 24 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'demo-terrain',
      type: 'terrain',
      data: { bounds: [100.5, 29.7, 102.5, 31.3], width, height, elevations },
      elevationScale: config.elevationScale,
      image: config.textured ? image : undefined,
      color: config.textured ? '#ffffffee' : '#6c9f5dee',
    }));
    panel.gui.add(config, 'textured', { 影像贴地: true, 单色地形: false }).name('地表样式');
    panel.gui.add(config, 'elevationScale', 0, 36, 1).name('高程倍率');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-100" />;
}

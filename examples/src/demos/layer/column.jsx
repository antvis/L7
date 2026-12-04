import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const cities = [
  [121.47, 31.23, 90_000, 16_000, '#ff4d4f'],
  [120.16, 30.25, 72_000, 14_000, '#fa8c16'],
  [118.8, 32.06, 64_000, 14_000, '#fadb14'],
  [120.58, 31.3, 58_000, 13_000, '#52c41a'],
  [121.55, 29.87, 50_000, 12_000, '#13c2c2'],
  [120.3, 31.57, 43_000, 11_000, '#1677ff'],
  [117.23, 31.82, 36_000, 11_000, '#722ed1'],
  [120.89, 31.98, 30_000, 10_000, '#eb2f96'],
];

export function ColumnDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({
        center: [119.8, 31.2],
        zoom: 8.5,
        pitch: 58,
        rotation: -20,
        viewMode: '3D',
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg', 'road'],
      }),
    });
    const config = { height: 1, width: 1 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'demo-columns',
      type: 'column',
      data: {
        type: 'FeatureCollection',
        features: cities.map(([lng, lat, height, radius, color]) => ({
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { height, radius, color },
        })),
      },
      getElevation: ({ properties }) => properties.height * config.height,
      getRadius: ({ properties }) => properties.radius * config.width,
      getFillColor: { field: 'color' },
    }));
    panel.gui.add(config, 'height', 0, 2, 0.1).name('柱高倍率');
    panel.gui.add(config, 'width', 0.2, 2, 0.1).name('柱宽倍率');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

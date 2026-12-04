import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const features = [];
for (let lat = 18; lat <= 46; lat += 1) {
  for (let lng = 78; lng <= 134; lng += 1) {
    const u = 5 + Math.sin((lat - 18) * 0.2) * 1.5;
    const v = Math.sin((lng - 78) * 0.12) * 1.2;
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [lng, lat] },
      properties: { u, v, speed: Math.hypot(u, v) },
    });
  }
}

export function WindDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({ center: [106, 32], zoom: 3.5 }),
    });

    const config = { speed: 12_000, trail: 14, count: 1400 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'wind-field',
      type: 'wind',
      data: { type: 'FeatureCollection', features },
      getSize: {
        field: 'speed',
        scale: { type: 'linear', domain: [0, 10], range: [1, 2.2], clamp: true },
      },
      getColor: '#1677ffdd',
      speedFactor: config.speed,
      trailLengthPixels: config.trail,
      particleCount: config.count,
    }));
    panel.gui.add(config, 'speed', 1000, 25_000, 1000).name('模拟时间倍率');
    panel.gui.add(config, 'trail', 2, 40, 1).name('尾迹长度 (px)');
    panel.gui.add(config, 'count', 200, 2400, 100).name('粒子数量');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';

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
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({ center: [106, 32], zoom: 3.5 }),
    });

    void map.addLayer({
      id: 'wind-field',
      type: 'wind',
      data: { type: 'FeatureCollection', features },
      getSize: {
        field: 'speed',
        scale: { type: 'linear', domain: [0, 10], range: [1, 2.2], clamp: true },
      },
      getColor: '#1677ffdd',
      speedFactor: 12_000,
      trailLengthPixels: 14,
      particleCount: 1400,
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

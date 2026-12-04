import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap, isVisualTest } from '../../basemaps.js';
import { markVisualReady } from '../../utils/index.ts';

const routes = [
  [[121.34, 31.2], [121.39, 31.22], [121.43, 31.24], [121.47, 31.24], [121.51, 31.23], [121.57, 31.21], [121.64, 31.19]],
  [[121.41, 31.13], [121.43, 31.17], [121.45, 31.2], [121.48, 31.23], [121.5, 31.27], [121.52, 31.31], [121.54, 31.35]],
  [[121.32, 31.3], [121.37, 31.29], [121.41, 31.27], [121.45, 31.25], [121.49, 31.22], [121.53, 31.18], [121.58, 31.15]],
  [[121.38, 31.36], [121.41, 31.32], [121.44, 31.29], [121.47, 31.26], [121.5, 31.23], [121.55, 31.22], [121.6, 31.24]],
  [[121.29, 31.16], [121.35, 31.18], [121.4, 31.21], [121.45, 31.24], [121.5, 31.25], [121.56, 31.28], [121.63, 31.31]],
  [[121.3, 31.38], [121.36, 31.34], [121.41, 31.3], [121.46, 31.26], [121.5, 31.22], [121.55, 31.17], [121.61, 31.12]],
  [[121.35, 31.1], [121.39, 31.15], [121.43, 31.19], [121.47, 31.23], [121.52, 31.26], [121.58, 31.28], [121.66, 31.27]],
  [[121.28, 31.25], [121.34, 31.25], [121.4, 31.24], [121.46, 31.23], [121.52, 31.21], [121.59, 31.18], [121.66, 31.15]],
];

const colors = ['#00e5ff', '#ff4fd8', '#ffe45e', '#6cff7d', '#7a7cff', '#ff7a45', '#35f2c1', '#ff5b69'];

export function TripsDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({
        center: [121.47, 31.24],
        zoom: 12.2,
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg', 'road'],
      }),
    });
    void map.addLayer({
      id: 'demo-trips',
      type: 'trips',
      data: {
        type: 'FeatureCollection',
        features: routes.map((coordinates, index) => ({
          geometry: { type: 'LineString', coordinates },
          properties: {
            timestamps: coordinates.map((_, pointIndex) => pointIndex * 10),
            color: colors[index],
          },
        })),
      },
      getColor: { field: 'color' },
      getWidth: 7,
      trailLength: 38,
      speed: 6,
      currentTime: isVisualTest ? 30 : undefined,
    })
      .then(() => markVisualReady(containerRef.current))
      .catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

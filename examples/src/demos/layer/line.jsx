import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';

const cities = [
  { name: '京津冀', center: [116.4, 39.9] },
  { name: '长三角', center: [121.47, 31.23] },
  { name: '珠三角', center: [113.26, 23.13] },
  { name: '成渝', center: [104.06, 30.67] },
];

const routes = [
  ['京津冀', '长三角', 3],
  ['长三角', '珠三角', 2],
  ['珠三角', '成渝', 1],
  ['成渝', '京津冀', 1],
];

const centerOf = (name) => cities.find((city) => city.name === name).center;

export function LineDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({ center: [112, 32], zoom: 3.5 }),
    });

    void map
      .addLayer({
        id: 'city-routes',
        type: 'line',
        data: {
          type: 'FeatureCollection',
          features: routes.map(([from, to, rank]) => ({
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: [centerOf(from), centerOf(to)] },
            properties: { from, to, rank },
          })),
        },
        getWidth: {
          field: 'rank',
          scale: { type: 'linear', domain: [1, 3], range: [2, 6], clamp: true },
          fallback: 2,
        },
        getColor: '#333',
        pickable: true,
        onHover: (info) =>
          console.log(info ? `${info.properties?.from} → ${info.properties?.to}` : '未命中线'),
      })
      .then(() => {
        requestAnimationFrame(() =>
          containerRef.current?.setAttribute('data-visual-ready', 'true'),
        );
      })
      .catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

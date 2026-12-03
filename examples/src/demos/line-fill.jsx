import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { tdtBasemap } from '../basemaps.js';

// 四大城市群多边形，pop 属性驱动颜色（accessor）
const cities = [
  { name: '京津冀', center: [116.4, 39.9], pop: 500 },
  { name: '长三角', center: [121.47, 31.23], pop: 420 },
  { name: '珠三角', center: [113.26, 23.13], pop: 300 },
  { name: '成渝', center: [104.06, 30.67], pop: 250 },
];

const square = (cx, cy, r) => [
  [cx - r, cy - r * 1.2],
  [cx + r, cy - r],
  [cx + r, cy + r * 1.2],
  [cx - r, cy + r],
  [cx - r, cy - r * 1.2],
];

// 城市间连线，rank 属性驱动线宽（accessor）
const routes = [
  ['京津冀', '长三角', 3],
  ['长三角', '珠三角', 2],
  ['珠三角', '成渝', 1],
  ['成渝', '京津冀', 1],
];
const centerOf = (name) => cities.find((c) => c.name === name).center;

export default function LineFillDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: tdtBasemap({ center: [112, 32], zoom: 3.5 }),
    });

    void map.addLayer({
      id: 'city-regions',
      type: 'polygon',
      data: {
        type: 'FeatureCollection',
        features: cities.map((c) => ({
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [square(c.center[0], c.center[1], 1.2)] },
          properties: { name: c.name, pop: c.pop },
        })),
      },
      getFillColor: {
        field: 'pop',
        scale: { type: 'threshold', domain: [350], range: ['#5b8ff9', '#e8684a'] },
        fallback: '#5b8ff9',
      },
      opacity: 0.6,
      pickable: true,
      onHover: (info) => console.log(info ? `${info.properties?.name} pop=${info.properties?.pop}` : '未命中面'),
    }).catch(console.error);

    void map.addLayer({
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
      onHover: (info) => console.log(info ? `${info.properties?.from} → ${info.properties?.to}` : '未命中线'),
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

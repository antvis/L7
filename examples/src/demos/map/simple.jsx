import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';

const rooms = [
  { name: '展厅', x: 324, y: 536, width: 350, height: 240, color: '#d7e7fa' },
  { name: '会议室', x: 686, y: 536, width: 264, height: 240, color: '#dbece5' },
  { name: '办公区', x: 962, y: 536, width: 314, height: 240, color: '#e3e8f8' },
  { name: '大厅', x: 324, y: 224, width: 350, height: 240, color: '#f4e6cf' },
  { name: '休息区', x: 686, y: 224, width: 264, height: 240, color: '#dbece5' },
  { name: '服务台', x: 962, y: 224, width: 314, height: 240, color: '#d7e7fa' },
];

const simpleLayers = [{
  id: 'floor-plan',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: {
        type: 'Polygon',
        coordinates: [[[300, 200], [1300, 200], [1300, 800], [300, 800], [300, 200]]],
      },
    }],
  },
  getFillColor: '#eef2f6',
}, {
  id: 'rooms',
  type: 'polygon',
  data: {
    type: 'FeatureCollection',
    features: rooms.map(({ x, y, width, height, color }) => ({
      type: 'Feature',
      properties: { color },
      geometry: {
        type: 'Polygon',
        coordinates: [[[x, y], [x + width, y], [x + width, y + height], [x, y + height], [x, y]]],
      },
    })),
  },
  getFillColor: { field: 'color' },
}, {
  id: 'room-labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: rooms.map(({ name, x, y, width, height }) => ({
      type: 'Feature',
      properties: { name },
      geometry: { type: 'Point', coordinates: [x + width / 2, y + height / 2] },
    })),
  },
  getText: { field: 'name' },
  getSize: 16,
  getColor: '#253d56',
}];

export function SimpleMapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({ container: containerRef.current, map: { type: 'simple' } });
    void map.ready.then(async () => {
      map.fitBounds([[300, 200], [1300, 800]], { padding: 40 });
      for (const layer of simpleLayers) await map.addLayer(layer);
    }).catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

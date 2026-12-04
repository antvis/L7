import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';

const cities = [
  ['北京', 116.4, 39.9, 96],
  ['上海', 121.47, 31.23, 100],
  ['广州', 113.26, 23.13, 88],
  ['深圳', 114.06, 22.55, 92],
  ['成都', 104.06, 30.67, 78],
  ['重庆', 106.55, 29.56, 74],
  ['杭州', 120.15, 30.28, 70],
  ['武汉', 114.3, 30.59, 68],
  ['西安', 108.94, 34.34, 62],
  ['南京', 118.8, 32.06, 58],
  ['长沙', 112.94, 28.23, 52],
  ['昆明', 102.83, 24.88, 42],
];

const data = {
  type: 'FeatureCollection',
  features: cities.map(([name, lng, lat, value]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [lng, lat] },
    properties: { name, value },
  })),
};

export function PointDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({
        center: [105, 35],
        zoom: 4,
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg', 'road'],
      }),
    });

    void map.addLayer({
      id: 'city-glow',
      type: 'point',
      data,
      getRadius: {
        field: 'value',
        scale: { type: 'sqrt', domain: [40, 100], range: [16, 34], clamp: true },
      },
      getFillColor: '#38bdf8',
      opacity: 0.18,
    }).then(() => map.addLayer({
      id: 'city-points',
      type: 'point',
      data,
      getRadius: {
        field: 'value',
        scale: { type: 'sqrt', domain: [40, 100], range: [5, 13], clamp: true },
      },
      getFillColor: {
        field: 'value',
        scale: {
          type: 'sqrt',
          domain: [40, 100],
          range: ['#22d3ee', '#818cf8', '#f472b6'],
          clamp: true,
        },
      },
      opacity: 0.95,
      pickable: true,
      onHover: (info) =>
        console.log(info ? `${info.properties.name}: ${info.properties.value}` : '未命中'),
    })).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

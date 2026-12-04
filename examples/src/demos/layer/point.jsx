import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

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
    const container = containerRef.current;
    const map = new Map({
      container,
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
    }).catch(console.error);

    const config = { sizeByValue: true, colorByValue: true };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'city-points',
      type: 'point',
      data,
      getRadius: config.sizeByValue ? {
        field: 'value',
        scale: { type: 'sqrt', domain: [40, 100], range: [5, 13], clamp: true },
      } : 8,
      getFillColor: config.colorByValue ? {
        field: 'value',
        scale: {
          type: 'sqrt',
          domain: [40, 100],
          range: ['#22d3ee', '#818cf8', '#f472b6'],
          clamp: true,
        },
      } : '#22d3ee',
      opacity: 0.95,
      pickable: true,
      onHover: (info) =>
        console.log(info ? `${info.properties.name}: ${info.properties.value}` : '未命中'),
    }));
    panel.gui.add(config, 'sizeByValue').name('点大小按数值');
    panel.gui.add(config, 'colorByValue').name('点颜色按数值');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

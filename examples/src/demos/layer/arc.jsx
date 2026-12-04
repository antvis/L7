import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const BEIJING = [116.4, 39.9];
const destinations = [
  { name: '伦敦', coordinates: [-0.13, 51.51], traffic: 95, color: '#f5222d' },
  { name: '巴黎', coordinates: [2.35, 48.86], traffic: 75, color: '#fa8c16' },
  { name: '莫斯科', coordinates: [37.62, 55.75], traffic: 70, color: '#fadb14' },
  { name: '迪拜', coordinates: [55.27, 25.2], traffic: 85, color: '#52c41a' },
  { name: '开普敦', coordinates: [18.42, -33.92], traffic: 45, color: '#13c2c2' },
  { name: '新加坡', coordinates: [103.82, 1.35], traffic: 90, color: '#1677ff' },
  { name: '悉尼', coordinates: [151.21, -33.87], traffic: 60, color: '#722ed1' },
  { name: '东京', coordinates: [139.69, 35.68], traffic: 80, color: '#eb2f96' },
];

const routeData = {
  type: 'FeatureCollection',
  features: destinations.map((destination) => ({
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: [BEIJING, destination.coordinates] },
    properties: destination,
  })),
};

const cityData = {
  type: 'FeatureCollection',
  features: [
    { name: '北京', coordinates: BEIJING, color: '#ffffff' },
    ...destinations,
  ].map((city) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: city.coordinates },
    properties: city,
  })),
};

export function ArcDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({ center: [75, 20], zoom: 1.7 }),
    });

    const config = { route: 'arc' };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'global-routes',
      type: config.route,
      data: routeData,
      getWidth: {
        field: 'traffic',
        scale: { type: 'sqrt', domain: [40, 100], range: [1.5, 5], clamp: true },
      },
      getColor: { field: 'color' },
      pickable: true,
      onHover: (info) => {
        if (info) console.log(`北京 → ${info.properties?.name}`);
      },
    }));
    panel.gui.add(config, 'route', { 大圆航线: 'arc', 直线连接: 'line' }).name('航线形状');

    void map.addLayer({
      id: 'route-cities',
      type: 'point',
      data: cityData,
      getRadius: 4,
      getFillColor: { field: 'color' },
    }).catch(console.error);

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

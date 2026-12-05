import { useEffect, useRef } from 'react';
import { FullscreenControl, getLegendItems, Map, Marker, Popup, ScaleControl, ZoomControl } from '@antv/l7';
import { maplibreBasemap } from '../../basemaps.js';
import landUrl from '../map/ne-110m-land.geojson?url';

const center = [119.7, 31.4];
const cities = [
  { name: '上海', position: [121.47, 31.23], type: '核心站', value: 96 },
  { name: '杭州', position: [120.15, 30.28], type: '核心站', value: 76 },
  { name: '宁波', position: [121.55, 29.87], type: '区域站', value: 62 },
  { name: '南京', position: [118.8, 32.06], type: '区域站', value: 56 },
  { name: '合肥', position: [117.23, 31.82], type: '巡测站', value: 32 },
];
const data = {
  type: 'FeatureCollection',
  features: cities.map(({ position, ...properties }) => ({
    type: 'Feature', geometry: { type: 'Point', coordinates: position }, properties,
  })),
};
const color = { field: 'type', scale: { type: 'ordinal', range: ['#2158bd', '#007f76', '#b54c25'] } };
const radius = { field: 'value', scale: { type: 'linear', domain: [32, 96], range: [5, 9, 13] } };
const style = {
  version: 8,
  sources: { land: { type: 'geojson', data: landUrl } },
  layers: [
    { id: 'water', type: 'background', paint: { 'background-color': '#dcecf5' } },
    { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#f5f2e8' } },
    { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#b2c3c8', 'line-width': 1 } },
  ],
};
function ComponentDemo({ feature }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const zoom = Math.min(6, 6 + Math.log2(Math.max(1, container.clientWidth) / 560));
    const createBasemap = maplibreBasemap({ style, center, zoom, attributionControl: false });
    let basemap;
    const map = new Map({
      container,
      map: (container) => (basemap = createBasemap(container)),
    });
    const popup = new Popup(feature === 'marker' ? { offset: [0, -18] } : {});
    const show = (position, { name, type, value }) => {
      const heading = document.createElement('strong');
      heading.className = 'block mb-1 text-sm';
      heading.textContent = name;
      const detail = document.createElement('div');
      detail.append(heading, `${type} · 监测值 ${value}`);
      popup.setCoordinates(position).setContent(detail).addTo(map);
    };

    if (feature === 'marker') {
      for (const city of cities) {
        const label = document.createElement('button');
        label.type = 'button';
        label.className = 'rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-md hover:bg-blue-50';
        label.textContent = city.name;
        label.addEventListener('click', () => show(city.position, city));
        new Marker({ coordinates: city.position, anchor: 'center', element: label }).addTo(map);
      }
    } else {
      void map.addLayer({
        id: 'stations', type: 'point', data, getFillColor: color, getRadius: radius,
        onClick: feature === 'popup' ? ({ coordinates, properties }) => {
          if (coordinates && properties) show(coordinates, properties);
        } : undefined,
      }).catch(console.error);
      if (feature === 'popup') show(cities[0].position, cities[0]);
    }

    if (feature === 'controls') {
      const zoomControl = new ZoomControl();
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'l7-ui-button';
      reset.title = '重置视角';
      reset.setAttribute('aria-label', reset.title);
      reset.disabled = true;
      const icon = document.createElement('span');
      icon.className = 'demo-reset-view-icon';
      icon.setAttribute('aria-hidden', 'true');
      reset.append(icon);
      reset.addEventListener('click', () => map.setCamera({ longitude: center[0], latitude: center[1], zoom, bearing: 0, pitch: 0 }));
      map.addControl({
        onAdd() {
          const group = zoomControl.onAdd(map);
          group.setAttribute('aria-label', '地图视角');
          group.append(reset);
          return group;
        },
        onUpdate() {
          zoomControl.onUpdate(map);
          reset.disabled = false;
        },
        onRemove: () => zoomControl.onRemove(),
      });
      map.addControl(new FullscreenControl());
      map.addControl(new ScaleControl(), 'bottom-left');
    }

    if (feature === 'legend') {
      map.addControl({
        onAdd() {
          const panel = document.createElement('section');
          panel.setAttribute('aria-label', '站点图例');
          panel.className = 'w-56 rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-xs text-slate-700 shadow-sm';
          const categoriesTitle = document.createElement('strong');
          categoriesTitle.textContent = '站点类型';
          const categories = document.createElement('ul');
          categories.className = 'mt-2 flex flex-wrap gap-x-3 gap-y-1';
          for (const { label, value } of getLegendItems(color, data)) {
            const item = document.createElement('li');
            item.className = 'flex items-center gap-1.5';
            const swatch = document.createElement('span');
            swatch.className = 'size-2.5 rounded-[2px]';
            swatch.style.backgroundColor = value;
            item.append(swatch, label);
            categories.append(item);
          }
          const sizeTitle = document.createElement('strong');
          sizeTitle.className = 'mt-3 block border-t border-slate-200 pt-2.5';
          sizeTitle.textContent = '监测值';
          const sizes = document.createElement('ul');
          sizes.className = 'mt-2 grid grid-cols-3 tabular-nums';
          for (const { label, value } of getLegendItems(radius)) {
            const item = document.createElement('li');
            item.className = 'grid justify-items-center gap-1';
            const sample = document.createElement('span');
            sample.className = 'flex h-[26px] items-end';
            const circle = document.createElement('span');
            circle.className = 'rounded-full border border-slate-500 bg-slate-100';
            circle.style.width = circle.style.height = `${value * 2}px`;
            sample.append(circle);
            item.append(sample, label);
            sizes.append(item);
          }
          panel.append(categoriesTitle, categories, sizeTitle, sizes);
          return panel;
        },
      }, 'bottom-right');
    }

    if (feature === 'export') {
      map.addControl({
        onAdd() {
          const panel = document.createElement('div');
          panel.className = 'flex flex-wrap gap-2 rounded-lg bg-white p-2 text-xs shadow-md';
          const error = document.createElement('output');
          error.className = 'w-full text-red-700';
          error.hidden = true;
          const buttons = ['png', 'jpg'].map((format) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'rounded bg-blue-700 px-3 py-1.5 text-white hover:bg-blue-800 disabled:opacity-50';
            button.textContent = `下载 ${format === 'png' ? 'PNG' : 'JPEG'}`;
            button.addEventListener('click', async () => {
              error.hidden = true;
              for (const button of buttons) button.disabled = true;
              try {
                const type = format === 'png' ? 'image/png' : 'image/jpeg';
                const url = URL.createObjectURL(await map.exportImage({ type }));
                const link = document.createElement('a');
                link.href = url;
                link.download = `l7-stations.${format}`;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              } catch (cause) {
                error.textContent = cause.message;
                error.hidden = false;
              } finally {
                for (const button of buttons) button.disabled = false;
              }
            });
            return button;
          });
          panel.append(...buttons, error);
          return panel;
        },
      });
    }

    return () => {
      map.destroy();
      basemap?.remove();
    };
  }, [feature]);

  return <div ref={containerRef} className="h-full bg-[#dcecf5]" />;
}

export function MarkerDemo() { return <ComponentDemo feature="marker" />; }
export function PopupDemo() { return <ComponentDemo feature="popup" />; }
export function ControlsDemo() { return <ComponentDemo feature="controls" />; }
export function LegendDemo() { return <ComponentDemo feature="legend" />; }
export function ExportDemo() { return <ComponentDemo feature="export" />; }

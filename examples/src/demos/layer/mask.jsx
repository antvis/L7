import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

// 京津冀聚光区域（粗糙多边形）
const REGION = [
  [112.5, 42.5],
  [118.5, 44.5],
  [122, 41],
  [120, 36],
  [113, 36],
  [110, 39],
  [112.5, 42.5],
];

const CITIES = [
  [116.4, 39.9, '北京'],
  [117.2, 39.12, '天津'],
  [114.51, 38.04, '石家庄'],
];

export function MaskDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [116, 39], zoom: 6 }),
    });

    void map.addLayer({
      id: 'regional-points',
      type: 'point',
      data: {
        type: 'FeatureCollection',
        features: Array.from({ length: 180 }, (_, index) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [110 + (index * 37 % 120) / 10, 35 + (index * 53 % 100) / 10],
          },
        })),
      },
      getRadius: 4,
      getFillColor: '#52c41a',
    }).catch(console.error);

    const config = { mode: 'inside' };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'region-mask',
      type: 'mask',
      data: {
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', geometry: { type: 'Polygon', coordinates: [REGION] } },
        ],
      },
      ...(config.mode === 'spotlight'
        ? { color: '#00000080' }
        : { targetIds: ['regional-points'], clipMode: config.mode }),
    }));
    panel.gui.add(config, 'mode', { 保留区域内: 'inside', 保留区域外: 'outside', 聚光高亮: 'spotlight' })
      .name('遮罩模式');

    void map.addLayer({
      id: 'region-labels',
      type: 'text',
      data: {
        type: 'FeatureCollection',
        features: CITIES.map(([lng, lat, name]) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { name },
        })),
      },
      getText: { field: 'name', fallback: '' },
      getSize: 15,
      getColor: '#e8684a',
      fontWeight: '500',
    }).catch(console.error);

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

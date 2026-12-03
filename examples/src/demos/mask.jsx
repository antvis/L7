import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../basemaps.js';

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

export default function MaskDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [116, 39], zoom: 6 }),
    });

    // 遮罩放图层栈前部：压暗多边形外的底图，聚光区内明亮
    map.addLayer({
      type: 'mask',
      data: {
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', geometry: { type: 'Polygon', coordinates: [REGION] } },
        ],
      },
      color: '#00000080', // 50% 暗幕
    });

    map.addLayer({
      type: 'text',
      data: {
        type: 'FeatureCollection',
        features: CITIES.map(([lng, lat, name]) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { name },
        })),
      },
      text: (d) => d.properties.name,
      size: 15,
      color: '#e8684a',
      fontWeight: '500',
    });

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const CITIES = [
  [116.4, 39.9, '北京'],
  [121.47, 31.23, '上海'],
  [113.26, 23.13, '广州'],
  [104.06, 30.67, '成都'],
  [114.3, 30.6, '武汉'],
  [108.9, 34.3, '西安'],
  [123.43, 41.8, '沈阳'],
  [126.53, 45.8, '哈尔滨'],
  [87.6, 43.8, '乌鲁木齐'],
  [91.1, 29.65, '拉萨'],
  [102.83, 24.88, '昆明'],
  [110.35, 20.02, '海口'],
];

export function TextDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    const config = { size: 14, bold: true, outline: false };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'city-labels',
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
      getSize: config.size,
      getColor: '#24c77e',
      fontWeight: config.bold ? '800' : 'normal',
      outlineColor: config.outline ? '#1f2937' : undefined,
      pickable: true,
      onHover: (info) => console.log(info ? `标注 ${info.properties.name}` : '未命中'),
    }));
    panel.gui.add(config, 'size', 10, 32, 1).name('字号 (px)');
    panel.gui.add(config, 'bold').name('粗体');
    panel.gui.add(config, 'outline').name('描边');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

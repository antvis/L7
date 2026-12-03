import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../basemaps.js';
import { clusterPoints } from '../data.js';

export default function HeatmapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [116, 34], zoom: 6 }),
    });

    map.addLayer({
      type: 'heat',
      data: clusterPoints(
        [
          [116.4, 39.9],   // 京津冀
          [121.47, 31.23], // 长三角
          [113.26, 23.13], // 珠三角
          [104.06, 30.67], // 成渝
          [108.9, 34.3],   // 关中
        ],
        400,
        1.5,
      ),
      radius: 25,
      intensity: 0.01,
      weight: (d) => d.properties.weight,
    });

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

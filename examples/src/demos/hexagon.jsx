import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../basemaps.js';
import { hotspotPoints, CHINA_CITIES } from '../data.js';

// ColorBrewer YlOrRd 连续色带（低 → 高）
const RAMP = ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'];

export default function HexagonDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    map.addLayer({
      type: 'hexagon',
      data: hotspotPoints(CHINA_CITIES),
      radius: 100000, // 100km 半径蜂窝
      color: (d) => {
        const t = Math.min(1, Math.sqrt((d.properties.count ?? 0) / 150));
        return RAMP[Math.round(t * (RAMP.length - 1))];
      },
      opacity: 0.85,
      onHover: (info) => console.log(info ? `蜂窝 count=${info.properties.count}` : '未命中'),
    });

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

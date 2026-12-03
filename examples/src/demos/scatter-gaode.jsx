import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../basemaps.js';
import { randomPoints } from '../data.js';

export default function ScatterGaodeDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [116, 32], zoom: 4 }),
    });

    map.addLayer({
      type: 'scatter',
      data: randomPoints(500, [100, 22], [32, 20]),
      size: 10,
      color: '#d93421',
      onHover: (info) => console.log(info ? `要素 ${info.featureIndex}` : '未命中'),
    });

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

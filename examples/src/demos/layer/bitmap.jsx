import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { markVisualReady } from '../../utils/index.ts';

// 生成一张"雷达"风格的示例图（离线可用，无外网依赖）
function makeRadarImage() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const blob = (x, y, r, color) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  blob(90, 90, 70, 'rgba(255,0,0,0.9)');
  blob(150, 110, 80, 'rgba(255,200,0,0.8)');
  blob(120, 160, 90, 'rgba(0,200,80,0.7)');
  blob(190, 170, 60, 'rgba(0,120,255,0.6)');
  return c.toDataURL();
}

export function BitmapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [112, 36], zoom: 4 }),
    });

    void map.addLayer({
      id: 'radar-bitmap',
      type: 'bitmap',
      image: makeRadarImage(),
      bounds: [100, 30, 125, 42],
      opacity: 0.65,
    })
      .then(() => markVisualReady(containerRef.current))
      .catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

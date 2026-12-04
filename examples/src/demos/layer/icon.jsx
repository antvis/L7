import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { CHINA_CITIES } from '../../data.js';
import { markVisualReady } from '../../utils/index.ts';

// 生成一个圆形定位钉图标（离线可用，无外网依赖）
function makePinIcon() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  // 尾巴
  ctx.fillStyle = '#e8684a';
  ctx.beginPath();
  ctx.moveTo(32, 60);
  ctx.lineTo(22, 30);
  ctx.lineTo(42, 30);
  ctx.closePath();
  ctx.fill();
  // 圆头
  ctx.beginPath();
  ctx.arc(32, 24, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  // 内孔
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(32, 24, 8, 0, Math.PI * 2);
  ctx.fill();
  return c.toDataURL();
}

export function IconDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    void map.addLayer({
      id: 'city-icons',
      type: 'icon',
      iconUrl: makePinIcon(),
      getSize: 18,
      data: {
        type: 'FeatureCollection',
        features: CHINA_CITIES.map(([lng, lat]) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [lng, lat] },
        })),
      },
      pickable: true,
      onHover: (info) => console.log(info ? `图标 ${info.featureIndex}` : '未命中'),
    })
      .then(() => markVisualReady(containerRef.current))
      .catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

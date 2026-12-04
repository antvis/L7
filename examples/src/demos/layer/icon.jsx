import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { CHINA_CITIES } from '../../data.js';
import { createLayerPanel } from '../../utils';

// 生成一个圆形定位钉图标（离线可用，无外网依赖）
function makeIconAtlas() {
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 64;
  const ctx = c.getContext('2d');
  ['#e8684a', '#5b8ff9', '#5ad8a6'].forEach((color, index) => {
    const offset = index * 64;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(offset + 32, 62);
    ctx.lineTo(offset + 18, 29);
    ctx.lineTo(offset + 46, 29);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(offset + 32, 23, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(offset + 32, 23, 7 + index * 2, 0, Math.PI * 2);
    ctx.fill();
  });
  return c.toDataURL();
}

export function IconDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    const iconAtlas = makeIconAtlas();
    const config = { icon: 'category', size: 24 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'city-icons',
      type: 'icon',
      iconAtlas,
      iconMapping: {
        capital: { x: 0, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
        coast: { x: 64, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
        inland: { x: 128, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
      },
      getIcon: config.icon === 'category' ? { field: 'kind', fallback: 'inland' } : config.icon,
      getSize: config.size,
      data: {
        type: 'FeatureCollection',
        features: CHINA_CITIES.map(([lng, lat], index) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { kind: index < 4 ? 'capital' : lng > 115 ? 'coast' : 'inland' },
        })),
      },
      pickable: true,
      onHover: (info) => console.log(info ? `图标 ${info.featureIndex}` : '未命中'),
    }));
    panel.gui.add(config, 'icon', { 按类别: 'category', 红色: 'capital', 蓝色: 'coast', 绿色: 'inland' })
      .name('图标样式');
    panel.gui.add(config, 'size', 12, 48, 1).name('图标大小 (px)');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

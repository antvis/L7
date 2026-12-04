import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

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
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [112, 36], zoom: 4 }),
    });

    const image = makeRadarImage();
    const config = { corners: false, opacity: 0.65 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'radar-bitmap',
      type: 'bitmap',
      image,
      bounds: config.corners
        ? { topLeft: [99, 40], topRight: [120, 44], bottomRight: [126, 33], bottomLeft: [105, 28] }
        : [100, 30, 125, 42],
      opacity: config.opacity,
    }));
    panel.gui.add(config, 'corners', { 经纬度矩形: false, 自定义四角: true }).name('影像定位');
    panel.gui.add(config, 'opacity', 0, 1, 0.05).name('图层透明度');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

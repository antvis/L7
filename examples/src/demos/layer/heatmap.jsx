import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { clusterPoints } from '../../data.js';
import { createLayerPanel } from '../../utils';

export function HeatmapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [116, 34], zoom: 6 }),
    });

    const data = clusterPoints(
      [
        [116.4, 39.9],   // 京津冀
        [121.47, 31.23], // 长三角
        [113.26, 23.13], // 珠三角
        [104.06, 30.67], // 成渝
        [108.9, 34.3],   // 关中
      ],
      400,
      1.5,
    );
    const config = { radius: 25, intensity: 0.01, weighted: true };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'city-density',
      type: 'heatmap',
      data,
      radiusPixels: config.radius,
      intensity: config.intensity,
      getWeight: config.weighted ? { field: 'weight', fallback: 1 } : 1,
    }));
    panel.gui.add(config, 'radius', 10, 75, 1).name('扩散半径 (px)');
    panel.gui.add(config, 'intensity', 0.001, 0.1, 0.001).name('热力强度');
    panel.gui.add(config, 'weighted').name('按要素权重');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

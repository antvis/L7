import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { hotspotPoints, CHINA_CITIES } from '../../data.js';
import { createLayerPanel } from '../../utils';

// ColorBrewer YlOrRd 连续色带（低 → 高）
const RAMP = ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'];

export function HexagonDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    const data = hotspotPoints(CHINA_CITIES);
    const config = { radius: 100, metric: 'count' };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'hotspot-hexagons',
      type: 'hexagon',
      data,
      radiusMeters: config.radius * 1000,
      getWeight: { field: 'weight' },
      getFillColor: {
        field: config.metric,
        scale: { type: 'sqrt', domain: [0, 150], range: RAMP, clamp: true },
        fallback: RAMP[0],
      },
      opacity: 0.85,
      pickable: true,
      onHover: (info) => console.log(info ? `蜂窝 ${config.metric}=${info.properties[config.metric]}` : '未命中'),
    }));
    panel.gui.add(config, 'radius', 25, 200, 5).name('蜂窝半径 (km)');
    panel.gui.add(config, 'metric', { 点数: 'count', 权重和: 'weightSum' }).name('着色指标');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

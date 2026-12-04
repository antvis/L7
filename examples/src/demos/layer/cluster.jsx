import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { hotspotPoints, CHINA_CITIES } from '../../data.js';
import { createLayerPanel } from '../../utils';

// ColorBrewer YlOrRd 连续色带（低 → 高）
const RAMP = ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'];

export function ClusterDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    const data = hotspotPoints(CHINA_CITIES);
    const config = { radius: 40, minPoints: 2 };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'city-clusters',
      type: 'cluster',
      data,
      clusterRadiusPixels: config.radius,
      minPoints: config.minPoints,
      getRadius: {
        field: 'pointCount',
        scale: { type: 'sqrt', domain: [1, 600], range: [4, 24], clamp: true },
        fallback: 4,
      },
      getFillColor: {
        field: 'pointCount',
        scale: { type: 'sqrt', domain: [1, 600], range: RAMP, clamp: true },
        fallback: RAMP[0],
      },
      opacity: 0.9,
      pickable: true,
      onHover: (info) =>
        console.log(info ? `簇 pointCount=${info.properties.pointCount}` : '未命中'),
    }));
    panel.gui.add(config, 'radius', 10, 120, 5).name('聚类半径 (px)');
    panel.gui.add(config, 'minPoints', 2, 30, 1).name('最小成簇点数');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

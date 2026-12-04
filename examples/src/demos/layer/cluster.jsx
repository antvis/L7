import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { hotspotPoints, CHINA_CITIES } from '../../data.js';
import { markVisualReady } from '../../utils/index.ts';

// ColorBrewer YlOrRd 连续色带（低 → 高）
const RAMP = ['#ffffb2', '#fecc5c', '#fd8d3c', '#f03b20', '#bd0026'];

export function ClusterDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    void map.addLayer({
      id: 'city-clusters',
      type: 'cluster',
      data: hotspotPoints(CHINA_CITIES),
      // supercluster 语义：半径 40px @512 世界网格，缩放时簇自动分裂/合并
      clusterRadiusPixels: 40,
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
    })
      .then(() => markVisualReady(containerRef.current))
      .catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

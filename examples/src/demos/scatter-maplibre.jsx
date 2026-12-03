import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { maplibreBasemap } from '../basemaps.js';
import { randomPoints } from '../data.js';

export default function ScatterMaplibreDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // L7 把容器递给底图实例化过程；SDK 加载、样式、密钥仪式全在用户侧
      map: maplibreBasemap({
        style: 'https://demotiles.maplibre.org/style.json',
        center: [-98, 39], // 北美大陆中心
        zoom: 3,
      }),
    });

    void map.addLayer({
      id: 'maplibre-points',
      type: 'point',
      data: randomPoints(500, [-125, 25], [59, 24]),
      getRadius: 5,
      getFillColor: '#d93421',
      pickable: true,
      onHover: (info) => console.log(info ? `要素 ${info.featureIndex} @ (${info.x}, ${info.y})` : '未命中'),
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

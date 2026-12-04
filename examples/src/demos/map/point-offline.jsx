import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { rasterBasemap } from '../../basemaps.js';
import { randomPoints } from '../../data.js';

export function PointOfflineDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: rasterBasemap(
        {
          tiles: ['/offline-tiles/{z}/{x}/{y}.png'],
          tileSize: 512,
          minzoom: 0,
          maxzoom: 0,
        },
        { center: [0, 20], zoom: 1 },
      ),
    });

    void map.addLayer({
      id: 'offline-points',
      type: 'point',
      data: randomPoints(500, [-170, -55], [340, 125]),
      getRadius: 5,
      getFillColor: '#ffda44',
      pickable: true,
      onHover: (info) => console.log(info ? `要素 ${info.featureIndex}` : '未命中'),
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

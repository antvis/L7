import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { mapboxBasemap } from '../../basemaps.js';
import { randomPoints } from '../../data.js';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export function PointMapboxDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!MAPBOX_TOKEN) return undefined;

    const map = new Map({
      container: containerRef.current,
      map: mapboxBasemap(MAPBOX_TOKEN, {
        style: 'mapbox://styles/mapbox/streets-v12',
        projection: 'mercator',
        center: [-98, 39],
        zoom: 3,
      }),
    });

    void map.addLayer({
      id: 'mapbox-points',
      type: 'point',
      data: randomPoints(500, [-125, 25], [59, 24]),
      getRadius: 5,
      getFillColor: '#d93421',
      pickable: true,
      onHover: (info) => console.log(info ? `要素 ${info.featureIndex}` : '未命中'),
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  if (!MAPBOX_TOKEN) {
    return (
      <div className="flex h-full items-center justify-center bg-neutral-100 text-sm text-neutral-700">
        请在 examples/.env.local 配置 VITE_MAPBOX_TOKEN
      </div>
    );
  }

  return <div ref={containerRef} className="h-full" />;
}

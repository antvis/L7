import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';

export function MvtDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: gaodeBasemap({
        center: [121.47, 31.23],
        zoom: 12,
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg'],
      }),
    });
    void map.addLayer({
      id: 'demo-mvt',
      type: 'mvt',
      data: 'https://tiles.openfreemap.org/planet/20261122_124456_pt/{z}/{x}/{y}.pbf',
      sourceLayer: ['transportation'],
      minZoom: 4,
      getLineColor: '#29f2ff',
      getLineWidth: 2.4,
      pickable: true,
    }).catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import landUrl from './ne-110m-land.geojson?url';

const globeCoordinates = [
  ...Array.from({ length: 13 }, (_, i) =>
    Array.from({ length: 37 }, (_, j) => [i * 30 - 180, j * 5 - 90])),
  ...Array.from({ length: 7 }, (_, i) =>
    Array.from({ length: 73 }, (_, j) => [j * 5 - 180, i * 25 - 75])),
];

const globeLayers = [{
  id: 'land',
  type: 'polygon',
  data: landUrl,
  getFillColor: '#82ad90',
}, {
  id: 'graticule',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'MultiLineString', coordinates: globeCoordinates },
    }],
  },
  getColor: '#a4bfd3',
  opacity: 0.35,
}];

export function GlobeMapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: { type: 'globe', center: [112, 28] },
    });
    void map.ready.then(async () => {
      for (const layer of globeLayers) await map.addLayer(layer);
    }).catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

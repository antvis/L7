import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { CHINA_CITIES, hotspotPoints } from '../../data.js';

const points = hotspotPoints(CHINA_CITIES);

export function NoneMapDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({ container: containerRef.current, map: { type: 'none' } });
    void map.ready.then(() => {
      map.fitBounds([[85, 18], [128, 48]], { padding: 40 });
      return map.addLayer({
        id: 'city-points',
        type: 'point',
        data: points,
        getRadius: 4,
        getFillColor: '#1565a5',
        opacity: 0.55,
      });
    }).catch(console.error);
    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { tdtBasemap } from '../../basemaps.js';
import { randomPoints } from '../../data.js';

function TdtPointDemo({ type }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      map: tdtBasemap({ center: [116.39, 39.9], zoom: 3 }, type),
    });

    void map.addLayer({
      id: `tdt-${type}-points`,
      type: 'point',
      data: randomPoints(500, [100, 22], [32, 20]),
      getRadius: 5,
      getFillColor: '#d93421',
      pickable: true,
      onHover: (info) => console.log(info ? `要素 ${info.featureIndex}` : '未命中'),
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

export function PointTdtDemo() {
  return <TdtPointDemo type="vector" />;
}

export function PointTdtImageDemo() {
  return <TdtPointDemo type="image" />;
}

export function PointTdtTerrainDemo() {
  return <TdtPointDemo type="terrain" />;
}

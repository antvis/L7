import { useMap } from '../use-map.js';
import { maplibreBasemap } from '../basemaps.js';
import { randomPoints } from '../data.js';

export default function ScatterMaplibreDemo() {
  const containerRef = useMap(
    () => maplibreBasemap({
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-98, 39], // 北美大陆中心
      zoom: 3,
    }),
    [
      {
        type: 'scatter',
        data: randomPoints(500, [-125, 25], [59, 24]),
        size: 10,
        color: '#d93421',
        onHover: (info) => console.log(info ? `要素 ${info.featureIndex} @ (${info.x}, ${info.y})` : '未命中'),
      },
    ],
  );
  return <div ref={containerRef} className="h-full" />;
}

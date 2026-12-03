import { useMap } from '../use-map.js';
import { tdtBasemap } from '../basemaps.js';
import { randomPoints } from '../data.js';

export default function ScatterTdtDemo() {
  const containerRef = useMap(
    () => tdtBasemap({ center: [116.39, 39.9], zoom: 3 }),
    [
      {
        type: 'scatter',
        data: randomPoints(500, [100, 22], [32, 20]),
        size: 10,
        color: '#d93421',
        onHover: (info) => console.log(info ? `要素 ${info.featureIndex}` : '未命中'),
      },
    ],
  );
  return <div ref={containerRef} className="h-full" />;
}

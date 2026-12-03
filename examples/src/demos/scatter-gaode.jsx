import { useMap } from '../use-map.js';
import { gaodeBasemap } from '../basemaps.js';
import { randomPoints } from '../data.js';

export default function ScatterGaodeDemo() {
  const containerRef = useMap(
    // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
    () => gaodeBasemap({ center: [116, 32], zoom: 4 }),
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

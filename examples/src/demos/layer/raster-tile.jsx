import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';

// 天地图地形晕渲 XYZ 瓦片（2.x 仓库公开示例所用的公共 key，浏览器端权限）
// img_w 卫星影像对公共 key 限流（429），ter_w 地形晕渲可用且视觉辨识度高
const TDT_KEY = 'b72aa81ac2b3cae941d1eb213499e15e';
const TILE_URLS = [0, 1, 2, 3, 4, 5, 6, 7].map(
  (s) => `https://t${s}.tianditu.gov.cn/DataServer?T=ter_w&x={x}&y={y}&l={z}&tk=${TDT_KEY}`,
);

const CITIES = [
  [116.4, 39.9, '北京'],
  [121.47, 31.23, '上海'],
  [113.26, 23.13, '广州'],
  [104.06, 30.67, '成都'],
  [91.1, 29.65, '拉萨'],
  [87.6, 43.8, '乌鲁木齐'],
];

export function RasterTileDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = new Map({
      container: containerRef.current,
      // 高德底图为 GCJ02 坐标系，数据需同坐标系（WGS84 转换待坐标系决策）
      map: gaodeBasemap({ center: [104, 35], zoom: 4 }),
    });

    // 卫星影像瓦片叠在矢量底图之上（多模板轮询 = 子域负载均衡）
    void map.addLayer({
      id: 'satellite-tiles',
      type: 'raster-tile',
      data: TILE_URLS,
    }).catch(console.error);

    void map.addLayer({
      id: 'raster-tile-labels',
      type: 'text',
      data: {
        type: 'FeatureCollection',
        features: CITIES.map(([lng, lat, name]) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [lng, lat] },
          properties: { name },
        })),
      },
      getText: { field: 'name', fallback: '' },
      getSize: 12,
      // getColor: '#ffffff',
      // outlineColor: '#1f2937',
    }).catch(console.error);

    return () => map.destroy();
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

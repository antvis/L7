import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  // L7 把容器递给底图实例化过程；SDK 加载、样式、密钥仪式全在用户侧
  map: (container) =>
    new MapLibreMap({
      container,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-98, 39], // 北美大陆中心
      zoom: 3,
    }),
});

const points = Array.from({ length: 500 }, () => ({
  type: 'Feature',
  geometry: {
    type: 'Point',
    coordinates: [-125 + Math.random() * 59, 25 + Math.random() * 24],
  },
}));

map.addLayer({
  type: 'scatter',
  data: { type: 'FeatureCollection', features: points },
  size: 10,
  color: '#d93421',
  onHover: (info) =>
    console.log(
      info ? `要素 ${info.featureIndex} @ (${info.x}, ${info.y})` : '未命中',
    ),
});

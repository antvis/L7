import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Map } from '@antv/l7';

// 底图由用户实例化（L7 不加载任何底图 SDK），实例传入 L7
const basemap = new MapLibreMap({
  container: 'map',
  style: 'https://demotiles.maplibre.org/style.json',
  center: [121.47, 31.23],
  zoom: 3,
});

const map = new Map({ map: basemap });

const points = Array.from({ length: 500 }, () => ({
  type: 'Feature',
  geometry: {
    type: 'Point',
    coordinates: [75 + Math.random() * 70, 18 + Math.random() * 30],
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

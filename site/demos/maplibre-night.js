import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Browser demo token from L7 2.x: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

const style = tdtStyle(token, 'vector');
style.layers = style.layers.map((layer) => ({
  ...layer,
  paint: {
    'raster-brightness-min': 0.14,
    'raster-brightness-max': layer.source === 'tdt-vec' ? 0.38 : 0.85,
    'raster-saturation': -0.35,
  },
}));

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [117, 34],
      zoom: 3.1,
      style,
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: '/example-data/cities.geojson',
  getRadius: 3.4,
  getFillColor: '#ffd185',
});

import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// The L7 2.x browser demo registration: https://github.com/antvis/L7/blob/master/site/examples/tile/basemap/demo/wmts.ts
const token = 'b72aa81ac2b3cae941d1eb213499e15e';

// Adapted from deck.gl TextLayer: https://deck.gl/docs/api-reference/layers/text-layer

const data = await fetch('/example-data/cities.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [113, 30],
      zoom: 2.65,
      renderWorldCopies: false,
      style: tdtStyle(token, 'image'),
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.population > 3_800_000),
  },
  getText: { field: 'name' },
  getSize: { field: 'population', scale: { type: 'sqrt', range: [12, 22] } },
  getColor: '#cceea5',
  outlineColor: '#1d322a',
  fontWeight: 'bold',
});

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const data = await fetch('/example-data/airports.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-1, 49],
      zoom: 4.6,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'text',
  type: 'text',
  data: {
    ...data,
    features: data.features.filter(
      ({ properties }) => properties.code && properties.kind === 'Major airport',
    ),
  },
  getText: { field: 'code' },
  getSize: 14,
  getColor: '#243d53',
  outlineColor: '#eff5ec',
});

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-151, 62],
      zoom: 3.75,
      renderWorldCopies: false,
      maxBounds: [[-175, 47], [-125, 73]],
      minZoom: 3,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

// Saved L7 layer specification with earthquake color and size mappings.
const spec = await fetch('https://mdn.alipayobjects.com/afts/file/aqYRRq3veGUAAAAAECAAAAgAetugAQFr').then((response) => response.json());
// USGS snapshot of M2.5+ earthquakes with location, depth, and magnitude.
const earthquakes = 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr';

await map.addLayer({ ...spec, data: earthquakes });

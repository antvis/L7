import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// OpenFreeMap styles: https://openfreemap.org/quick_start/
const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-93, 43],
      zoom: 3.6,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/cities.geojson',
  radius: 3.4,
  fill: '#254b61',
});

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const data = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/earthquakes.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-150.5, 62],
      zoom: 4.8,
      pitch: 56,
      bearing: -22,
      renderWorldCopies: false,
      maxBounds: [[-175, 47], [-125, 73]],
      minZoom: 4.6,
      maxPitch: 56,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addLayer({
  id: 'column',
  type: 'column',
  data: {
    ...data,
    features: data.features.filter(({ properties }) => properties.magnitude >= 2.5),
  },
  elevation: ({ properties }) => Math.max(0, properties.depth) * 1400,
  radius: 1800,
  fill: { field: 'magnitude', scale: { type: 'linear', range: ['#5e87d7', '#ef8a80'] } },
});

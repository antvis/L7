import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-98, 39],
      zoom: 2.85,
      renderWorldCopies: false,
      maxBounds: [[-166, 7], [-41, 73]],
      minZoom: 1.8,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/lakes.geojson',
  fill: '#256fa5',
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    'zoom-in',
    'zoom-out',
    {
      id: 'fit-lakes',
      label: 'Fit the Great Lakes',
      icon: 'Great Lakes',
      onClick: ({ map }) =>
        map.fitBounds(
          [
            [-93, 41],
            [-75, 50],
          ],
          { padding: 36 },
        ),
    },
  ],
});

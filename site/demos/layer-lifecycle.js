import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [1, 46],
      zoom: 3.9,
      renderWorldCopies: false,
      maxBounds: [[-28, 27], [42, 72]],
      minZoom: 2,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

const airports = {
  id: 'airports',
  type: 'point',
  // OurAirports point data with airport names, codes, and categories.
  data: 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr',
  radius: 5,
  fill: '#faca8f',
};
await map.addLayer(airports);

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: [
    {
      id: 'toggle-airports',
      label: 'Add or remove airports',
      icon: 'Airports',
      async onClick({ map }) {
        if (map.getLayer('airports')) map.removeLayer('airports');
        else await map.addLayer(airports);
      },
    },
  ],
});

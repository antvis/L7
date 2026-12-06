import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from MapLibre GL JS Popup on hover: https://maplibre.org/maplibre-gl-js/docs/examples/display-a-popup-on-hover/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [14, 48],
      zoom: 3.05,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addComponent({
  id: 'hover',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  opacity: 0.76,
  data: '/example-data/countries.geojson',
  getFillColor: { field: 'population', scale: { type: 'sqrt', range: ['#3a6177', '#98d2ad'] } },
  onHover: (hit) => {
    if (!hit) {
      void map.updateComponent('hover', { visible: false });
      return;
    }

    const coordinates = map.unproject([hit.x / devicePixelRatio, hit.y / devicePixelRatio]);
    if (!coordinates) return;
    const { name, population } = hit.properties;
    void map.updateComponent('hover', {
      coordinates,
      content: `${name} · ${population.toLocaleString()}`,
      visible: true,
    });
  },
});

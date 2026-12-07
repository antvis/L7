import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Natural Earth v5.1.2 populated places at 1:50m.
const cities = [
  ['Mumbai', [72.875839, 19.068408]],
  ['Hyderabad', [78.478008, 17.401929]],
  ['Bengaluru', [77.558064, 12.971941]],
  ['Chennai', [80.278053, 13.091934]],
  ['Kochi', [76.22197, 10.016953]],
];

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      bounds: [[72.3, 7.8], [81.3, 19.8]],
      fitBoundsOptions: { padding: 32 },
      attributionControl: { compact: false },
      maxBounds: [[62, 2], [87, 22]],
      minZoom: 3.5,
      maxPitch: 0,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/fiord',
    }),
});

await map.addComponent({
  id: 'city-name', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: cities.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  getRadius: 5,
  getFillColor: '#ffd185',
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('city-name', {
      coordinates: cities[featureIndex][1], content: properties.name, visible: true,
    });
  },
});

import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [120.2, 30.3], zoom: 6 },
});

await map.addLayer({
  id: 'places',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [120.2, 30.3] },
    }],
  },
  getFillColor: '#47d7f4',
});

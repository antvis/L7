import { Map } from '@antv/l7';

// Public browser key from the L7 2.x examples. Use your own key when deploying.
const key = 'AIzaSyDBDCfl4pvuDtaazdCog3LmhA7CQLhmcRE';
const googleMaps = await new Promise((resolve, reject) => {
  const script = document.createElement('script');
  window.initGoogleMap = () => resolve(window.google.maps);
  window.gm_authFailure = () => reject(new Error('Google Maps rejected the API key.'));
  script.onerror = () => reject(new Error('Could not load Google Maps JavaScript API.'));
  script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=initGoogleMap`;
  document.head.append(script);
});

// Simplified paths meet at the south bridge access. Points mark the landmarks themselves.
const southBridge = [-122.47708, 37.80927];
const vistaPoint = [-122.47966, 37.83240];
const crissyField = [-122.46454, 37.80478];
const routes = [
  ['#ffaf6b', [
    vistaPoint, [-122.48015, 37.83157], [-122.47989, 37.83099], [-122.47955, 37.82931],
    [-122.47929, 37.82660], [-122.47763, 37.81307], [-122.47738, 37.80992], southBridge,
  ]],
  ['#87e2ec', [
    southBridge, [-122.47671, 37.80956], [-122.47643, 37.80973], [-122.47579, 37.80941],
    [-122.47463, 37.80915], [-122.47293, 37.80897], [-122.47139, 37.80875], [-122.47059, 37.80848],
    [-122.46969, 37.80756], [-122.46875, 37.80620], [-122.46810, 37.80563], [-122.46699, 37.80519],
    crissyField, [-122.46282, 37.80471], [-122.45999, 37.80495], [-122.45767, 37.80532],
    [-122.45467, 37.80573], [-122.45201, 37.80603],
  ]],
];
const viewpoints = [
  ['Battery Spencer', [-122.481662, 37.827778], [-122.4930, 37.8280]],
  ['Vista Point', vistaPoint, [-122.4708, 37.8330]],
  ['Fort Point', [-122.47714, 37.81066], [-122.4680, 37.8124]],
  ['Crissy Field', crissyField, [-122.4615, 37.8022]],
];
const map = new Map({
  container: 'map',
  map: (container) => new googleMaps.Map(container, {
    center: { lat: 37.817, lng: -122.474 },
    zoom: 13,
    mapTypeId: 'satellite',
    gestureHandling: 'greedy',
    disableDefaultUI: true,
  }),
});

const paths = {
  type: 'FeatureCollection',
  features: routes.map(([color, coordinates]) => ({
    type: 'Feature', properties: { color }, geometry: { type: 'LineString', coordinates },
  })),
};
await map.addLayer({ id: 'path-outline', type: 'line', data: paths, getWidth: 8, getColor: '#172e39' });
await map.addLayer({ id: 'paths', type: 'line', data: paths, getWidth: 4.5, getColor: { field: 'color' } });
await map.addLayer({
  id: 'viewpoints',
  type: 'point',
  data: {
    type: 'FeatureCollection',
    features: viewpoints.map(([name, coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  getRadius: 6,
  getFillColor: '#fff4d9',
  getStrokeColor: '#172e39',
  getStrokeWidth: 2.5,
});
await map.addLayer({
  id: 'labels',
  type: 'text',
  data: {
    type: 'FeatureCollection',
    features: viewpoints.map(([name, , coordinates]) => ({
      type: 'Feature', properties: { name }, geometry: { type: 'Point', coordinates },
    })),
  },
  getText: { field: 'name' },
  getSize: 15,
  fontWeight: 'bold',
  getColor: '#fff4d9',
  outlineColor: '#102832',
});
await map.addComponent({ id: 'zoom', type: 'control', offsetX: -12, offsetY: 12 });

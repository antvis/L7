import { Map } from '@antv/l7';

// Adapted from Leaflet CRS.Simple: https://leafletjs.com/examples/crs-simple/crs-simple.html

const map = new Map({
  container: 'map',
  map: { type: 'simple', center: [0, 0], zoom: 2.1 },
});

const radius = 24;
const halfStraight = (200 - 2 * Math.PI * radius) / 4;
const track = [-1, 1].flatMap((side) =>
  Array.from({ length: 33 }, (_, index) => {
    const angle = (index * Math.PI) / 32 - Math.PI / 2;
    return [side * (halfStraight + radius * Math.cos(angle)), side * radius * Math.sin(angle)];
  }),
);
track.push(track[0]);
const data = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: track },
    },
  ],
};

await map.addLayer({
  id: 'line',
  type: 'line',
  data,
  getWidth: 8,
  getColor: '#ffa276',
});

await map.addComponent({
  id: 'scale',
  type: 'scale',
  offsetX: 16,
  offsetY: -16,
});

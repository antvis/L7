import { Map } from '@antv/l7';

// 600 busiest routes from OpenFlights, drawn over the 2024 night-lights
// composite. Route colors and widths follow scheduled flight volume; the
// 24 hub airports come from the same OpenFlights snapshot.
const flights = await fetch('/example-data/global-flights.json').then((r) => r.json());

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [80, 20], zoom: 1.2 },
});

await map.addLayer({
  id: 'night-lights',
  type: 'bitmap',
  image: '/example-data/night-lights-2024.png',
  bounds: [-180, -90, 180, 90],
  opacity: 0.9,
});

await map.addLayer({
  id: 'flight-arcs',
  type: 'arc',
  data: flights.arcs,
  stroke: { field: 'stroke' },
  strokeWidth: { field: 'width' },
  arcHeightScale: 0.35,
});

await map.addLayer({
  id: 'hub-airports',
  type: 'point',
  data: flights.hubs,
  radius: 3.5,
  fill: '#ffd98a',
  strokeWidth: 1,
  stroke: '#000000d9',
});

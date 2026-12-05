import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-99, 42], zoom: 3.6, wrapLongitude: false },
});

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: '/world-land.geojson',
  getFillColor: '#426866',
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  data: '/example-data/lakes.geojson',
  getFillColor: '#5199b8',
});

const card = document.createElement('div');
const heading = document.createElement('strong');
heading.textContent = 'Lake Superior';
const details = document.createElement('div');
details.textContent = '82,100 km² · Laurentian Great Lakes';
details.style.cssText = 'margin-top:4px;color:#586774;font-size:12px';
card.append(heading, details);

await map.addComponent({
  id: 'note',
  type: 'popup',
  coordinates: [-87.5, 47.5],
  content: card,
  closeButton: false,
  offsetY: -14,
});

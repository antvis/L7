import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-99, 42],
      zoom: 3.6,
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
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#5199b8',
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

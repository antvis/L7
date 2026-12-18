import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Adapted from Leaflet Layer groups: https://leafletjs.com/examples/layers-control/

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [-88, 45],
      zoom: 4,
      renderWorldCopies: false,
      maxBounds: [[-114, 27], [-54, 65]],
      minZoom: 2.5,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/positron',
    }),
});

await map.addLayer({
  id: 'rivers',
  type: 'line',
  // Natural Earth river and lake centerlines with names and scale ranks.
  data: 'https://mdn.alipayobjects.com/afts/file/MdqkT4x4lgsAAAAAgFAAAAgAetugAQFr',
  stroke: '#237eac',
  strokeWidth: 2.4,
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
  // HydroLAKES polygons for the 3,000 largest lakes, with area in km².
  data: 'https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr',
  fill: '#58a5c7',
});

const buttons = ['rivers', 'lakes'].map((id) => {
  let visible = true;
  return {
    id,
    label: `Toggle ${id}`,
    icon: id,
    async onClick({ map }) {
      visible = !visible;
      await map.updateLayer(id, { visible });
    },
  };
});

await map.addComponent({
  id: 'tools',
  type: 'control',
  position: 'top-right',
  offsetX: -14,
  offsetY: 14,
  buttons: buttons,
});

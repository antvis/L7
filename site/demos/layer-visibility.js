import { Map } from '@antv/l7';

// Adapted from Leaflet Layer groups: https://leafletjs.com/examples/layers-control/

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [-88, 45],
      zoom: 5,
      viewMode: '2D',
      zooms: [3.5, 20],
      showOversea: true,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addLayer({
  id: 'rivers',
  type: 'line',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson',
  stroke: '#237eac',
  strokeWidth: 2.4,
});

await map.addLayer({
  id: 'lakes',
  type: 'polygon',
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

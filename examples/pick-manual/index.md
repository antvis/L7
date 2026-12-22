# Pick a lake manually

Explore 3,000 lakes worldwide. Double-click the water to look up a lake with map.pick.

Category: Layers
Run online: https://l7.antv.vision/examples/pick-manual/

```js
import { Map } from '@antv/l7';

const container = document.getElementById('map');
const basemap = new window.AMap.Map(container, {
  center: [-85, 45],
  zoom: 5.2,
  viewMode: '2D',
  doubleClickZoom: false,
  zooms: [3.5, 20],
  showOversea: true,
  mapStyle: 'amap://styles/whitesmoke',
});
const map = new Map({ container, map: basemap });

// HydroLAKES polygons for the 3,000 largest lakes, with area in km².
const { features } = await fetch('https://mdn.alipayobjects.com/afts/file/xIEoQJfoxOsAAAAAgNAAAAgAetugAQFr')
  .then((response) => response.json());

// Keep every original polygon. Index its bounds once, before selecting what to draw.
const lakes = features.map((feature) => {
  const { type, coordinates } = feature.geometry;
  const rings = type === 'Polygon' ? coordinates : coordinates.flat();
  let west = Infinity;
  let east = -Infinity;
  let south = Infinity;
  let north = -Infinity;
  for (const ring of rings) {
    for (const [longitude, latitude] of ring) {
      west = Math.min(west, longitude);
      east = Math.max(east, longitude);
      south = Math.min(south, latitude);
      north = Math.max(north, latitude);
    }
  }
  return { feature, west, east, south, north };
});

function lakesInView() {
  const { clientWidth: width, clientHeight: height } = container;
  const { longitude } = map.getCamera();
  // Pad the northern, southern and lateral edges so nearby lakes stay drawn while panning.
  const [west, north] = map.unproject([-width / 4, -height / 4]);
  const [east, south] = map.unproject([width * 1.25, height * 1.25]);
  return lakes.filter((lake) => {
    const middle = (lake.west + lake.east) / 2;
    const shift = 360 * Math.round((longitude - middle) / 360);
    return lake.east + shift >= west && lake.west + shift <= east &&
      lake.north >= south && lake.south <= north;
  }).map(({ feature }) => feature);
}

await map.addComponent({
  id: 'lake',
  type: 'popup',
  coordinates: [0, 0],
  content: '',
  visible: false,
  offsetY: -12,
});

await map.ready;
let displayed = lakesInView();
await map.addLayer({
  id: 'polygon',
  type: 'polygon',
  data: { type: 'FeatureCollection', features: displayed },
  fill: '#599ec4',
  pickable: true,
});

let updateTimer;
function refreshLakes() {
  clearTimeout(updateTimer);
  updateTimer = setTimeout(async () => {
    const visible = lakesInView();
    if (visible.length === displayed.length && visible.every((feature, index) => feature === displayed[index])) return;
    await map.setData('polygon', { type: 'FeatureCollection', features: visible });
    displayed = visible;
  }, 120);
}
basemap.on('mapmove', refreshLakes);
basemap.on('zoomchange', refreshLakes);
new ResizeObserver(refreshLakes).observe(container);
container.addEventListener('dblclick', ({ clientX, clientY }) => {
  const { left, top } = container.getBoundingClientRect();
  const point = [clientX - left, clientY - top];
  const hit = map.pick(point);
  if (!hit) return;

  const coordinates = map.unproject(point);
  if (coordinates)
    void map.updateComponent('lake', { coordinates, content: hit.properties.name, visible: true });
});
```

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

// Census regions by state FIPS code. This view covers the contiguous US and DC.
// https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf
const regions = [
  { name: 'West', color: '#5dc3af', ids: '04 06 08 16 30 32 35 41 49 53 56' },
  { name: 'Midwest', color: '#eac584', ids: '17 18 19 20 26 27 29 31 38 39 46 55' },
  { name: 'South', color: '#de8e78', ids: '01 05 10 11 12 13 21 22 24 28 37 40 45 47 48 51 54' },
  { name: 'Northeast', color: '#89a8dd', ids: '09 23 25 33 34 36 42 44 50' },
];
const byFips = Object.fromEntries(regions.flatMap((region) =>
  region.ids.split(' ').map((id) => [id, region]),
));
const states = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/us-states.geojson').then((response) => response.json());
const features = states.features.filter(({ id }) => byFips[id]).map((state) => ({
  ...state,
  properties: { ...state.properties, region: byFips[state.id].name, color: byFips[state.id].color },
}));

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) => new MapLibreMap({
    container,
    bounds: [[-125, 24], [-66, 50]],
    renderWorldCopies: false,
    attributionControl: { compact: false },
    maxBounds: [[-166, 7], [-41, 73]],
    minZoom: 1.8,
    maxPitch: 0,
    style: 'https://tiles.openfreemap.org/styles/positron',
  }),
});
await map.ready;
map.fitBounds([[-125, 24], [-66, 50]], { padding: 38 });

await map.addComponent({
  id: 'state-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});

await map.addLayer({
  id: 'states',
  type: 'polygon',
  data: { type: 'FeatureCollection', features },
  fill: { field: 'color' },
  opacity: 0.64,
  onClick: ({ x, y, properties }) => {
    const coordinates = map.unproject([x / devicePixelRatio, y / devicePixelRatio]);
    if (coordinates) void map.updateComponent('state-details', {
      coordinates, content: `${properties.name} · ${properties.region}`, visible: true,
    });
  },
});

await map.addLayer({
  id: 'state-boundaries',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: features.map(({ geometry }) => ({
      type: 'Feature',
      geometry: { type: 'MultiLineString', coordinates: geometry.coordinates.flat() },
    })),
  },
  stroke: '#567482',
  strokeWidth: 0.9,
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:36px;display:flex;flex-wrap:wrap;gap:6px 14px;padding:8px 10px;border-radius:6px;background:#102234;color:#fff;font:12px system-ui;pointer-events:none';
legend.innerHTML = regions.map(({ name, color }) =>
  `<span><span style="color:${color}" aria-hidden="true">■</span> ${name}</span>`,
).join('');
container.append(legend);

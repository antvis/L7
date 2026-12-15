import { Map, tableFromGeoJSON } from '@antv/l7';

// Grid-aggregated 3D heatmap: NYC taxi trip tracks binned into square cells,
// with both color and column height driven by the per-cell trip count.

const trips = await fetch('https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr').then((response) => response.json());
const points = trips.features.flatMap(({ geometry: { coordinates } }) =>
  coordinates.map(([longitude, latitude]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [longitude, latitude] },
  })),
);
const data = tableFromGeoJSON({ type: 'FeatureCollection', features: points });

const map = new Map({
  container: 'map',
  map: (container) => {
    const map = new window.AMap.Map(container, {
      center: [-73.985, 40.735],
      zoom: 13.4,
      viewMode: '3D',
      pitch: 54,
      rotation: -22,
      maxPitch: 54,
      zooms: [11, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    });
    map.setLimitBounds(new window.AMap.Bounds([-74.06, 40.54], [-73.73, 40.95]));
    return map;
  },
});

await map.addLayer({
  id: 'heatmap-grid-3d',
  type: 'column',
  data,
  elevation: { field: 'count', scale: { type: 'sqrt', range: [200, 2600] } },
  radius: 95,
  fill: {
    field: 'count',
    scale: { type: 'linear', range: ['#2b5f8e', '#3fae9c', '#e9d06a', '#f2836b'] },
  },
  opacity: 0.92,
});

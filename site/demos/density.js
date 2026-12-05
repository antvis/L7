import { Map } from '@antv/l7';

const centers = [
  [121.47, 31.23],
  [116.4, 39.9],
  [113.26, 23.13],
  [104.06, 30.67],
  [108.9, 34.3],
];

const features = centers.flatMap(([longitude, latitude], site) =>
  Array.from({ length: 150 }, (_, index) => {
    const angle = index * 2.4;
    const radius = Math.sqrt(index / 150) * (site === 0 ? 1.7 : 1.1);
    return {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [longitude + Math.cos(angle) * radius, latitude + Math.sin(angle) * radius],
      },
      properties: { weight: site === 0 ? 2 : 1 },
    };
  }),
);

const map = new Map({
  container: 'map',
  map: { type: 'none', wrapLongitude: false },
});
await map.ready;
map.fitBounds(
  [
    [96, 19],
    [129, 44],
  ],
  { padding: 20 },
);

await map.addLayer({
  id: 'land',
  type: 'polygon',
  data: 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_land.geojson',
  getFillColor: '#263940',
});

await map.addLayer({
  id: 'density',
  type: 'heatmap',
  data: { type: 'FeatureCollection', features },
  getWeight: { field: 'weight' },
  radiusPixels: 42,
  intensity: 0.045,
  colorRange: ['#34599500', '#3a7eae', '#57c79f', '#ffe285', '#f68358'],
});

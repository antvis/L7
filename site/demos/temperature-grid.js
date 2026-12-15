import { Map } from '@antv/l7';

// Real-time 2 m temperature on a global 2-degree grid from Open-Meteo
// (current conditions). Each cell is a filled polygon colored by its
// temperature, ramping from deep blue through green to dark red.

const data = await fetch('https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/temperature-grid.geojson').then((response) => response.json());

const map = new Map({
  container: 'map',
  map: { type: 'globe', center: [105, 25], zoom: 2.2 },
});

await map.addLayer({
  id: 'temperature-grid',
  type: 'polygon',
  data,
  fillColor: {
    field: 'temp',
    scale: {
      type: 'threshold',
      domain: [-10, 5, 15, 25, 32],
      range: ['#08306b', '#2171b5', '#41ab5d', '#fec44f', '#f03b20', '#67000d'],
    },
  },
  opacity: 0.85,
});

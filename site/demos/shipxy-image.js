import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [116.4, 37],
      zoom: 3.5,
      style: {
        version: 8,
        sources: {
          shipxy: {
            type: 'raster',
            tiles: ['https://gdtc.shipxy.com/tile.g?l=en&m=d&z={z}&x={x}&y={y}'],
            tileSize: 256,
            maxzoom: 19,
            attribution:
              '© <a href="https://www.shipxy.com/" target="_blank" rel="noopener">船讯网 shipxy</a>',
          },
        },
        layers: [{ id: 'shipxy', type: 'raster', source: 'shipxy' }],
      },
    }),
});

await map.addLayer({
  id: 'cities',
  type: 'point',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/cities.geojson',
  radius: 3,
  fill: '#87ebbb',
});

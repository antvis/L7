import { Map } from '@antv/l7';
import '@antv/l7/loaders/cog';
import { Map as MapLibreMap } from 'maplibre-gl';

// 2024 global NPP-VIIRS-like nighttime lights (Harvard Dataverse, CC0),
// converted from the hosted PNG into a georeferenced RGB GeoTIFF.
// Rendered with the COG layer: the red band stands in for luminance and is
// mapped through a warm glow ramp so cities light up against the dark basemap.

const map = new Map({
  container: 'map',
  map: (container) =>
    new MapLibreMap({
      container,
      center: [105, 30],
      zoom: 2.4,
      renderWorldCopies: false,
      maxBounds: [[60, -5], [150, 65]],
      minZoom: 1,
      maxPitch: 0,
      style: 'https://tiles.openfreemap.org/styles/dark',
    }),
});

await map.addLayer({
  id: 'night-lights',
  type: 'cog',
  data: 'https://pmtiles-data.oss-cn-beijing.aliyuncs.com/geo_data/l7-example-data/night-lights-2024.tif',
  analysis: {
    operation: 'band',
    bands: [0],
    domain: [0, 255],
    colorRamp: ['#020617', '#0b2545', '#e8a020', '#fff3c4'],
  },
  opacity: 0.92,
});

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: async (container) => {
    const basemap = new MapLibreMap({
      container,
      center: [6.86, 45.84],
      zoom: 9.55,
      pitch: 53,
      bearing: -36,
      attributionControl: { compact: false },
      maxBounds: [[-5, 36], [23, 54]],
      minZoom: 6,
      maxPitch: 53,
      renderWorldCopies: false,
      style: 'https://tiles.openfreemap.org/styles/liberty',
    });
    await basemap.once('style.load');
    basemap.addSource('elevation', {
      type: 'raster-dem',
      tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 15,
      encoding: 'terrarium',
      attribution: '<a href="https://registry.opendata.aws/terrain-tiles/">Mapzen Terrain Tiles</a>',
    });
    basemap.setTerrain({ source: 'elevation', exaggeration: 1 });
    const firstLabel = basemap.getStyle().layers.find(({ type }) => type === 'symbol');
    basemap.addLayer({
      id: 'hillshade',
      type: 'hillshade',
      source: 'elevation',
      paint: { 'hillshade-exaggeration': 0.35 },
    }, firstLabel?.id);
    return basemap;
  },
});

await map.addComponent({
  id: 'views',
  type: 'control',
  position: 'top-left',
  offsetX: 12,
  offsetY: 12,
  buttons: [
    { id: 'oblique', label: 'Oblique view', icon: '3D', onClick: () => map.setCamera({ pitch: 53, bearing: -36 }) },
    { id: 'top', label: 'Top-down view', icon: '2D', onClick: () => map.setCamera({ pitch: 0, bearing: 0 }) },
  ],
});

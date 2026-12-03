import 'maplibre-gl/dist/maplibre-gl.css';
import { Map } from 'maplibre-gl';
import { Scene, ScatterLayer, MapLibreCameraProvider, geojsonLoader } from '@antv/l7';

const map = new Map({
  container: 'map',
  style: 'https://demotiles.maplibre.org/style.json',
  center: [121.47, 31.23],
  zoom: 3,
});

map.on('load', async () => {
  const scene = await Scene.create({
    canvas: document.getElementById('l7-canvas'),
    basemap: new MapLibreCameraProvider(map),
  });

  const points = Array.from({ length: 500 }, () => ({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [75 + Math.random() * 70, 18 + Math.random() * 30],
    },
  }));
  const input = new TextEncoder().encode(
    JSON.stringify({ type: 'FeatureCollection', features: points }),
  );
  const data = await geojsonLoader(input);
  scene.addLayer(new ScatterLayer(data, { size: 10, color: [0.85, 0.3, 0.2, 1] }));

  // hover 拾取（CPU）
  document.getElementById('map').addEventListener('mousemove', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hit = scene.pick([e.clientX - rect.left, e.clientY - rect.top]);
    console.log(hit ? `要素 ${hit.featureIndex} @ ${hit.layer.constructor.name}` : '未命中');
  });
});

import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container, style: 'https://tiles.openfreemap.org/styles/dark',
    center: [120.148, 30.249], zoom: 13, maxPitch: 0,
  }),
});

await map.addComponent({
  id: 'style-example',
  type: 'draw',
  mode: 'polygon',
  offsetX: 14,
  offsetY: 14,
  iconColor: '#94a3b8',
  activeIconColor: '#22d3ee',
  helper: { draw: '单击开始绘制自定义风格图形' },
  styles: {
    normalColor: '#22d3ee',
    hoverColor: '#67e8f9',
    activeColor: '#fb7185',
    draftColor: '#fbbf24',
    normalFill: '#22d3ee33',
    activeFill: '#fb718544',
    draftFill: '#fbbf2433',
    lineWidth: 3,
    pointRadius: 7,
    vertexColor: '#fb7185',
    midpointColor: '#ffffff',
    measurementColor: '#f8fafc',
    measurementHaloColor: '#0f172a',
    measurementFontSize: 13,
  },
  area: { enabled: true },
});

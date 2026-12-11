import { Map } from '@antv/l7';
import { createVisualCase, type VisualCaseName } from './cases';
import { createVisualBasemap } from './visual-basemap';

const name = new URLSearchParams(window.location.search).get('case') as VisualCaseName;
const visualCase = createVisualCase(name);
const container = document.querySelector<HTMLElement>('#map')!;
const map = new Map({
  container,
  map: visualCase.map ?? ((element) => createVisualBasemap(element, visualCase.camera)),
});

await map.ready;
if (visualCase.map && typeof visualCase.map !== 'function') {
  container.setAttribute('data-basemap-ready', 'true');
}

for (const layer of visualCase.layers) await map.addLayer(layer);
await visualCase.afterAdd?.(map);

await new Promise<void>((resolveFrame) => {
  requestAnimationFrame(() => requestAnimationFrame(() => resolveFrame()));
});
container.setAttribute('data-visual-ready', 'true');

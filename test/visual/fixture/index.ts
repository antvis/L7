import { Map } from '../../../src';
import { createVisualCase, type VisualCaseName } from './cases';

const name = new URLSearchParams(window.location.search).get('case') as VisualCaseName;
const visualCase = createVisualCase(name);
const container = document.querySelector<HTMLElement>('#map')!;
const map = new Map({ container, map: visualCase.map });

await map.ready;
if (typeof visualCase.map !== 'function') {
  container.setAttribute('data-basemap-ready', 'true');
}

for (const layer of visualCase.layers) await map.addLayer(layer);
await visualCase.afterAdd?.(map);

await new Promise<void>((resolveFrame) => {
  requestAnimationFrame(() => requestAnimationFrame(() => resolveFrame()));
});
container.setAttribute('data-visual-ready', 'true');

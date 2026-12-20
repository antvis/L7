import { Map } from '@antv/l7';

// 演示用近似：朔望月内太阳直射经度随月相循环（新月时直射点在月球背面 180°）。
// 精确直射点可用天文库（如 astronomy-engine）按 UTC 时间计算。
function moonSubSolarPoint(date = new Date()) {
  const SYNODIC = 29.530588853 * 86400000;
  const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
  const phase = ((((date.getTime() - NEW_MOON) % SYNODIC) + SYNODIC) % SYNODIC) / SYNODIC;
  return [180 - phase * 360, 0];
}

const map = new Map({
  container: 'map',
  map: {
    type: 'globe', center: [0, 0], zoom: -0.2,
    atmosphere: { color: '#9aa0a6', thickness: 0.03, opacity: 0.4 },
    lighting: { sun: moonSubSolarPoint(), ambient: 0.06, softness: 0.12 },
  },
});

await map.addLayer({
  id: 'moon', type: 'bitmap',
  // NASA LRO LROC WAC global mosaic (public domain).
  image: 'https://svs.gsfc.nasa.gov/vis/a000000/a004700/a004720/lroc_color_poles_1k.jpg',
  bounds: [-180, -90, 180, 90],
});

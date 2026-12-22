# European airports

Compare selected airports by Natural Earth map scale rank. Select a marker for its name and code.

Category: Map scenes
Run online: https://l7.antv.vision/examples/point-major-airports/

```js
import { Map } from '@antv/l7';

// A selection of European airports. The snapshot groups Natural Earth scale ranks up to 4 as major.
const codes = new Set((
  'LHR CDG FRA MAD ATH AMS ZRH MUC VIE CPH DUB LIS BRU FCO OSL HEL ARN WAW VNO RIX TLL BUD PRG ' +
  'EDI NCL LPL BRS BOD TLS OPO BIO ALC VLC CTA NAP VCE GVA LYS BRE NRK KRK LJU SJJ SKP BOJ'
).split(' '));
// OurAirports point data with airport names, codes, and categories.
const airports = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const features = airports.features.filter(({ properties }) => codes.has(properties.code));

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [9.5, 48.5],
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds([[-12, 36], [31, 61]], { padding: 24 });

await map.addComponent({
  id: 'airport-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'airports',
  type: 'point',
  data: { type: 'FeatureCollection', features },
  radius: ({ properties }) => properties.kind === 'Major airport' ? 5.5 : 3,
  fill: ({ properties }) => properties.kind === 'Major airport' ? '#ffce83' : '#8bcbd4',
  strokeWidth: ({ properties }) => properties.kind === 'Major airport' ? 1.5 : 1,
  stroke: '#172842',
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('airport-details', {
      coordinates: features[featureIndex].geometry.coordinates,
      content: properties.code ? `${properties.name} · ${properties.code}` : properties.name,
      visible: true,
    });
  },
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:36px;display:flex;gap:14px;padding:8px 10px;border-radius:6px;background:#101e30;color:#fff;font:12px system-ui;pointer-events:none';
legend.innerHTML = '<span><span style="color:#ffce83" aria-hidden="true">●</span> Major airport</span><span><span style="color:#8bcbd4" aria-hidden="true">●</span> Regional airport</span>';
container.append(legend);
```

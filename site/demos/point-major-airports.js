import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';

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
  map: (container) => new MapLibreMap({
    container,
    bounds: [[-12, 36], [31, 61]],
    renderWorldCopies: false,
    attributionControl: { compact: false },
    maxBounds: [[-28, 27], [42, 72]],
    minZoom: 2,
    maxPitch: 0,
    style: 'https://tiles.openfreemap.org/styles/fiord',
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

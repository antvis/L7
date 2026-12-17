import { Map } from '@antv/l7';

const bounds = [[73, 18], [135, 54]];
const data = await fetch('https://mdn.alipayobjects.com/afts/file/xL-oTb-sazcAAAAAQ7AAAAgAetugAQFr/original').then((response) => response.json());
const isChinese = document.documentElement.lang === 'zh-CN';

const container = document.getElementById('map');
const map = new Map({
  container,
  map: (container) =>
    new window.AMap.Map(container, {
      center: [104, 36],
      viewMode: '2D',
      zooms: [3, 20],
      showOversea: true,
      mapStyle: 'amap://styles/dark',
    }),
});
await map.ready;
map.fitBounds(bounds, { padding: 24 });

await map.addComponent({
  id: 'airport-details', type: 'popup', coordinates: [0, 0], content: '', visible: false, offsetY: -10,
});
await map.addLayer({
  id: 'airports',
  type: 'point',
  data,
  radius: ({ properties }) => properties.kind === 'Major airport' ? 4.5 : 2.4,
  fill: ({ properties }) => properties.kind === 'Major airport' ? '#ffce83' : '#8bcbd4',
  strokeWidth: ({ properties }) => properties.kind === 'Major airport' ? 1 : 0.5,
  stroke: '#172842',
  onClick: ({ featureIndex, properties }) => {
    void map.updateComponent('airport-details', {
      coordinates: data.features[featureIndex].geometry.coordinates,
      content: properties.code ? `${properties.name} · ${properties.code}` : properties.name,
      visible: true,
    });
  },
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;z-index:3;left:12px;bottom:36px;display:flex;gap:14px;padding:8px 10px;border-radius:6px;background:#101e30;color:#fff;font:12px system-ui;pointer-events:none';
legend.innerHTML = `<span><span style="color:#ffce83" aria-hidden="true">●</span> ${isChinese ? '主要机场' : 'Major airport'}</span><span><span style="color:#8bcbd4" aria-hidden="true">●</span> ${isChinese ? '区域机场' : 'Regional airport'}</span>`;
container.append(legend);

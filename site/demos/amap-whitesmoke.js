import { Map } from '@antv/l7';

// Browser registrations from the L7 2.x site: https://github.com/antvis/L7/blob/master/site/src/demo/amap.ts
const hostname = new URL(document.baseURI).hostname;
const local = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
const { key, securityJsCode } = local
  ? { key: '6f025e700cbacbb0bb866712d20bb35c', securityJsCode: '290ddc4b0d33be7bc9b354bc6a4ca614' }
  : { key: 'f59bcf249433f8b05caaee19f349b3d7', securityJsCode: '2653011adeb04230b3a26cc9a780a800' };
window._AMapSecurityConfig = { securityJsCode };

const script = document.createElement('script');
script.src = `https://webapi.amap.com/maps?v=2.0&key=${key}`;
await new Promise((resolve, reject) => {
  script.onload = resolve;
  script.onerror = () => reject(new Error('Could not load AMap JS API.'));
  document.head.append(script);
});

const map = new Map({
  container: 'map',
  map: (container) =>
    new window.AMap.Map(container, {
      center: [113.9878, 22.5078],
      zoom: 12,
      mapStyle: 'amap://styles/whitesmoke',
    }),
});

await map.addComponent({
  id: 'navigation',
  type: 'control',
  offsetX: -12,
  offsetY: 12,
});

# Load a 3D model

Place the ant GLB at A Space in Hangzhou and use the buttons to switch between dance and idle animations.

Category: Map scenes
Run online: https://l7.antv.vision/examples/model-animated-ant/

```js
import { Map } from '@antv/l7';
import '@antv/l7/loaders/model';

// 独立运行时请先加载高德 JS API，生产环境请切换为自己的 Key 和对应的安全配置。
// Same geographic anchor and model placement as the layer demo in examples/.
const coordinates = [120.104735, 30.261121];
const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: coordinates,
    zoom: 13.2,
    pitch: 58,
    rotation: -24,
    viewMode: '3D',
    mapStyle: 'amap://styles/whitesmoke',
  }),
});

await map.addLayer({
  id: 'ant-model',
  type: 'model',
  // Animated ant GLB model with idle and dance clips.
  data: 'https://mdn.alipayobjects.com/afts/file/oOBWR6sttC0AAAAAaIAAAAgAetugAQFr',
  coordinates,
  animation: 'Bboy Hip Hop Move',
  scale: 65,
  rotation: [0, 180, 0],
});

const zh = document.documentElement.lang.startsWith('zh') || new URL(document.baseURI).pathname.startsWith('/zh/');
const dance = zh ? '跳舞' : 'Dance';
const idle = zh ? '待机' : 'Idle';
const buttonStyles = document.createElement('style');
buttonStyles.textContent = '#map .l7-control-button:is([data-action="dance"], [data-action="idle"]) { width: auto; min-width: 48px; padding-inline: 10px; font-size: 13px; }';
document.head.append(buttonStyles);
await map.addComponent({
  id: 'animation',
  type: 'control',
  position: 'top-right',
  offsetX: -12,
  offsetY: 12,
  buttons: [
    { id: 'dance', label: dance, icon: dance, onClick: () => map.updateLayer('ant-model', { animation: 'Bboy Hip Hop Move' }) },
    { id: 'idle', label: idle, icon: idle, onClick: () => map.updateLayer('ant-model', { animation: 'Idle' }) },
  ],
});
```

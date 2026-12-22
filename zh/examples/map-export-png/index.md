# 导出欧洲机场地图

拖动或缩放地图，点击 PNG 下载当前视图。图片包含高德底图和 L7 机场图层。

分类: 组件
在线运行: https://l7.antv.vision/zh/examples/map-export-png/

```js
import { Map } from '@antv/l7';

const basemap = new window.AMap.Map('map', {
  center: [5.5, 47.5],
  zoom: 5,
  viewMode: '2D',
  zooms: [3, 20],
  showOversea: true,
  mapStyle: 'amap://styles/whitesmoke',
  WebGLParams: { preserveDrawingBuffer: true },
});
const loaded = new Promise((resolve) => basemap.on('complete', resolve));
const map = new Map({ map: basemap });
// OurAirports point data with airport names, codes, and categories.
const airports = await fetch('https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr').then((response) => response.json());
const codes = new Set(['LHR', 'CDG', 'AMS', 'FRA', 'MAD', 'FCO', 'VIE', 'CPH', 'LIS', 'BCN']);
const data = { ...airports, features: airports.features.filter(({ properties }) => codes.has(properties.code)) };

await map.addLayer({ id: 'markers', type: 'point', data, radius: 14, fill: '#9cd7d1' });
await map.addLayer({
  id: 'airport-codes', type: 'text', data, text: { field: 'code' },
  fontSize: 11, fontWeight: 'bold', fill: '#1f3b48',
});
await loaded;
await map.addComponent({
  id: 'tools', type: 'control', position: 'top-right', offsetX: -14, offsetY: 14,
  buttons: [['zoom-in', 'zoom-out'], [{
    id: 'save-png', label: 'Download the current map as PNG', icon: 'PNG',
    async onClick() {
      const url = URL.createObjectURL(await map.exportImage());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'european-airports.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  }]],
});
```

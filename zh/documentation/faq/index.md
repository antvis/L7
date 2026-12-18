# 常见问题

遇到地图空白、位置偏移或数据加载失败时，可以从容器、数据和当前视角依次排查。

## 地图为什么没有显示

1. 确认 `container` 指向页面上已挂载的元素，并且元素有非零宽高。
2. 在浏览器控制台查看错误。用 `await map.ready` 定位初始化问题，用 `await map.addLayer(...)` 查看数据或图层构建错误。
3. 确认浏览器支持 WebGL 2。如果你使用外部底图，先换成[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `none` 视图和本地坐标，确定 L7 图层能正常渲染。

```javascript
console.log(map.getContainer().getBoundingClientRect());
await map.ready.catch(console.error);
```

## 图层添加成功，为什么看不到数据

检查 `center` 是否在数据附近。地理数据以 `[经度, 纬度]` 排列，必要时用 [`fitBounds`](https://l7.antv.vision/zh/documentation/map/index.md#fitbounds) 对准范围。再检查图层是否可见、透明度是否大于零、是否被后加入的图层盖住或被遮罩裁剪。用 GeoJSON 时，检查筛选后是否还有要素，以及几何类型是否符合图层要求，详见[数据指南](https://l7.antv.vision/zh/documentation/data/geojson/index.md)。

```javascript
console.log(map.getLayer('places')?.visible, map.getCenter(), map.getZoom());
```

## 远程文件或瓦片加载失败怎么办

在浏览器的 Network 面板打开失败请求，确认 URL、状态码、跨域响应头和返回内容。GeoJSON 地址应返回 JSON，瓦片模板应能替换成实际的 XYZ 地址。底图 SDK 的密钥和样式也需要单独检查。详见[数据格式](https://l7.antv.vision/zh/documentation/data/index.md)和[底图服务](https://l7.antv.vision/zh/documentation/basemaps/index.md)。

```javascript
const response = await fetch('/places.geojson');
console.log(response.status, response.headers.get('content-type'));
```

## 叠加在底图上的位置偏了怎么办

核对图层数据与底图的坐标基准。尤其是高德底图，先确认源数据是 WGS84 还是 GCJ-02。如果只在鼠标交互时发现偏差，检查是否把 CSS 像素直接传给了使用物理像素的 `map.pick`，见[拾取](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)。

## 在哪里反馈问题

准备一个可以复现的最小例子，附上 `@antv/l7` 版本、浏览器、图层类型和控制台报错。能够公开的数据尽量缩减到几个要素，再提交到 [GitHub Issues](https://github.com/antvis/L7/issues)。

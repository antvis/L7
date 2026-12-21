# 用 L7 3.0 绘制中国古代历代王朝江山地图

从战国到民国，先看 17 张代表性疆域快照，再按 230 个历史阶段细看政权分布的变化。

## 一张地图，十七个时间切片

地图默认从战国（公元前 403 年）开始。切到三国，会看到魏、蜀汉、吴并立；切到南宋，则能对照南宋、金、西夏和大理的分布。每个按钮对应一个代表年份，而不是整个朝代从始至终不变的版图。勾选「播放详细事件」后，时间轴会播放朝代内部的疆域变化，并显示对应的事件摘要；可用滑条直接查看本朝代的任一阶段。

## 1. 把数据整理成可切换的快照

原始 `data/atlas` 用要素 ID 描述每个快照，轮廓可能定义在别的文件里。导出时先解析引用，只取 `polities` 中的主要政权、并立政权和都护属地，再给每个要素加上 `snapshot`。保留下来的 `title` 用于标注和拾取，`role` 用于配色，`anchor` 决定标注摆在哪里。L7 收到的是标准 GeoJSON，不需要知道上游的快照格式。

## 2. 用内置视图和面图层画出疆域

历史疆域不需要叠在现代行政区划上。L7 3.0 的[内置地图视图](/documentation/basemaps/)通过 `type: 'none'` 提供 Web Mercator 投影、平移与缩放，无需接入底图 SDK 或申请 Key。预览用 `bitmap` 图层按经纬度范围定位地形晕渲，再叠加历史疆域。平移、缩放时两层使用同一相机。一个面图层就能根据 `role` 区别设色：

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [105, 36], zoom: 3.2 },
  tooltip: ({ layer, properties }) =>
    layer.id === 'territories' ? properties?.title : null,
});

const colors = { main: '#bb583d', rival: '#497b73', protectorate: '#bd8d42' };
await map.addLayer({
  id: 'territories',
  type: 'polygon',
  data: { type: 'FeatureCollection', features: [] },
  fill: ({ properties }) => colors[properties.role],
  stroke: '#fffaf5',
  strokeWidth: 1,
  pickable: true,
});
```

## 3. 用 `setData` 换朝代，不换视角

时间轴点选和播放用同一个快照切换函数。`setData` 替换疆域和标注图层的数据，`Map` 实例、地形和相机都保持不动。比如先在长江附近放大，再从三国切到西晋，镜头不会跳回全图。默认只载入代表快照，详细模式按朝代请求阶段数据。倍速只改变帧间等待时间；等这一帧更新完再排下一帧，避免更新积压。

```javascript
const atlas = await (await fetch('/atlas-data/territories.geojson')).json();

function showSnapshot(snapshot) {
  return map.setData('territories', {
    type: 'FeatureCollection',
    features: atlas.features.filter(({ properties }) => properties.snapshot === snapshot),
  });
}

await showSnapshot('s_zhanguo_a'); // 公元前 403 年
```

## 4. 让图层自己回答「这里是谁」

山川不必烘焙进一张图。主要河流用线图层，湖泊用面图层，山脉和河湖名称交给标注图层。对有时间范围的水系，按阶段筛选要素；例如切换到不同时期，地图不会同时画出黄河的几条历史下游河道。

大面积疆域直接在图上标名：把 `anchor` 转成点交给 `text` 图层，`text: { field: 'title' }` 读取名称，`collision: true` 在空间不足时隐藏重叠标签。看不清小块边界时，可以放大或指向疆域：L7 的[要素拾取](/documentation/advanced/picking/)会把命中的面及其属性交给 `tooltip`。不需要另算鼠标对应的经纬度，也不用自己检查它落在哪个多边形里。

## 数据来源与许可

疆域数据来自[江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map/tree/f51e3ff7863cef9a9e58cbd2e6f97390082f3f0a/data/atlas)，其政权轮廓源自 [historical-basemaps](https://github.com/aourednik/historical-basemaps)。疆域 GeoJSON、地形晕渲和本文封面单独按 [GPL-3.0](/atlas-data/LICENSE.txt) 提供；L7 及本示例代码仍采用 MIT。没有打包或展示受 CHGIS / Hartwell 条款限制的郡、州、府级边界。陆地轮廓来自 Natural Earth。[完整署名与数据提取说明](/atlas-data/NOTICE.md)。

历史边界是示意性复原，既不是测绘成果，也不表示现代国界。

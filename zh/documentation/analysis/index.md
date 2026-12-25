# 空间分析

用 L7 3.0 的空间分析 API 对 GeoJSON 做测量、缓冲、裁剪和统计。可以在浏览器或 Node.js 中独立运行，也可以用计算结果绘制图层。

可以用 `analyze` 按 `type` 选择算子，也可以按名称直接导入算子。两种调用方式及各算子的返回值见[空间分析算子 API](https://l7.antv.vision/zh/documentation/analysis/operators/index.md)。

用纽约轨道交通数据试试[站点缓冲区](https://l7.antv.vision/zh/examples/analysis-station-buffer/index.md)和[按行政区统计站点](https://l7.antv.vision/zh/examples/analysis-stations-within/index.md)。

## 绘制 500 米缓冲区

沿用[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)中的 `places` 和 `map`，以西湖点位为中心计算缓冲区，再用[面图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#polygon)展示。

```javascript
import { analyze } from '@antv/l7/analysis';

const { data } = await analyze({
  type: 'buffer',
  source: { data: places },
  distance: 500,
});

await map.addLayer({
  id: 'west-lake-buffer',
  type: 'polygon',
  data,
  fill: '#13a88c',
  opacity: 0.35,
});
```

## 输入与结果

- 每份数据用 `{ data }` 传入。`data` 接收 GeoJSON `FeatureCollection`、可访问的 URL 或 UTF-8 编码的 `Uint8Array`。使用 WGS84 `[经度, 纬度]`，测量不计高度。
- `analyze(spec)` 返回 `{ data, summary }`。`data` 是 `FeatureCollection`，`summary.count` 是输出要素数。结果为同一类几何时，可传给对应的点、线或面图层。
- 通过普通 `<script>` 标签使用时，加载 npm 包中的 `dist/l7-analysis.min.js`，调用 `L7Analysis.analyze` 或 `L7Analysis.buffer` 等算子，无需加载 `l7.min.js`。

拓扑运算和 DBSCAN 不处理跨反经线的环绕。目前不支持栅格分析、地形分析和路径规划。

## 算子列表

<div class="docs-table docs-operator-list" tabindex="0">
<table>
  <thead>
    <tr><th scope="col">分类</th><th scope="col">算子名</th><th scope="col">用途和说明</th></tr>
  </thead>
  <tbody>
    <tr><th scope="rowgroup" rowspan="4">测量与缓冲</th><td><a href="./operators/#distance"><code>distance</code></a></td><td>测量两点之间的距离。</td></tr>
    <tr><td><a href="./operators/#length"><code>length</code></a></td><td>测量线长或面周长。</td></tr>
    <tr><td><a href="./operators/#area"><code>area</code></a></td><td>测量面的面积。</td></tr>
    <tr><td><a href="./operators/#buffer"><code>buffer</code></a></td><td>按指定距离为要素生成缓冲区。</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="6">空间查询与连接</th><td><a href="./operators/#filter-within"><code>filter-within</code></a></td><td>筛选落在指定面内的点。</td></tr>
    <tr><td><a href="./operators/#intersects"><code>intersects</code></a></td><td>判断源要素是否与目标接触或重叠。</td></tr>
    <tr><td><a href="./operators/#contains"><code>contains</code></a></td><td>判断源要素是否包含目标。</td></tr>
    <tr><td><a href="./operators/#within"><code>within</code></a></td><td>判断源要素是否位于目标内部。</td></tr>
    <tr><td><a href="./operators/#spatial-join"><code>spatial-join</code></a></td><td>按空间关系给源要素附加目标属性。</td></tr>
    <tr><td><a href="./operators/#nearest"><code>nearest</code></a></td><td>查找最近的目标点及其距离。</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="5">裁剪与叠加</th><td><a href="./operators/#clip"><code>clip</code></a></td><td>按面遮罩裁剪点、线或面。</td></tr>
    <tr><td><a href="./operators/#intersection"><code>intersection</code></a></td><td>提取源面与目标面的重叠区域。</td></tr>
    <tr><td><a href="./operators/#difference"><code>difference</code></a></td><td>从源面中扣除目标区域。</td></tr>
    <tr><td><a href="./operators/#union"><code>union</code></a></td><td>将所有输入面合并为一个要素。</td></tr>
    <tr><td><a href="./operators/#dissolve"><code>dissolve</code></a></td><td>按属性分组合并面。</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="4">统计与聚类</th><td><a href="./operators/#summarize-within"><code>summarize-within</code></a></td><td>按多边形统计面内的点。</td></tr>
    <tr><td><a href="./operators/#summarize-nearby"><code>summarize-nearby</code></a></td><td>统计各中心点指定半径内的点。</td></tr>
    <tr><td><a href="./operators/#bin"><code>bin</code></a></td><td>按方格或六边形汇总点。</td></tr>
    <tr><td><a href="./operators/#cluster"><code>cluster</code></a></td><td>用 DBSCAN 对点聚类并标记噪声。</td></tr>
  </tbody>
  <tbody>
    <tr><th scope="rowgroup" rowspan="3">密度、插值与等值线</th><td><a href="./operators/#density"><code>density</code></a></td><td>估算目标点周围每平方千米的点数。</td></tr>
    <tr><td><a href="./operators/#interpolate"><code>interpolate</code></a></td><td>用反距离加权估算目标点的数值。</td></tr>
    <tr><td><a href="./operators/#contour"><code>contour</code></a></td><td>从规则点网格提取等值线。</td></tr>
  </tbody>
</table>
</div>

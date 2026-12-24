# 中国行政区划 GeoJSON

全国专题地图可以用省级行政区划作为地理参照。GeoJSON 格式正确，只说明数据能被读取，不代表边界来源有授权，也不代表绘制出的地图可以公开发布。

## 选择数据来源

[自然资源部标准地图服务系统](https://bzdt.ch.mnr.gov.cn/)提供标准地图，可用于核对疆域和地图内容表示。标准地图和行政区划 GeoJSON 不是同一种产品；标准地图的审图号也不自动适用于转换、改绘或叠加专题数据后的地图。

需要可交互的行政区划面时，从能够说明来源、版本、坐标基准和授权范围的渠道取得数据。免费下载不等于允许再分发。[全国行政区划示例](https://l7.antv.vision/zh/examples/scene-administrative-divisions/index.md)通过外部链接加载天地图 GeoJSON。L7 不审核应用发布的地图。只需地理参照时，也可按服务条款接入[天地图或高德底图](https://l7.antv.vision/zh/documentation/basemaps/index.md)，保留服务要求展示的署名和审图号。

## 公开展示前核对

- **地图内容表示。** 按自然资源部[《公开地图内容表示规范》](https://www.cgs.gov.cn/tzgg/tzgg/202302/t20230214_805031.html)核对最终画面。绘制中国全图时，应完整表示中国疆域，按适用条款核对国界、省级行政区域界线、台湾岛和南海诸岛等内容。简化、裁剪、遮罩或叠加图层后，仍需检查应表示的内容是否完整、可辨认；不要标注依法不得公开的内容。
- **地图审核与审图号。** 按[《地图管理条例》](https://xzfg.moj.gov.cn/front/law/detail?LawID=421)和[《地图审核管理规定》](https://xxgk.guannan.gov.cn/news/show-37160.html)，结合最终成图和发布方式判断是否需要送审；需要送审的，应在公开前办理。直接使用自然资源主管部门提供的具有审图号的公益性地图，与编辑后发布是不同情形。按规定标注审图号，不把源图或底图的审图号直接用于另制的专题地图。
- **数据和底图授权。** 分别核对公开展示、修改、缓存和再分发是否在授权范围内，并保留所需的署名。把文件放进公开仓库或网站静态资源目录前，确认授权允许这样分发。

## 叠加行政区划和柱体

在 [`none` 视图](https://l7.antv.vision/zh/documentation/basemaps/index.md)中，行政区划面用 `polygon`，业务点位用 `column`。边界使用包含 `Polygon` 或 `MultiPolygon` 的 `FeatureCollection`，柱体使用点集合，`height` 为柱顶高程（米）。两者都使用 WGS84 的 `[经度, 纬度]`。

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [105, 34], zoom: 3, pitch: 40 },
});

await map.addLayer({
  id: 'administrative-reference',
  type: 'polygon',
  data: '/data/province-boundaries.geojson',
  fill: '#e9edf2',
  stroke: '#72859a',
  strokeWidth: 1,
});

await map.addLayer({
  id: 'columns',
  type: 'column',
  data: '/data/observations.geojson',
  elevation: { field: 'height' },
  radius: 18000,
  fill: '#1677ff',
});
```

**示例数据来源（路径均为占位符）：**

- `/data/province-boundaries.geojson`：可从[天地图「行政区域可视化」](https://cloudcenter.tianditu.gov.cn/administrativeDivision/)获取。选择「中国 → 省」，下载 `GeoJSON` 格式。接入前核对坐标基准和使用条款。下载的是省级区划数据，不是已经审过的全国专题地图。
- `/data/observations.geojson`：由应用用自己的业务点位和数值整理。L7 不随示例提供这两个文件。

代码只演示图层接入，不是可直接公开发布的全国地图模板。输入格式与坐标约定见 [GeoJSON 与表格数据](https://l7.antv.vision/zh/documentation/data/geojson/index.md)；柱体样式见[三维图层](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#column)。

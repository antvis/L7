# 栅格与影像

L7 可以在地图上直接加载卫星影像、DEM 高程和栅格瓦片，支持波段运算与像元查询。本页讲清「什么数据选什么图层」，完整配置见[图层配置](https://l7.antv.vision/zh/documentation/layers/configuration/index.md)。

## 按数据选图层

| 数据 | 图层 | 典型场景 |
| --- | --- | --- |
| COG / GeoTIFF 单文件 | `cog` | 小到中等区域的静态影像、波段运算 |
| XYZ / WMTS 栅格瓦片 | `raster-tile` | 大范围影像底图、流式加载 |
| DEM 高程文件 | `terrain` | 单个高程网格生成三维地形 |
| 地形瓦片服务 | `terrain-tile` | 大范围三维地形 |

## 单文件影像：COG

注册可选 COG 加载器后直接传 URL：

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'imagery',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

## 波段运算与像元查询

`analysis` 支持单波段取值和 `add`、`subtract`、`multiply`、`divide`、`normalizedDifference` 双波段运算，`domain` 控制色彩映射；`queryPixel` 用地图坐标读取像元值：

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

## 栅格瓦片：大范围流式加载

影像服务或自建瓦片用 XYZ 模板接入；WMTS 瓦片矩阵与 XYZ 网格一致时，可在模板中映射 `TILEMATRIX={z}`、`TILECOL={x}`、`TILEROW={y}`：

```typescript
await map.addLayer({
  id: 'tiles',
  type: 'raster-tile',
  data: 'https://example.com/tiles/{z}/{x}/{y}.png',
});
```

## 能力边界

- **坐标系**：数据范围需与底图一致（Web Mercator 或 WGS84），L7 不做重投影；
- **解码上限**：COG 默认限制影像长边 2048 像素（`maxSize` 可调），超大影像请在服务端预处理为 COG 或切瓦片；
- **波段运算**：仅支持非 RGBA 数据，RGBA 影像直接渲染。

更多示例见[读取 WGS84 COG](https://l7.antv.vision/zh/examples/cog-file/index.md)、[Landsat 植被指数](https://l7.antv.vision/zh/examples/raster-ndvi/index.md)、[WMTS 栅格瓦片](https://l7.antv.vision/zh/examples/raster-tile-wmts/index.md)。

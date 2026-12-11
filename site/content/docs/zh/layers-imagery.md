# 影像与瓦片

有地理边界的单张图片用 `bitmap`。瓦片服务用 `raster-tile` 或 `mvt`。已有 Cloud Optimized GeoTIFF 时可以用 `cog` 读取影像。

## 叠加单张图片

把下例的 `/lake.png` 换成自己的图片地址，并填写实际范围。`bounds` 的顺序是 `[西, 南, 东, 北]`。图片需要旋转或贴合四个角点时，可以给出 `topLeft`、`topRight`、`bottomRight`、`bottomLeft` 四个具名坐标。

```javascript
await map.addLayer({
  id: 'lake-image',
  type: 'bitmap',
  image: '/lake.png',
  bounds: [120.11, 30.22, 120.17, 30.27],
  opacity: 0.65,
});
```

## 使用 XYZ 瓦片

- 栅格瓦片用 `raster-tile`。它的 `data` 接受一个 URL 模板或多个模板组成的数组。模板含 `{z}`、`{x}`、`{y}`。数组会轮流选用模板。`minTileZoom`、`maxTileZoom` 描述瓦片源的可用层级，默认 0 至 20。`maxCacheSize` 默认缓存 128 张。
- 矢量瓦片用 `mvt`。它的 `data` 是 MVT PBF 模板。可选的 `sourceLayer` 是瓦片内的图层名称或名称数组。点、线、面分别使用 `pointRadius` / `pointFill`、`lineStrokeWidth` / `lineStroke` 和 `polygonFill`。

```javascript
await map.addLayer({
  id: 'road-tiles',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf',
  sourceLayer: 'roads',
  lineStroke: '#45748b',
  lineStrokeWidth: 2,
  onClick: ({ properties }) => console.log(properties),
});
```

将模板和 `sourceLayer` 换成服务实际提供的值。若瓦片只是用于街道或影像背景，可以放进[底图 SDK](/documentation/basemaps/providers/)的样式。

叠加栅格瓦片时，直接提供 XYZ 模板。

```javascript
await map.addLayer({ id: 'imagery-tiles', type: 'raster-tile', data: '/tiles/{z}/{x}/{y}.png' });
```

## 读取 COG

`cog` 的 `data` 可使用 WGS84 COG 地址，例如 `'/lake.tif'`。`maxSize` 将解码后的影像长边限制在指定尺寸内，默认 2048 像素。如果已经解码，也可传 `{ bounds, width, height, pixels }`，其中 `pixels` 是 `Uint8Array` 的 RGBA 像素。要用高程构建网格并贴图，请使用[地形图层](/documentation/layers/3d/)。

使用 COG URL 前，安装 `geotiff`，并在应用入口执行一次 `import '@antv/l7/loaders/cog';`。传入已解码数据时不需要。完整依赖说明见[数据格式](/documentation/data/formats/)。

浏览器访问瓦片和影像时的跨域和 Range 要求见[数据格式](/documentation/data/formats/)。

```javascript
await map.addLayer({ id: 'relief', type: 'cog', data: '/example-data/alps-relief.tif' });
```

## 波段运算和像元查询

`analysis` 支持取单波段（`band`）、四则运算（`add`、`subtract`、`multiply`、`divide`）和归一化差值（`normalizedDifference`）。波段索引从 0 开始，`domain` 控制灰度映射。归一化差值默认用 `[-1, 1]`，其他运算默认用 `[0, 255]`。NoData 和除数为零的像元显示为透明。

将 [Landsat 样本](/example-data/landsat-8-vegetation.tif) 放到 `public/example-data/`，或直接打开[植被指数与像元查询示例](/examples/raster-ndvi/)。

```typescript
const layer = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: '/example-data/landsat-8-vegetation.tif',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});

map.setCamera({ longitude: 130.565, latitude: 47.004, zoom: 10 });
console.log(layer.queryPixel([130.565, 47.004])?.value);
```

样本中索引 2 为近红外，索引 1 为红光。使用其他文件时，请核对波段顺序。也可以传入带 `bounds`、`width`、`height`、`bands` 和可选 `noData` 的已解码栅格，按从北向南的行顺序提供各波段。

`queryPixel` 按经纬度查询当前解码网格，返回列、行和 RGBA。分析图层还返回所选波段的原始值及运算结果。影像外返回 `null`，无效像元的 `value` 为 `null`。可用 `bounds` 指定影像在当前地图坐标系中的范围，绘制与查询都会使用该范围。

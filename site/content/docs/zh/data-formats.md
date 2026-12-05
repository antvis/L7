# 数据格式

先根据手头的数据格式选图层，再按该图层的配置填写 `data` 或 `image`。只有 GeoJSON 图层共用 `DataInput`。

## 按格式选图层

| 输入 | 图层 | 配置方式 |
| --- | --- | --- |
| GeoJSON 点、线、面 | [矢量图层](/documentation/layers/vector/)、[聚合图层](/documentation/layers/aggregation/)等 | `data: collection` 或 GeoJSON URL |
| 带地理边界的 PNG、JPEG 等图片 | [`bitmap`](/documentation/layers/imagery/) | `image: '/image.png'` 配合 `bounds` |
| XYZ 栅格瓦片 | [`raster-tile`](/documentation/layers/imagery/) | `data: '/tiles/{z}/{x}/{y}.png'` |
| MVT 矢量瓦片 | [`mvt`](/documentation/layers/imagery/) | `data: '/tiles/{z}/{x}/{y}.pbf'`，可用 `sourceLayer` 选子图层 |
| WGS84 COG 影像 | [`cog`](/documentation/layers/imagery/) | `data: '/image.tif'`，也可传解码后的 RGBA 栅格 |
| WGS84 DEM COG 或规则高程网格 | [`terrain`](/documentation/layers/3d/) | `data`，可加 `image` 作为贴图 |
| glTF 或 GLB | [`model`](/documentation/layers/3d/) | `data` 加地理锚点 `coordinates` |
| PLY、LAS、LAZ 或内存中的点云 | [`point-cloud`](/documentation/layers/3d/) | `data` 加地理锚点 `coordinates` |

如果要把道路、边界等瓦片作为整张地图的背景，可以在[底图 SDK](/documentation/basemaps/providers/)里配置图源。需要在 L7 内调整透明度、控制叠放或对矢量瓦片进行拾取时，用这里的图层。

## 准备可访问的数据地址

本地文件可放到前端项目的静态资源目录。使用远程地址时，确认资源返回正确的内容，并允许当前站点跨域读取（CORS）。瓦片模板需要同时包含 `{z}`、`{x}` 和 `{y}`。要让远程 COG 按文件范围读取，文件服务还需支持 HTTP Range 请求。

如果一个 GeoJSON 文件下载或解析过慢，可以先简化几何、按区域拆分，或在服务端制作 MVT 瓦片。`mvt` 读取已经生成的瓦片服务。浏览器中的 GeoJSON 转换方法见 [`tableFromGeoJSON`](/api/)，检查加载问题见[常见问题](/documentation/faq/)。

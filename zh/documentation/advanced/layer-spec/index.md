# 可序列化图层

用 `LayerSpec` 保存可以写入 JSON 的图层配置，例如要保存用户设置、从服务端读取地图配置或共享视图时。

## 保存并恢复图层

可以把下面的对象保存为 `places.json`。`data` 指向应用提供的 GeoJSON 文件，`fill` 使用[字段映射](https://l7.antv.vision/zh/documentation/layers/style/index.md)。

```json
{
  "id": "saved-places",
  "type": "point",
  "data": "/places.geojson",
  "radius": 8,
  "fill": {
    "field": "category",
    "scale": {
      "type": "ordinal",
      "domain": ["park", "station"],
      "range": ["#298d68", "#1677ff"]
    },
    "fallback": "#778899"
  }
}
```

```typescript
import type { LayerSpec } from '@antv/l7';

const response = await fetch('/places.json');
if (!response.ok) throw new Error('无法加载图层配置');

const spec: LayerSpec = await response.json();
await map.addLayer(spec);
```

`LayerSpec` 是 TypeScript 类型。若配置来自外部 JSON，请在添加图层前检查 `id`、`type` 及该类型所需的字段。支持的类型和字段见[图层配置](https://l7.antv.vision/zh/documentation/layers/configuration/index.md)。

## 选用 LayerSpec 或 LayerConfig

| 场景 | 用法 |
| --- | --- |
| 需要写入 JSON | 用 `LayerSpec`，选择常量和 `{ field, scale, fallback }`，GeoJSON 使用 URL 或内联 JSON。 |
| 需要函数、回调或内存数据 | 用 `LayerConfig`。常见例子是 `onClick`、样式计算函数、`DataTable`、`Uint8Array` 和解码后的影像。 |
| 既要存配置也要处理事件 | 保存 `LayerSpec`，读取后在应用代码中补上[拾取回调](https://l7.antv.vision/zh/documentation/advanced/picking/index.md)。 |
| 保存 S2 图层 | 用 [`S2LayerSpec`](https://l7.antv.vision/zh/documentation/layers/configuration/index.md#s2) 保存内联数据行，`field` 使用列名，64 位 ID 使用字符串。 |

`LayerSpec` 保存的是一个图层。完整应用可以另外保存 [`CameraState`](https://l7.antv.vision/zh/documentation/map/index.md)，接着按顺序恢复地图和图层。

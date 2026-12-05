# 可序列化图层

用 `LayerSpec` 保存可以写入 JSON 的图层配置，例如要保存用户设置、从服务端读取地图配置或共享视图时。

## 保存并恢复图层

可以把下面的对象保存为 `places.json`。`data` 指向应用提供的 GeoJSON 文件，`getFillColor` 使用[字段映射](/documentation/layers/style/)。

```json
{
  "id": "saved-places",
  "type": "point",
  "data": "/places.geojson",
  "getRadius": 8,
  "getFillColor": {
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

`LayerSpec` 是 TypeScript 类型，标注类型时不会校验外部 JSON。若配置来自外部输入，请在添加图层前检查 `id`、`type` 及该类型所需的字段。`LAYER_TYPES` 提供 L7 当前支持的类型列表。

## 选用 LayerSpec 或 LayerConfig

| 场景 | 用法 |
| --- | --- |
| 需要写入 JSON | 用 `LayerSpec`，选择常量和 `{ field, scale, fallback }`，GeoJSON 使用 URL 或内联 JSON。 |
| 需要函数、回调或内存数据 | 用 `LayerConfig`。常见例子是 `onClick`、样式计算函数、`DataTable`、`Uint8Array` 和解码后的影像。 |
| 既要存配置也要处理事件 | 保存 `LayerSpec`，读取后在应用代码中补上[拾取回调](/documentation/advanced/picking/)。 |

`LayerSpec` 保存的是一个图层。完整应用可以另外保存 [`CameraState`](/api/map/)，接着按顺序恢复地图和图层。需要自行创建 GPU 资源的图层可实现 [`Layer` 接口](/api/layers/)，再通过 `map.addLayer(instance)` 接入同一渲染循环。

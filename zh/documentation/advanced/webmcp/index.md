# WebMCP

WebMCP 让支持它的 AI 操作用户当前打开的地图。比如用户说「把道路按平均车速分三档着色」，AI 会查找图层、读取字段说明，再调用样式工具。变化直接显示在原来的地图上。

## 接入地图

页面通过 `@antv/l7/webmcp` 注册工具，浏览器负责让连接到当前页面的 AI 发现和调用它们。不用另起 MCP 服务，也不会自动出现聊天框。应用决定开放哪些图层、字段和操作。

从[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)里的 `map` 开始，添加一条示例道路，然后注册：

```typescript
import { registerWebMCP } from '@antv/l7/webmcp';

await map.addLayer({
  id: 'roads',
  type: 'line',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      properties: { speed: 24 },
      geometry: { type: 'LineString', coordinates: [[120.14, 30.26], [120.17, 30.27]] },
    }],
  },
  stroke: '#365973',
  strokeWidth: 5,
});
map.fitBounds([[120.135, 30.255], [120.175, 30.275]], { padding: 32 });

const dispose = await registerWebMCP(map, {
  layers: [{
    id: 'roads',
    type: 'line',
    label: '道路',
    editable: ['visible', 'stroke'],
    fields: [{ name: 'speed', type: 'number', unit: 'km/h' }],
  }],
});
// 应用卸载地图时，先调用 dispose()，再调用 map.destroy()。
```

示例只授权了 `roads` 的显隐和线条颜色，不能修改其他图层或替换数据。`fields` 描述应用主动开放的字段，不会自动枚举全部字段。同一个 `document.modelContext` 只保留最后一次有效的地图注册；调用 `dispose()` 会立即拒绝在途异步工具的返回结果，但不保证终止已触发的宿主回调。浏览器不支持 `document.modelContext` 时，注册不会执行，地图仍能正常使用。

## 在 Chrome 中验证

1. 在支持 WebMCP 测试的 Chrome 中，启用 `chrome://flags/#enable-webmcp-testing` 并重启。从 `localhost` 或 HTTPS 打开地图页。
2. 打开 **DevTools → Application → WebMCP**。先用 `{}` 运行 `list_layers`，确认工具返回 `roads`。
3. 选择 `set_layer_style`，用下方 JSON 运行工具。示例道路的车速是 24 km/h，运行后应显示为红色。

```json
{
  "layerId": "roads",
  "property": "stroke",
  "value": {
    "field": "speed",
    "fallback": "#999999",
    "scale": { "type": "threshold", "domain": [30, 50], "range": ["#bb393e", "#b16b16", "#167853"] }
  }
}
```

这里手动填写 JSON，是为验证工具本身。如果面板里没有工具，先确认控制台中的 `document.modelContext` 可用，再确认页面调用了 `registerWebMCP`，且没有提前注销。相关浏览器步骤见 [Chrome WebMCP 调试指南](https://developer.chrome.com/docs/devtools/agents/webmcp-debugging)。

## 让 AI 操作当前地图

让支持 WebMCP 的浏览器助手或开发工具连接到打开地图的标签页。开发阶段可以按 [Chrome DevTools for agents 指南](https://developer.chrome.com/docs/devtools/agents/webmcp-debugging) 设置。然后在助手中试一句：

> 找到道路图层，按平均车速分三档着色：低于 30 km/h 用红色，30 到 50 用橙色，至少 50 用绿色。不要修改其他图层。

用户不需要选工具或填 JSON。助手可以依次调用 `list_layers`、`describe_data` 和 `set_layer_style`，最后检查当前地图是否变色。单独打开一个未连接此标签页的聊天窗口，不会自动看到这些工具。

## 工具与授权

| 类别 | 工具 | 注册条件 |
| --- | --- | --- |
| 地图 | `get_view`、`set_view` | 读取视角；只有相机可更新时才注册 `set_view`。 |
| 图层 | `list_layers`、`set_layer_visibility`、`set_layer_style` | 只操作已列出的图层和 `editable` 明确许可的属性。支持常量或[字段映射](https://l7.antv.vision/zh/documentation/layers/style/index.md)。 |
| 图层 | `set_layer_filter` | 图层提供 `setFilter`。`filter: null` 只清除 WebMCP 设置的显示筛选。 |
| 数据 | `describe_data`、`query_data` | 前者返回应用提供的字段说明；后者需要图层提供 `query`，只返回少量授权记录，不改变画面。 |
| 底图 | `set_basemap_preset` | 应用提供 `basemap.presets` 和 `basemap.setPreset`。 |
| 空间分析 | `run_spatial_analysis` | 至少一个图层显式提供 GeoJSON `analysisData`。工具直接调用 [L7 空间分析](https://l7.antv.vision/zh/documentation/analysis/index.md)，不读取地图中的图层数据。 |
| 组件 | `show_popup` | `popupId` 指向已创建的 [Popup](https://l7.antv.vision/zh/documentation/components/configuration/index.md#popup)，只传纯文本。 |

`analysisData` 取代原来的 `runAnalysis` 回调。`buffer` 使用米为单位，返回 `{ data, summary }`，其中 `data` 包含缓冲区几何及输入要素属性。只提供允许助手读取的数据。`count_within` 要求点图层和面图层均提供 `analysisData`，只返回 `{ summary: { count } }`；落在多个面内的同一个点只计一次。

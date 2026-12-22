# Agent Skill

L7 Agent Skill 可以生成交互式地图、修改现有 L7 3.x 应用、绘制和编辑 GeoJSON 图形，也可以在不创建地图的情况下[分析 GeoJSON](https://l7.antv.vision/zh/documentation/analysis/index.md)。

## 安装 Skill

在应用项目目录运行以下命令，为编程智能体安装 Skill。

```bash
npx skills add https://github.com/antvis/L7/tree/v3/skills/antv-l7
```

## 使用案例

安装后，把 GeoJSON 文件交给编程智能体，再发送这段提示词：

```text
用 $antv-l7 把 night-markets.geojson 做成一张「夜市寻味地图」。
用点标出每个摊位，按小吃类别上色。点击摊位时，弹窗显示摊位名称、招牌菜和营业时间。
```

做空间分析时，可以这样提问：

```text
用 $antv-l7 按 districts.geojson 的区界统计 night-markets.geojson 里的摊位数，返回带 stallCount 字段的区界 GeoJSON。
```

Skill 帮编程智能体搭建应用。要让 AI 助手操作已经打开的地图，参见 [WebMCP 指南](https://l7.antv.vision/zh/documentation/advanced/webmcp/index.md)。

相关链接：[Skill 源码](https://github.com/antvis/L7/tree/v3/skills/antv-l7)、[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)、[在线示例](https://l7.antv.vision/zh/examples/index.md)和 [llms.txt](/llms.txt)。

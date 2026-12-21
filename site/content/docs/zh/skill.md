# Agent Skill

L7 Agent Skill 可从数据生成可打开的地图，也能在现有 L7 3.x 应用中工作。随附独立 HTML 起点、内置图层配方和地图绘制组件配方。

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

相关链接：[Skill 源码](https://github.com/antvis/L7/tree/v3/skills/antv-l7)、[快速开始](/documentation/quickstart/)、[在线示例](/examples/)和 [llms.txt](/llms.txt)。

# L7 3.0 官网

## 本地开发

```sh
cd site
npm install
npm run dev
```

`npm run check` 检查类型，`npm run build` 构建到 `dist/`，`npm run preview` 预览。

## 内容入口

| 内容 | 英文路由（中文加 `/zh` 前缀） | 源码与配置 | 内容要求 |
| --- | --- | --- | --- |
| 首页 | `/` | `content/index.ts` | 中英文文案同步。 |
| 示例 | `/examples/` | `demos/`、`content/examples.mjs`、`content/example-catalog.mjs` | 提供中英文标题、描述（含数据来源，模拟数据须注明）、可运行代码和同 `id` 的缩略图。数据文件放 `public/example-data/`，通过 `/example-data/` 引用，保留来源与署名。 |
| 文档 | `/documentation/` | `content/docs/{en,zh}/`、`content/chapters.json` | 以一级标题和简介开头，正文用二级或三级标题，跨文档链接用英文路由。 |
| 博客 | `/blog/` | `content/blog-<slug>.<locale>.md`、`utils/blog.mjs` | 以一级标题和简介开头。 |
| 地图工具 | `/maps/<name>/` | `maps/<name>/index.html`、`vite.mjs` | 独立工具页，保持同一路径，不加语言前缀。 |

开发预览和构建都会从现有路由生成 `/llms.txt`、`/sitemap.xml` 和各文档的 `index.md`。`llms.txt` 按中文和英文两组列出完整 Markdown 链接，并从正文提取主题；Markdown 文档之间的链接保留在 Markdown 版本。`sitemap.xml` 只列正式 HTML 页面。新增文档时同步登记章节路由和中英文 Markdown。

配置表固定四列：**配置、类型、默认值、用法和说明**。英文对应 **Option, Type, Default, Usage and notes**。没有默认值时用 `-`，必填条件、单位和生效范围写在说明列。选型、方法索引和数据格式等非配置表不受此约定限制。

## 复用示例

- 在仓库根目录运行 `npm install` 和 `npm run build`，再到自己的 Vite 项目运行 `npm install --no-install-links /path/to/L7`。
- 将示例 JavaScript 保存为入口模块，并提供有高度的 `#map`。MapLibre 示例需安装 `maplibre-gl` 并导入 `maplibre-gl/dist/maplibre-gl.css`。
- 将示例引用的 `/example-data/` 或 `/world-land.geojson` 放入 `public/`，保留[数据署名](public/example-data/README.md)。底图保留署名，按需提供自己的 Key 或 Token；复制高德示例时自行加载 SDK。

## 部署注意事项

- 高德编辑预览依赖独立来源 `/example-runner.html`。生产须保留 `l7.antv.vision.` 的尾点且不重定向到主站；本地使用命令输出的 `127.0.0.1` 地址。
- 全国、浙江、杭州及西湖区示例通过 TopThink CDN 读取天地图行政区划数据，按示例范围加载全国省级、浙江市级或杭州区县 GeoJSON，数据链接和署名见各示例的数据来源。

# L7 3.0 官网

```sh
cd site
npm install
npm run dev
```

中文首页位于 `/zh/`，英文首页位于 `/`。`npm run check` 检查 TypeScript，`npm run build` 生成 `dist/`，`npm run preview` 预览构建产物。

页面文案在 `content/index.ts`，共享页面结构在 `utils/`。首页使用当前仓库的 L7 3.0 渲染地图，底图来自 [Natural Earth](https://www.naturalearthdata.com/)。开发服务会在仓库的 `src/` 改动时刷新案例页面。

示例目录位于 `/examples/` 和 `/zh/examples/`。每个示例在两种语言下各有一个静态页面，例如 `/examples/arcs/` 和 `/zh/examples/arcs/`。页面 HTML 包含标题、描述和完整源码。

示例目录默认显示全部案例，使用 `?category=scene` 直接查看场景地图。场景地图详情页提供数据来源及可下载的本地数据文件。

案例源文件位于 `demos/`。官网展示和复制可运行的 JavaScript，TypeScript 案例会先编译为单个模块。运行时在隔离 iframe 中提供 `#map` 容器、预览样式及 `@antv/l7` 模块。列表信息在 `content/examples.mjs` 和 `content/example-catalog.mjs`，地图缩略图存放在 `public/examples/`。

全国行政区划地图位于 `/zh/examples/scene-administrative-divisions/`。双击省份查看县级区划，双击县级区划查看该区划，单击空白处返回上一级。示例从 AFTS 的公开 HTTPS 地址按需加载民政部的地图数据。

在自己的 Vite 项目中，将示例保存为 JavaScript 入口模块，例如 `main.js`。在页面中提供有实际高度的 `#map` 容器，并安装已构建的 L7 3.0。使用 `maplibre-gl` 的案例还需要安装 MapLibre GL JS，并在入口导入 `maplibre-gl/dist/maplibre-gl.css`。若源码引用 `/example-data/` 或 `/world-land.geojson`，将相应文件放到项目的 `public/` 目录。数据来源及署名见 [案例数据](public/example-data/README.md)。

中国视图主要使用高德或天地图，国际案例主要使用 [OpenFreeMap](https://openfreemap.org/)。高德、百度、腾讯和 Google 底图案例使用 L7 2.x 的公开浏览器配置。官网在高德案例的预览 iframe 内预先加载 SDK，百度、腾讯和 Google 案例在源码中加载各自的 SDK。复制案例到自己的项目时使用自己申请的 Key。Mapbox 案例通过表单接收公开 Token。复用底图时保留对应服务的署名。

编辑过的高德案例在独立来源的 `/example-runner.html` 中运行。官网部署需要保留带尾点的 DNS 主机名（`l7.antv.vision.`），不要重定向到主站来源。本地请使用 `npm run dev` 或 `npm run preview` 输出的 `127.0.0.1` 地址，预览服务会另开一个本地端口运行编辑后的代码。

浙江、杭州和西湖区的行政地图在详情页使用高德 JS API 的 `DistrictLayer.Province` 和街道底图，保留 SDK 显示的版权标识与审图号。部署到其他站点时使用该站点申请的 Key 和安全配置，并按部署用途确认授权。[高德 JS API 文档](https://lbs.amap.com/api/jsapi-v2/documentation#districtlayer) · [高德开放平台服务协议](https://lbs.amap.com/home/terms/)

```sh
# L7 仓库根目录
npm install
npm run build

# 自己的 Vite 项目目录
npm install --no-install-links /path/to/L7
npm run dev
```

中文文档从 `/zh/documentation/` 进入，英文文档从 `/documentation/` 进入。章节与顺序定义在 `content/chapters.json`，两套 Markdown 放在 `content/docs/zh/` 和 `content/docs/en/`。每篇从一级标题和一段简介开始，正文使用二级或三级标题。跨文档链接使用英文路径（例如 `/documentation/quickstart/`），构建时会为中文页面补上 `/zh/`。生产构建为每篇生成单独的 HTML。

博客从 `/zh/blog/` 和 `/blog/` 进入。文章顺序和封面定义在 `utils/blog.mjs`，双语正文放在 `content/blog-<slug>.<locale>.md`，与文档一样以一级标题和一段简介开头。列表和文章都在构建时生成 HTML。

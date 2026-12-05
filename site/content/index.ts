import { github, navigation, type Locale, type Page } from './navigation.mjs';

export { cities, routes } from './routes';
export { github, type Locale, type Page } from './navigation.mjs';

export const branch = github + '/tree/v3';

type Copy = {
  pages: Record<Page, string>;
  tagline: string;
  intro: string;
  releaseBadge: string;
  release: string;
  releaseNote: string;
  quickstart: string;
  exploreExamples: string;
  mapTitle: string;
  featureHeading: string;
  cards: [string, string, string][];
  dataHeading: string;
  dataIntro: string;
  dataDocs: string;
  codeHeading: string;
  codeIntro: string;
  footer: [string, string, string];
  blogIntro: string;
  browseSource: string;
};

export const copy: Record<Locale, Copy> = {
  zh: {
    pages: navigation.zh.pages,
    tagline: '地理空间数据可视化引擎',
    intro: 'AntV 开源地理空间可视化引擎。在 Web 上构建交互式地图，探索空间数据。',
    releaseBadge: 'L7 v3 版本全新发布',
    release: 'L7 3.0 开发预览',
    releaseNote: '查看 L7 3.0 开发分支，了解当前进展。',
    quickstart: '快速开始',
    exploreExamples: '探索示例',
    mapTitle: '全球航线',
    featureHeading: '从地理数据到<br />交互式地图',
    cards: [
      [
        'data',
        '空间数据源',
        '用 GeoJSON 绘制站点、道路和行政区，也可以按视野加载矢量或栅格瓦片。遥感影像可用 COG，测绘点云支持 PLY、LAS 和 LAZ。',
      ],
      [
        'basemaps',
        '选择底图与视图',
        '接入 MapLibre、高德或天地图，让图层随底图平移和缩放。画楼层图时用平面坐标，展示跨洲航线时用地球视图。',
      ],
      [
        'layers',
        '矢量图层',
        '用点标记门店，用线画配送路线，用面划出服务区。点的大小、线的宽度和面的颜色都能按数据字段设置，航线也可以画成大圆弧。',
      ],
      [
        'layers/aggregation',
        '点数据聚合',
        '点太密时，用热力图找热点，用方格或蜂窝比较各区域的点数。缩小地图时，也可以把相邻点合并成一簇。',
      ],
      [
        'layers/3d',
        '地形与三维数据',
        '用高程数据绘制地形，再贴上卫星影像。也可以在地图上放置 glTF 模型，或查看激光扫描得到的点云。',
      ],
      [
        'advanced/picking',
        '要素拾取与控件',
        '点击或悬停时读取地图要素的属性，用弹窗显示名称或数值。缩放按钮和比例尺可以放在地图边上。',
      ],
    ],
    dataHeading: '接入空间数据',
    dataIntro: '从矢量要素、栅格影像到三维实景，在同一场景中组合不同数据图层。',
    dataDocs: '查看数据源',
    codeHeading: '从第一个图层开始',
    codeIntro: '用地图容器和图层配置搭建可视化。首个示例使用内置视图绘制散点。',
    footer: ['开发者', '社区', '相关'],
    blogIntro: 'L7 项目的版本更新与开发进展。',
    browseSource: '浏览 v3 分支',
  },
  en: {
    pages: navigation.en.pages,
    tagline: 'Geospatial Visualization Engine',
    intro: 'Build interactive maps and explore spatial data on the web with AntV’s open-source engine.',
    releaseBadge: 'L7 v3 is here',
    release: 'L7 3.0 Developer Preview',
    releaseNote: 'Follow the development of L7 3.0 on GitHub.',
    quickstart: 'Quick start',
    exploreExamples: 'Explore examples',
    mapTitle: 'Global routes',
    featureHeading: 'From spatial data<br />to interactive maps',
    cards: [
      [
        'data',
        'Spatial data sources',
        'Draw stops and streets from GeoJSON or load vector and raster tiles for the current view. Read COG imagery and PLY, LAS, or LAZ point clouds.',
      ],
      [
        'basemaps',
        'Basemaps and projections',
        'Pan and zoom your layers with MapLibre, AMap, or Tianditu. Use planar coordinates for floor plans or a globe for intercontinental routes.',
      ],
      [
        'layers',
        'Vector layers',
        'Plot stores, draw delivery routes, or shade service areas. Set point sizes, line widths, and fill colors from data, or draw great-circle routes.',
      ],
      [
        'layers/aggregation',
        'Point aggregation',
        'Find hotspots with a heatmap or compare counts in square or hexagonal cells. Group nearby points into clusters as you zoom out.',
      ],
      [
        'layers/3d',
        'Terrain and 3D data',
        'Build terrain from elevation data and drape satellite imagery over it. Place glTF models or display point clouds from laser scans.',
      ],
      [
        'advanced/picking',
        'Picking and controls',
        'Click or hover to read a feature’s attributes and show its name or value in a popup. Add zoom buttons and a scale bar to the map.',
      ],
    ],
    dataHeading: 'Connect your spatial data',
    dataIntro: 'Combine vector features, raster imagery, and 3D data in the same scene.',
    dataDocs: 'Explore data sources',
    codeHeading: 'Start with a single layer',
    codeIntro: 'Configure a map and add a layer. The first example plots points in a built-in view.',
    footer: ['Developers', 'Community', 'Related'],
    blogIntro: 'Release notes and development updates from the L7 project.',
    browseSource: 'Browse the v3 branch',
  },
};

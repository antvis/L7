import { github, navigation, type Locale, type Page } from './navigation.mjs';

export { cities, routes } from './routes';
export { github, type Locale, type Page } from './navigation.mjs';

export const branch = github + '/tree/v3';

type Copy = {
  pages: Record<Page, string>;
  tagline: string;
  intro: string;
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
    intro: 'L7 中的 L 代表 Location，7 代表世界七大洲，寓意 L7 能为全球位置数据提供可视分析能力。用 AntV 开源地理空间可视化引擎在 Web 上构建交互式地图，探索空间数据。',
    release: 'L7 v3 版本全新发布',
    releaseNote: 'L7 3.0 使用 Map 管理底图、图层和组件。',
    quickstart: '快速开始',
    exploreExamples: '探索示例',
    mapTitle: '全球航线',
    featureHeading: '从地理数据到<br />交互式地图',
    cards: [
      [
        'basemaps',
        '接入国内底图',
        '在高德地图或天地图底图上叠加业务图层。',
      ],
      [
        'data',
        '多种空间数据源',
        '接入 GeoJSON、矢量和栅格瓦片，直接读取 COG 遥感影像和激光点云，在同一张地图上叠加展示。',
      ],
      [
        'layers',
        '丰富的底图与图层',
        '选用街道、卫星影像或地形底图，叠加点线面，也能展示动态风场、回放车辆轨迹。',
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
    blogIntro: 'L7 版本更新。',
    browseSource: '浏览源码',
  },
  en: {
    pages: navigation.en.pages,
    tagline: 'Geospatial Visualization Engine',
    intro: 'In L7, L stands for Location and 7 represents the seven continents, reflecting its ability to provide visual analytics for location data worldwide. Build interactive maps and explore spatial data on the web with AntV’s open-source engine.',
    release: 'L7 v3 is here',
    releaseNote: 'L7 3.0 uses Map to manage basemaps, layers, and components.',
    quickstart: 'Quick start',
    exploreExamples: 'Explore examples',
    mapTitle: 'Global routes',
    featureHeading: 'From spatial data<br />to interactive maps',
    cards: [
      [
        'basemaps',
        'Basemaps in China',
        'Overlay your data on AMap or Tianditu basemaps.',
      ],
      [
        'data',
        'Multiple spatial data sources',
        'Load GeoJSON and vector or raster tiles, read COG imagery and LiDAR point clouds directly, and combine them on one map.',
      ],
      [
        'layers',
        'Combine basemaps and layers',
        'Choose a street, satellite, or terrain basemap. Overlay points, lines, and polygons, animate wind, or replay vehicle routes.',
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
    blogIntro: 'Release notes for L7.',
    browseSource: 'Browse the source',
  },
};

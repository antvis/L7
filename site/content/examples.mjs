// @ts-check

/** @typedef {import('./navigation.mjs').Locale} Locale */
import { additionalExamples } from './example-catalog.mjs';

export const exampleCategories = /** @type {const} */ (['scene', 'basemap', 'data', 'layer', 'component']);
/** @typedef {{
 *   id: string,
 *   aliases?: string[],
 *   category: (typeof exampleCategories)[number],
 *   size: [number, number],
 *   background: string,
 *   attribution?: string,
 *   requiresAMap?: boolean,
 *   requiresSameOrigin?: boolean,
 *   allowDownloads?: boolean,
 *   source?: 'ts',
 *   topic?: { zh: string, en: string },
 *   data?: { sources: [string, string][], files?: (string | [string, string])[], note?: Record<Locale, string> },
 *   copy: Record<Locale, [string, string]>,
 * }} Example */

/** @type {[string, string]} */
const naturalEarth = ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'];
/** @type {[string, string]} */
const openFreeMap = ['OpenFreeMap', 'https://openfreemap.org/'];
/** @type {[string, string]} */
const tiandituDistrictSource = ['天地图 · Tianditu', 'https://cloudcenter.tianditu.gov.cn/administrativeDivision/'];
const hangzhouRoadbookData = 'https://cdn.jsdelivr.net/gh/antvis/L7@6bd2d6b92661ba4d17b353fb17e1c7215dd8f4f0/site/public/example-data';
/** @type {Record<'province' | 'city' | 'county', [string, string]>} */
const tiandituDistrictFiles = {
  province: ['Province GeoJSON', 'https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/provinces.json'],
  city: ['Zhejiang city GeoJSON', 'https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/provinces/330000/cities.json'],
  county: ['Hangzhou county GeoJSON', 'https://jsdelivr.topthink.com/npm/@lzxue/l7-tianditu-data@0.2.0/cities/330100/counties.json'],
};
const tiandituAttribution = '© <a href="https://www.tianditu.gov.cn/" target="_blank" rel="noopener">天地图</a>';

/** @type {Example[]} */
export const exampleCatalog = [
  {
    id: 'scene-administrative-divisions', category: 'scene', size: [960, 596], background: '#f0eff7',
    requiresAMap: true,
    attribution: tiandituAttribution,
    topic: { zh: '行政地图', en: 'Administrative maps' },
    data: { sources: [tiandituDistrictSource, tiandituDistrictFiles.province] },
    copy: {
      zh: ['全国行政区划地图', '使用天地图数据按省级行政区着色，并绘制行政边界。'],
      en: ['China administrative divisions', 'Explore China’s provincial-level divisions and boundary lines using Tianditu GeoJSON.'],
    },
  },
  {
    id: 'scene-zhejiang-province', category: 'scene', size: [960, 639], background: '#f0eff7',
    requiresAMap: true,
    attribution: tiandituAttribution,
    topic: { zh: '行政地图', en: 'Administrative maps' },
    data: { sources: [tiandituDistrictSource, tiandituDistrictFiles.city] },
    copy: {
      zh: ['浙江省行政地图', '使用天地图数据查看浙江省各地级市的行政边界。'],
      en: ['Zhejiang administrative map', 'Explore Zhejiang’s prefecture-level city boundaries using Tianditu GeoJSON.'],
    },
  },
  {
    id: 'scene-hangzhou-districts', category: 'scene', size: [960, 639], background: '#eef4f8',
    requiresAMap: true,
    attribution: tiandituAttribution,
    topic: { zh: '行政地图', en: 'Administrative maps' },
    data: { sources: [tiandituDistrictSource, tiandituDistrictFiles.county] },
    copy: {
      zh: ['杭州市区县地图', '使用天地图数据区分杭州的市辖区、县和县级市。'],
      en: ['Hangzhou’s county-level divisions', 'Explore Hangzhou’s districts, counties, and county-level city using Tianditu GeoJSON.'],
    },
  },
  {
    id: 'scene-xihu-district', category: 'scene', size: [960, 639], background: '#edf4f2',
    requiresAMap: true,
    attribution: tiandituAttribution,
    topic: { zh: '行政地图', en: 'Administrative maps' },
    data: { sources: [tiandituDistrictSource, tiandituDistrictFiles.county] },
    copy: {
      zh: ['杭州市西湖区地图', '使用天地图数据高亮西湖区及周边区县边界。'],
      en: ['Xihu District, Hangzhou', 'Highlight Xihu District alongside neighboring boundaries using Tianditu GeoJSON.'],
    },
  },
  {
    id: 'scene-us-states', category: 'scene', size: [800, 500], background: '#102234',
    requiresAMap: true,
    topic: { zh: '行政地图', en: 'Administrative maps' },
    data: {
      sources: [
        ['U.S. Census Bureau', 'https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf'],
        ['Leaflet', 'https://leafletjs.com/examples/choropleth/'],
      ],
      files: [['us-states.geojson', 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['美国本土州界', '按美国人口普查局的四大区域着色。悬停查看名称和区域，点击高亮州界，点击空白处取消选中。'],
      en: ['State boundaries in the contiguous US', 'Explore the 48 contiguous states and Washington, DC, colored by US Census region. Hover for details, click to highlight, and click empty space to clear the selection.'],
    },
  },
  {
    id: 'scene-germany-fuel-prices', category: 'scene', size: [800, 500], background: '#f7f8f5',
    requiresAMap: true,
    topic: { zh: '动态地图', en: 'Animated maps' },
    data: {
      sources: [
        ['OpenStreetMap contributors', 'https://www.openstreetmap.org/copyright'],
        ['Postcode boundaries (2026.02)', 'https://github.com/yetzt/postleitzahlen/releases/tag/2026.02'],
        ['GeoNames · Cities (CC BY 4.0)', 'https://www.geonames.org/'],
      ],
      files: [['germany-postal-regions.geojson', 'https://mdn.alipayobjects.com/afts/file/xDVQTLur70kAAAAAbBAAAAgAetugAQFr'], ['germany-fuel-prices.json', 'https://mdn.alipayobjects.com/afts/file/mhRTQp8g7asAAAAAQTAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['德国油价区域差异回放', '播放各两位邮编区的每日油价差异，点击分区查看当天相对全国均值的价差。油价为模拟数据。'],
      en: ['Germany fuel price replay', 'Replay simulated daily fuel price differences by two-digit postal area. Select an area to compare its price with the national average.'],
    },
  },
  {
    id: 'scene-typhoon-yagi-replay', category: 'scene', size: [800, 500], background: '#eaf0f1',
    requiresAMap: true,
    topic: { zh: '动态地图', en: 'Animated maps' },
    data: {
      sources: [
        ['JMA RSMC Tokyo Best Track Data', 'https://www.jma.go.jp/jma/jma-eng/jma-center/rsmc-hp-pub-eg/besttrack.html'],
        ['AMap JS API', 'https://lbs.amap.com/api/javascript-api-v2/summary'],
      ],
      files: [['typhoon-yagi.geojson', 'https://mdn.alipayobjects.com/afts/file/cQt2RINFTi8AAAAAQEAAAAgAetugAQFr'], ['typhoon-yagi-playback.json', 'https://mdn.alipayobjects.com/afts/file/xH6GQoQyW-sAAAAAQeAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['台风摩羯路径回放', '沿历史最佳路径回放 2024 年台风摩羯，查看台风中心的位置和最大持续风速。'],
      en: ['Typhoon Yagi track replay', 'Replay Typhoon Yagi in 2024 to see the storm center and maximum sustained wind along its historical track.'],
    },
  },
  {
    id: 'terrain-relief-texture', category: 'layer', size: [800, 500], background: '#14252d',
    topic: { zh: '地形', en: 'Terrain' },
    attribution: 'Mapzen Terrain Tiles · 星图地球 © <a href="https://www.geovisearth.com/" target="_blank" rel="noopener">Geovis</a>',
    data: { sources: [
      ['Mapzen Terrain Tiles', 'https://registry.opendata.aws/terrain-tiles/'],
      ['星图地球卫星影像', 'https://www.geovisearth.com/'],
    ] },
    copy: {
      zh: ['勃朗峰三维地形与卫星影像', '高程用 Mapzen 地形瓦片，影像用星图地球卫星瓦片，在当前视角切换二维与三维，观察勃朗峰的冰川、山脊和山谷。在 2D 视图点击地图可查询高程。'],
      en: ['Mont Blanc in 3D with Geovis satellite imagery', 'Elevation from Mapzen terrain tiles draped with Geovis satellite imagery; switch between 2D and 3D at the current view to explore Mont Blanc’s glaciers, ridges, and valleys. Click the map in 2D view to sample elevation.'],
    },
  },
  {
    id: 'globe-to-city', category: 'scene', size: [800, 488], background: '#101926',
    topic: { zh: '地球', en: 'Globe' },
    attribution: '© <a href="https://www.shipxy.com/" target="_blank" rel="noopener">船讯网 · Google 卫星影像</a>',
    data: { sources: [['船讯网 · Google 卫星影像', 'https://www.shipxy.com/']] },
    copy: {
      zh: ['从球面地图飞到北京故宫', '点击「故宫」，从卫星地球飞到北京故宫，在平面视图中俯瞰宫城。'],
      en: ['Fly from the globe to the Forbidden City', 'Select Palace to fly from the satellite globe to an overhead view of the Forbidden City in Beijing.'],
    },
  },
  {
    id: 'scene-dotted-globe', category: 'scene', size: [660, 650], background: '#ffffff',
    topic: { zh: '地球', en: 'Globe' },
    data: { sources: [naturalEarth], files: ['/world-land.geojson'] },
    copy: {
      zh: ['点阵地球', '将 Natural Earth 陆地轮廓绘成浅蓝色点阵贴图。拖动地球，观察点阵如何随球面转动。'],
      en: ['Dotted globe', 'Natural Earth land is drawn as a pale blue dot texture. Drag the globe to see the dots rotate with its surface.'],
    },
  },
  {
    id: 'scene-moon', category: 'scene', size: [800, 500], background: '#0b0b0d',
    topic: { zh: '地球', en: 'Globe' },
    attribution: 'Moon imagery: <a href="https://svs.gsfc.nasa.gov/4720/" target="_blank" rel="noopener">NASA LRO LROC WAC global mosaic</a> (public domain)',
    copy: {
      zh: ['月球', '用球面视图渲染月球：一张 NASA 全月影像铺在球面上，拖动即可环游月面。'],
      en: ['The Moon', 'Render the Moon with the globe view: a NASA global mosaic draped on the sphere. Drag to explore the surface.'],
    },
  },
  {
    id: 'hangzhou-terrain-route', category: 'scene', size: [800, 500], background: '#08182a',
    topic: { zh: '3D 场景', en: '3D scenes' },
    data: { sources: [
      ['Pexels portrait', 'https://www.pexels.com/photo/6273841/'],
    ], files: [
      ['West Lake satellite imagery (WebP)', 'https://mdn.alipayobjects.com/afts/file/qIB7S6veP2EAAAAAgCAAAAgAetugAQFr'],
      ['West Lake elevation grid (DEM JSON)', 'https://mdn.alipayobjects.com/afts/file/rjLHRYNpyV4AAAAAYEAAAAgAetugAQFr'],
      ['Original West Lake satellite imagery (GeoTIFF)', 'https://mdn.alipayobjects.com/afts/file/gjTITL2NcFAAAAAAgIAAAAgAetugAQFr'],
      ['Original West Lake elevation data (GeoTIFF)', 'https://mdn.alipayobjects.com/afts/file/vmn-QrHzKgEAAAAAgRAAAAgAetugAQFr'],
      ['West Lake hiking track (GeoJSON)', `${hangzhouRoadbookData}/hangzhou-roadbook-track.geojson`],
      ['Hiker marker portrait (WebP)', `${hangzhouRoadbookData}/hangzhou-roadbook-avatar.webp`],
    ] },
    copy: {
      zh: ['西湖标毅线 · 3D 路书', '在西湖区域卫星影像和 DEM 构成的三维地形上，按累计距离回放从老和云起到吴山大观的步行轨迹。'],
      en: ['West Lake Hiking Route · 3D Roadbook', 'Replay the hiking track from Laoheyunqi to Wushan View by distance on terrain built from a regional satellite image and elevation grid.'],
    },
  },
  {
    id: 'scene-night-lights-flights', category: 'scene', size: [920, 570], background: '#070a16',
    topic: { zh: '地球', en: 'Globe' },
    attribution: 'Night lights: Harvard Dataverse · Routes © OpenFlights (ODbL) · Airports: OurAirports',
    data: {
      sources: [
        ['Harvard Dataverse · Global NPP-VIIRS-like nighttime lights', 'https://doi.org/10.7910/DVN/YGIVCD'],
        ['OpenFlights', 'https://openflights.org/data.php'],
        ['OurAirports', 'https://ourairports.com/data/'],
      ],
      files: ['https://mdn.alipayobjects.com/afts/img/m2iUSYbtpSsAAAAAgBAAAAgAetugAQFr/original', 'https://mdn.alipayobjects.com/afts/file/-nSUSYy2S5YAAAAAQEAAAAgAetugAQFr/original', 'https://mdn.alipayobjects.com/afts/file/MGWsSLf42t0AAAAARhAAAAgAetugAQFr/original'],
    },
    copy: {
      zh: ['全球夜光与 3D 航线', '在 2024 年夜光地球上查看 30 个重点城市、24 个航空枢纽和 600 条航线。拖动地球浏览航线，光带沿弧线移动，弧线抬升幅度随航程增加。'],
      en: ['Nighttime Earth and 3D flight routes', 'Explore 30 major cities, 24 aviation hubs, and 600 flight routes over 2024 nighttime lights. Drag to rotate the globe. Highlights travel along the arcs, and longer routes arch higher above the surface.'],
    },
  },
  {
    id: 'scene-neon-globe', category: 'scene', size: [920, 731], background: '#020409',
    topic: { zh: '地球', en: 'Globe' },
    attribution: 'Night lights: Harvard Dataverse · Imagery: Esri, Maxar, Earthstar Geographics, GIS User Community · Cities: GeoNames (CC BY 4.0) · Borders: Standard Map Service',
    data: { sources: [
      ['Harvard Dataverse · Global NPP-VIIRS-like nighttime lights', 'https://doi.org/10.7910/DVN/YGIVCD'],
      ['Esri World Imagery', 'https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9'],
      ['GeoNames · Cities', 'https://www.geonames.org/'],
    ], files: ['https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr', 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr'] },
    copy: {
      zh: ['霓虹城市地球', '用城市人口驱动沿地表向外伸出的渐变光柱。移动鼠标高亮国界，点击城市标注查看选中样式。'],
      en: ['Neon city globe', 'City population drives the height of glowing radial lines. Hover to highlight borders and click a city label to select it.'],
    },
  },
  {
    id: 'scene-night-lights-population', category: 'scene', size: [920, 570], background: '#070a16',
    topic: { zh: '地球', en: 'Globe' },
    attribution: 'Imagery: Esri, Maxar, Earthstar Geographics, GIS User Community · Population: GeoNames (CC BY 4.0)',
    data: {
      sources: [
        ['Esri World Imagery', 'https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9'],
        ['GeoNames · Cities', 'https://www.geonames.org/'],
      ],
      files: ['https://mdn.alipayobjects.com/afts/img/YDJnQ5n-PSkAAAAAgDAAAAgAetugAQFr/original', 'https://mdn.alipayobjects.com/afts/file/ac7xRaFaNmgAAAAARYAAAAgAetugAQFr/original'],
    },
    copy: {
      zh: ['全球卫星影像与城市人口', '在 全球卫星影像上比较 GeoNames 数据中人口最多的 600 个城市。圆柱高度按人口平方根缩放，点击查看人数。'],
      en: ['Satellite imagery and city populations', 'Compare the 600 most populous cities in the GeoNames data over global satellite imagery. Cylinder height uses a square-root population scale. Click a cylinder to see the population.'],
    },
  },
  {
    id: 'population-bars-3d', category: 'scene', size: [800, 574], background: '#070a16',
    topic: { zh: '地球', en: 'Globe' },
    attribution: 'Night lights: Harvard Dataverse · Population: GHSL GHS-POP (CC BY 4.0) · Boundaries: Natural Earth',
    data: {
      sources: [
        naturalEarth,
        ['GHSL GHS-POP 2020', 'https://ghsl.jrc.ec.europa.eu/ghs_pop_2023_bu/'],
        ['Harvard Dataverse · Global NPP-VIIRS-like nighttime lights', 'https://doi.org/10.7910/DVN/YGIVCD'],
      ],
      files: [
        '/world-land.geojson',
        ['World boundaries', 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_110m_admin_0_boundary_lines_land.geojson'],
        ['population-bars.geojson', 'https://mdn.alipayobjects.com/afts/file/UIcBRZnuvTkAAAAAgDAAAAgAetugAQFr'],
        ['Night lights texture', 'https://mdn.alipayobjects.com/afts/img/m2iUSYbtpSsAAAAAgBAAAAgAetugAQFr/original'],
      ],
    },
    copy: {
      zh: ['夜光地球与人口圆柱', '在夜光地球上优先展示人口较多的格点，相邻圆柱留出间距，柱高表示格点人口。'],
      en: ['Nighttime Earth and population cylinders', 'Spaced cylinders prioritize the most populated grid cells. Height encodes the resident population of each displayed cell.'],
    },
  },
  {
    id: 'model-animated-ant', category: 'scene', size: [800, 500], background: '#eef2f8',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    data: {
      sources: [
        ['Data notes', '/example-data/README.md'],
        ['AMap JS API', 'https://lbs.amap.com/api/javascript-api-v2/summary'],
      ],
      files: [['ant.glb', 'https://mdn.alipayobjects.com/afts/file/oOBWR6sttC0AAAAAaIAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['加载 3D 模型', '在杭州 A Space 加载蚂蚁 GLB 模型，点击按钮切换跳舞和待机动作。'],
      en: ['Load a 3D model', 'Place the ant GLB at A Space in Hangzhou and use the buttons to switch between dance and idle animations.'],
    },
  },
  {
    id: 'scene-west-lake-watercolor', category: 'layer', size: [800, 500], background: '#f2f4eb',
    requiresAMap: true,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    data: {
      sources: [
        ['West Lake watercolor illustration', 'https://mdn.alipayobjects.com/asap_serivce/uri/file/as/upload_image_837d3f7058c44f8d996efafcfaa00656.jpg'],
        ['AMap JS API', 'https://lbs.amap.com/api/javascript-api-v2/summary'],
      ],
    },
    copy: {
      zh: ['杭州西湖浏览图', '将西湖手绘水彩叠加在高德街道底图上，悬停查看按高德坐标标注的西湖十景与保俶塔。插画为近似配准，湖岸与道路不完全重合。'],
      en: ['An illustrated guide to Hangzhou’s West Lake', 'Hover over the Ten Scenes of West Lake and Baochu Pagoda at their AMap locations. The watercolor illustration is aligned approximately to the street map.'],
    },
  },
  {
    id: 'scene-nyc-taxi-glow', category: 'scene', size: [800, 500], background: '#0a1020',
    topic: { zh: '动态地图', en: 'Animated maps' },
    attribution: 'State boundaries: Leaflet · Borough boundaries: NYC Department of City Planning',
    data: {
      sources: [
        ['U.S. state boundaries · Leaflet', 'https://leafletjs.com/examples/choropleth/'],
        ['NYC borough boundaries · Department of City Planning', 'https://www.arcgis.com/home/item.html?id=b453651e5be94d7f954cbf1642bdf6ef'],
        ['deck.gl Trips example data', 'https://github.com/visgl/deck.gl-data/tree/master/examples/trips'],
      ],
      files: [
        ['us-states.geojson', 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr'],
        '/example-data/nyc-borough-boundaries.geojson',
        'https://cdn.jsdelivr.net/gh/visgl/deck.gl-data@f530d039269d28b5570113946f809e29d31a8242/examples/trips/trips-v7.json',
      ],
    },
    copy: {
      zh: ['纽约出租车轨迹光点图', '在美国州界和纽约五区边界上，用 10 万个光点勾勒行车网络，叠加 996 条原始出租车轨迹及同路线的错时回放，共 10,000 条。'],
      en: ['New York taxi trails', 'Draw 100,000 route points over U.S. state and New York City borough boundaries. Animate 10,000 tracks using 996 original trips and staggered replays of the same routes.'],
    },
  },
  {
    id: 'scene-nyc-taxi-buildings', category: 'scene', size: [800, 500], background: '#0a1020',
    topic: { zh: '3D 场景', en: '3D scenes' },
    data: {
      sources: [
        ['deck.gl Trips example data', 'https://github.com/visgl/deck.gl-data/tree/master/examples/trips'],
        ['OpenFreeMap building tiles', 'https://openfreemap.org/'],
        ['Overture Maps building footprints for the zoomed-out view', 'https://docs.overturemaps.org/guides/buildings/'],
      ],
      files: [
        'https://cdn.jsdelivr.net/gh/visgl/deck.gl-data@f530d039269d28b5570113946f809e29d31a8242/examples/trips/trips-v7.json',
        'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr',
      ],
    },
    copy: {
      zh: ['纽约出租车与 3D 楼群', '随地图加载纽约和新泽西两岸的 3D 楼宇，在城市路网上播放 10,000 条出租车轨迹，包含 996 条原始轨迹和同路线的错时回放。'],
      en: ['NYC taxi trails and 3D buildings', 'Load 3D building tiles across New York and the New Jersey waterfront and animate 10,000 taxi tracks through the streets using 996 original trips and staggered replays.'],
    },
  },
  {
    id: 'scene-world-river-glow', category: 'layer', size: [800, 500], background: '#071520',
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    data: { sources: [naturalEarth], files: ['/world-land.geojson', ['rivers.geojson', 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson']] },
    copy: {
      zh: ['全球河网', '用 Natural Earth 河流中心线绘制全球河网，放大可查看各地河流的走向。'],
      en: ['Global river networks', 'Explore global river networks drawn from Natural Earth centerlines. Zoom in to follow individual rivers.'],
    },
  },
  {
    id: 'scene-china-migration-glow', category: 'scene', size: [800, 500], background: '#030d20',
    attribution: tiandituAttribution,
    topic: { zh: '动态地图', en: 'Animated maps' },
    data: {
      sources: [
        ['Original CSV', 'https://gw.alipayobjects.com/os/rmsportal/UEXQMifxtkQlYfChpPwT.txt'],
        tiandituDistrictSource,
        tiandituDistrictFiles.province,
      ],
      files: [['china-city-migration.csv', 'https://mdn.alipayobjects.com/afts/file/kZ6rRIMR3ZIAAAAAXMAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['城市迁徙弧线图', '用原版弧线地图的 6,780 条记录绘制蓝色迁徙路线。线路越密集越亮，主要迁出路线用带拖尾的飞线表示。'],
      en: ['City migration arcs', 'Explore 6,780 records from the original L7 arc map. Overlapping blue arcs brighten dense corridors, and moving trails trace major outbound routes.'],
    },
  },
  {
    id: 'scene-world-population-bubbles', category: 'layer', size: [800, 500], background: '#0a1620',
    topic: { zh: '散点', en: 'Points' },
    data: { sources: [['GeoNames · Cities (CC BY 4.0)', 'https://www.geonames.org/'], naturalEarth], files: [['cities.geojson', 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr'], '/world-land.geojson'] },
    copy: {
      zh: ['全球城市人口气泡图', '用气泡大小和颜色对比 GeoNames 样本中的城市人口。放大可显示更多城市和人口标注，点击气泡可查看完整人口数。'],
      en: ['World city population bubbles', 'Compare city populations from GeoNames by bubble size and color. Zoom in to see more cities and labels, or select a bubble for the exact population.'],
    },
  },
  {
    id: 'point-major-airports', category: 'layer', size: [800, 500], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '散点', en: 'Points' },
    data: { sources: [naturalEarth, openFreeMap], files: [['airports.geojson', 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr']] },
    copy: {
      zh: ['欧洲机场分布', '按 Natural Earth 的制图等级标出欧洲代表性机场，点击查看名称和代码。'],
      en: ['European airports', 'Compare selected airports by Natural Earth map scale rank. Select a marker for its name and code.'],
    },
  },
  {
    id: 'polygon-lakes', category: 'layer', size: [800, 500], background: '#e9f1ea',
    requiresAMap: true,
    topic: { zh: '面与掩膜', en: 'Polygons and masks' },
    data: {
      sources: [naturalEarth, openFreeMap],
      files: [['great-lakes.geojson', 'https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['北美五大湖', '用多边形描绘五大湖的水面范围和岸线，点击湖面查看名称。'],
      en: ['North American Great Lakes', 'Compare the five lakes by their mapped shorelines. Select a lake for its name.'],
    },
  },
  ...additionalExamples,
  {
    id: 'floor-plan', category: 'basemap', size: [800, 500], background: '#141928',
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    data: {
      sources: [['Data notes', '/example-data/README.md']],
      files: [['indoor-floor.geojson', 'https://mdn.alipayobjects.com/afts/file/Ww_LRqERahoAAAAAQGAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['展馆室内地图', '用本地米制坐标绘制室内平面图，并标注展区。'],
      en: ['Indoor exhibition map', 'Draw an exhibition floor plan in local meters and label its spaces.'],
    },
  },
  {
    id: 'indoor-hysan-place', category: 'basemap', size: [800, 500], background: '#141928',
    attribution: '© <a href="https://portal.csdi.gov.hk/" target="_blank" rel="noopener">Hong Kong Lands Department CSDI</a>',
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    data: {
      sources: [['Data notes', '/example-data/README.md']],
      files: [['hysan-units.geojson', '/example-data/hysan-units.geojson'], ['hysan-amenities.geojson', '/example-data/hysan-amenities.geojson'], ['hysan-occupants.geojson', '/example-data/hysan-occupants.geojson']],
    },
    copy: {
      zh: ['香港商场室内地图', '用香港地政总署三维室内图数据渲染希慎广场四个楼层，可切换楼层查看商铺与设施。'],
      en: ['Hong Kong mall indoor map', 'Render four floors of Hysan Place from Hong Kong Lands Department 3D indoor data, with floor switching for shops and amenities.'],
    },
  },
  {
    id: 'xyz', category: 'basemap', size: [780, 480],
    background: '#121416',
    copy: {
      zh: ['XYZ 栅格底图', '在纽约的街道底图上拖动和缩放，观察不同层级的瓦片加载。'],
      en: ['XYZ raster basemap', 'Pan and zoom the streets of New York to see how tiles load at different levels.'],
    },
  },
  {
    id: 'arcs', category: 'layer', size: [800, 520],
    background: '#101422',
    requiresAMap: true,
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    copy: {
      zh: ['大圆航线', '以不同颜色绘制上海与各地城市之间的测地线。'],
      en: ['Great-circle routes', 'Draw color-coded geodesic routes from Shanghai to cities around the world.'],
    },
  },
  {
    id: 'geoarrow', category: 'data', size: [800, 495],
    background: '#101923',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['GeoJSON 转 GeoArrow', '将 GeoJSON 转为列式数据，并按字段数值设置点的半径。'],
      en: ['GeoJSON to GeoArrow', 'Convert GeoJSON into columnar data and size points by a numeric property.'],
    },
  },
  {
    id: 'density', category: 'layer', size: [800, 476],
    background: '#101c21',
    requiresAMap: true,
    topic: { zh: '热力图', en: 'Heatmaps' },
    copy: {
      zh: ['城市人口热力图', '以人口为权重，展示 Natural Earth 城市的分布。'],
      en: ['City population heatmap', 'Map Natural Earth cities with a population-weighted heatmap.'],
    },
  },
];

export const exampleCopy = {
  zh: {
    galleryTitle: '交互式地图可视化示例',
    intro: '浏览 AntV L7 的交互式地图示例，涵盖行政地图、三维地形、热力图、瓦片图层和地图组件，可在线预览并复制可运行的 JavaScript 代码。',
    runOnline: '在线运行',
    filters: '示例分类',
    categories: { all: '全部', scene: '场景地图', data: '数据', basemap: '底图', layer: '图层', component: '组件' },
    back: '全部示例',
    sources: '数据来源',
    data: '数据来源与下载',
    dataHelp: '以 / 开头的本地文件需要按所示路径放入项目的 public 目录。',
    switcher: '切换示例',
    showCode: '显示代码',
    hideCode: '隐藏代码',
    run: '运行',
    reset: '恢复原例',
    copy: '复制代码',
    copied: '代码已复制',
    manualCopy: '代码已选中，请使用快捷键复制。',
    editing: '已修改，点击「运行」查看效果。',
    loading: '正在加载地图…',
    loaded: '预览已载入',
    error: '运行失败',
    amapRunnerUnavailable: '无法连接高德示例的独立预览页。',
  },
  en: {
    galleryTitle: 'Interactive Map Examples',
    intro: 'Explore interactive AntV L7 maps for 3D terrain, heatmaps, vector tiles, and map controls. Preview each example and copy runnable JavaScript.',
    runOnline: 'Run online',
    filters: 'Example categories',
    categories: { all: 'All', scene: 'Map scenes', data: 'Data', basemap: 'Basemaps', layer: 'Layers', component: 'Components' },
    back: 'All examples',
    sources: 'Data sources',
    data: 'Data sources and downloads',
    dataHelp: 'Save local files whose paths start with / at the shown paths in your project’s public directory.',
    switcher: 'Switch example',
    showCode: 'Show code',
    hideCode: 'Hide code',
    run: 'Run',
    reset: 'Restore original',
    copy: 'Copy code',
    copied: 'Code copied',
    manualCopy: 'Code selected. Use your keyboard shortcut to copy.',
    editing: 'Code changed. Select Run to preview it.',
    loading: 'Loading the map…',
    loaded: 'Preview loaded',
    error: 'Could not run the example',
    amapRunnerUnavailable: 'Could not connect to the isolated AMap preview.',
  },
};

// @ts-check

const openFreeMapAttribution = '<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>';

/** @satisfies {NonNullable<import('./examples.mjs').Example['data']>} */
const gfsTemperatureData = {
  sources: [['NOAA GFS 0.25°', 'https://registry.opendata.aws/noaa-gfs-bdp-pds/']],
  files: [['gfs-t2m-20261216-12z-cog.tif', 'https://mdn.alipayobjects.com/afts/file/WRSuTI-00I4AAAAAgCAAAAgAetugAQFr/original']],
  note: {
    zh: '数据为 2026 年 12 月 16 日 12:00 UTC 的全球 2 米气温分析场。原始 GRIB2 转为 0.25° 的 WGS84 分块 GeoTIFF，温度由开尔文换算为 °C。',
    en: 'Global 2 m temperature analysis for December 16, 2026 at 12:00 UTC. The original GRIB2 was converted to a tiled 0.25° WGS84 GeoTIFF with temperatures in °C.',
  },
};

/** @satisfies {NonNullable<import('./examples.mjs').Example['data']>} */
const drawHeartArrowData = {
  sources: [['AMap JS API', 'https://lbs.amap.com/api/javascript-api-v2/summary']],
  files: ['/example-data/draw-heart-arrow.geojson'],
  note: {
    zh: '一箭穿心为手工绘制的示意图形，使用与高德底图一致的 GCJ-02 坐标。',
    en: 'The heart and arrow are hand-drawn sample features in GCJ-02 coordinates to match the AMap basemap.',
  },
};

/** @satisfies {NonNullable<import('./examples.mjs').Example['data']>} */
const nycStationData = {
  sources: [
    ['MTA Subway Stations and Complexes', 'https://data.ny.gov/Transportation/MTA-Subway-Stations-and-Complexes/5f5g-n3cz'],
    ['NYC borough boundaries · Department of City Planning', 'https://www.arcgis.com/home/item.html?id=b453651e5be94d7f954cbf1642bdf6ef'],
  ],
  files: ['/example-data/nyc-station-complexes.geojson', '/example-data/nyc-borough-boundaries.geojson'],
  note: {
    zh: '纽约地铁和斯塔滕岛铁路共 445 个站点，换乘站按站点群合并为一个点。',
    en: 'The 445 points cover the New York City subway and Staten Island Railway. Each transfer complex counts once.',
  },
};

/** @type {import('./examples.mjs').Example[]} */
export const additionalExamples = [
  {
    id: 'amap-basic', category: 'basemap', size: [800, 480], background: '#dcecf3',
    requiresAMap: true,
    topic: { zh: '高德地图', en: 'AMap' },
    copy: {
      zh: ['高德街道底图', '浏览上海的街道与地标，使用 L7 控件缩放地图。'],
      en: ['AMap streets', 'Explore the streets and landmarks of Shanghai with L7 zoom controls.'],
    },
  },
  {
    id: 'amap-dark-blue', category: 'basemap', size: [800, 480], background: '#0b1a34',
    requiresAMap: true,
    topic: { zh: '高德地图', en: 'AMap' },
    copy: {
      zh: ['高德深蓝底图', '在杭州西湖一带使用深蓝地图样式。'],
      en: ['AMap dark blue', 'Switch to the dark blue style around Hangzhou’s West Lake.'],
    },
  },
  {
    id: 'amap-whitesmoke', category: 'basemap', size: [800, 480], background: '#edf2f1',
    requiresAMap: true,
    topic: { zh: '高德地图', en: 'AMap' },
    copy: {
      zh: ['高德浅色底图', '用浅色地图样式浏览深圳湾的海岸线、道路与地名。'],
      en: ['AMap whitesmoke', 'Explore the coastline, roads, and place names around Shenzhen Bay in the whitesmoke style.'],
    },
  },
  {
    id: 'tianditu-sdk', category: 'basemap', size: [800, 480], background: '#e9f5f4',
    requiresSameOrigin: true,
    topic: { zh: '天地图', en: 'Tianditu' },
    copy: {
      zh: ['天地图 JavaScript API · 北京中轴线', '在天地图 SDK 实例上叠加故宫范围、中轴线与地标，点击地标查看名称。'],
      en: ['Beijing’s Central Axis on the Tianditu SDK', 'Overlay the Forbidden City footprint, Central Axis, and clickable landmarks on a Tianditu SDK map.'],
    },
  },
  {
    id: 'tianditu-vector', category: 'basemap', size: [800, 480], background: '#e9f5f4',
    topic: { zh: '天地图', en: 'Tianditu' },
    attribution: '© <a href="https://www.tianditu.gov.cn/" target="_blank" rel="noopener">天地图</a>',
    copy: {
      zh: ['天地图矢量底图', '加载天地图矢量瓦片与配套注记，叠加 L7 城市散点。'],
      en: ['Tianditu vector basemap', 'Overlay L7 city markers on Tianditu vector tiles and labels.'],
    },
  },
  {
    id: 'tianditu-terrain', category: 'basemap', size: [800, 480], background: '#dde9f1',
    topic: { zh: '天地图', en: 'Tianditu' },
    attribution: '© <a href="https://www.tianditu.gov.cn/" target="_blank" rel="noopener">天地图</a>',
    copy: {
      zh: ['天地图地形底图', '使用地形瓦片和注记查看城市与山脉的相对位置。'],
      en: ['Tianditu terrain basemap', 'Locate cities relative to mountain ranges with terrain tiles and labels.'],
    },
  },
  {
    id: 'baidu-basic', category: 'basemap', size: [800, 480], background: '#eaecef',
    requiresSameOrigin: true,
    topic: { zh: '百度地图', en: 'Baidu Maps' },
    copy: {
      zh: ['百度地图 · 北京中轴线', '沿中轴线从景山看到永定门，叠加地标、文字标注和故宫范围示意。'],
      en: ['Beijing’s Central Axis on Baidu Maps', 'Follow the Central Axis from Jingshan to Yongdingmen with labeled landmarks and a simplified Forbidden City footprint.'],
    },
  },
  {
    id: 'tencent-basic', category: 'basemap', size: [800, 480], background: '#e9f3ed',
    requiresSameOrigin: true,
    topic: { zh: '腾讯地图', en: 'Tencent Maps' },
    copy: {
      zh: ['腾讯地图 · 西湖双堤', '沿苏堤和白堤查看西湖两岸的景点，用颜色区分两条堤线。'],
      en: ['West Lake’s causeways on Tencent Maps', 'Follow the Su and Bai causeways past labeled landmarks in Hangzhou’s West Lake.'],
    },
  },
  {
    id: 'google-maps-basic', category: 'basemap', size: [800, 480], background: '#203a40',
    requiresSameOrigin: true,
    topic: { zh: 'Google 地图', en: 'Google Maps' },
    data: { sources: [['National Park Service · Fort Point', 'https://www.nps.gov/fopo/planyourvisit/directions.htm']] },
    copy: {
      zh: ['Google 地图 · 金门海峡', '在卫星影像上查看金门大桥与南岸滨水步道，两段路线在南桥头相接。'],
      en: ['Golden Gate on Google Maps', 'Trace the bridge and southern waterfront on satellite imagery, where the two paths meet at the south bridgehead.'],
    },
  },
  {
    id: 'maplibre-basic', category: 'basemap', size: [800, 480], background: '#e8f4f5',
    topic: { zh: 'MapLibre', en: 'MapLibre' },
    copy: {
      zh: ['MapLibre 矢量底图', '在 OpenFreeMap Liberty 街道地图上叠加 L7 城市点。'],
      en: ['MapLibre vector basemap', 'Overlay L7 city markers on the OpenFreeMap Liberty street map.'],
    },
  },
  {
    id: 'maplibre-terrain-style', category: 'basemap', size: [800, 480], background: '#c4e2ee',
    topic: { zh: 'MapLibre', en: 'MapLibre' },
    copy: {
      zh: ['MapLibre 浅色风格', '在五大湖区域使用 OpenFreeMap Positron 浅色底图。'],
      en: ['MapLibre light style', 'Explore the Great Lakes on the OpenFreeMap Positron basemap.'],
    },
  },
  {
    id: 'mapbox-streets', category: 'basemap', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: 'Mapbox', en: 'Mapbox' },
    copy: {
      zh: ['Mapbox 街道底图', '使用公开 Token 加载 Mapbox 街道样式，并接入 L7 控件。'],
      en: ['Mapbox streets basemap', 'Use a public token to load Mapbox streets and attach L7 controls.'],
    },
  },
  {
    id: 'mapbox-satellite', category: 'basemap', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: 'Mapbox', en: 'Mapbox' },
    copy: {
      zh: ['Mapbox 卫星街道底图', '使用公开 Token 加载 Mapbox 卫星街道样式，并接入 L7 控件。'],
      en: ['Mapbox satellite streets basemap', 'Use a public token to load Mapbox satellite streets and attach L7 controls.'],
    },
  },
  {
    id: 'basemap-none', category: 'basemap', size: [800, 480], background: '#142339',
    topic: { zh: '独立视图', en: 'Standalone view' },
    copy: {
      zh: ['无底图模式', '使用 type: none 在独立墨卡托视图中绘制港口点。'],
      en: ['No basemap', 'Plot port locations in a standalone Mercator view with type: none.'],
    },
  },
  {
    id: 'camera-fit-bounds', category: 'basemap', size: [760, 520], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '相机', en: 'Camera' },
    copy: {
      zh: ['定位五大湖', '点击 Great Lakes，将五大湖完整纳入视野。'],
      en: ['Fit the Great Lakes', 'Select Great Lakes to fit the lake system inside the viewport.'],
    },
  },
  {
    id: 'camera-bookmarks', category: 'basemap', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '相机', en: 'Camera' },
    copy: {
      zh: ['欧洲城市书签', '点击按钮切换里斯本、巴黎和罗马。'],
      en: ['European city bookmarks', 'Switch the camera among Lisbon, Paris and Rome.'],
    },
  },
  {
    id: 'camera-orientation', category: 'basemap', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '相机', en: 'Camera' },
    copy: {
      zh: ['港口方位与俯仰', '用按钮切换旧金山湾的俯视与倾斜视图。'],
      en: ['Harbor orientation', 'Switch between a top-down and tilted view of San Francisco Bay.'],
    },
  },
  {
    id: 'camera-zoom', category: 'basemap', size: [800, 480], background: '#e9f2f2',
    requiresAMap: true,
    topic: { zh: '相机', en: 'Camera' },
    copy: {
      zh: ['跨比例尺查看美国城市', '一键在全国视图和都市尺度之间切换。'],
      en: ['Zoom across US cities', 'Jump between a national view and a metro-scale view.'],
    },
  },
  {
    id: 'camera-coordinate-readout', category: 'basemap', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    copy: {
      zh: ['鼠标经纬度', '移动光标，将屏幕像素反算为经纬度。'],
      en: ['Pointer coordinates', 'Move the pointer to read the longitude and latitude under it.'],
    },
  },
  {
    id: 'camera-screen-projection', category: 'basemap', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    copy: {
      zh: ['定位屏幕像素', '点按钮将巴黎经纬度投影为相对画布像素。'],
      en: ['Project a location', 'Select Paris to project its longitude and latitude into pixels relative to the map.'],
    },
  },
  {
    id: 'camera-globe-cities', category: 'basemap', size: [800, 480], background: '#0a1526',
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    attribution: '© <a href="https://www.shipxy.com/" target="_blank" rel="noopener">船讯网 shipxy</a>',
    copy: {
      zh: ['海图底图上的美国州界', '浏览美国州界和城市线路，点击 ↘ 从球面地图飞到芝加哥的平面地图。'],
      en: ['U.S. state boundaries on the globe', 'Explore state boundaries and the city route, or select ↘ to fly from the globe to Chicago in Mercator.'],
    },
  },
  {
    id: 'camera-planar-distance', category: 'basemap', size: [800, 480], background: '#111728',
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    copy: {
      zh: ['本地米制视图', '在真实室内平面图上，用比例尺查看本地坐标的实际距离。'],
      en: ['Local metric view', 'Read real distances on an indoor floor plan with a local metric scale bar.'],
    },
  },
  {
    id: 'camera-responsive', category: 'basemap', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '相机', en: 'Camera' },
    copy: {
      zh: ['响应容器尺寸', '点击 Resize 改变容器宽度，查看画布自动适配。'],
      en: ['Responsive map sizes', 'Select Resize to change the container width and see the map canvas follow.'],
    },
  },
  {
    id: 'camera-dateline', category: 'basemap', size: [800, 480], background: '#102828',
    topic: { zh: '视图与坐标', en: 'Views and coordinates' },
    copy: {
      zh: ['日期变更线环绕', '在太平洋拖动，观察跨越经度边界的城市点。'],
      en: ['Wrap the date line', 'Pan over the Pacific and watch cities wrap across the longitude boundary.'],
    },
  },
  {
    id: 'geojson-url', category: 'data', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: 'GeoJSON', en: 'GeoJSON' },
    copy: {
      zh: ['加载公开 GeoJSON', '将港口 GeoJSON 的地址直接交给点图层。'],
      en: ['Load GeoJSON from a URL', 'Pass the Natural Earth port GeoJSON URL directly to a point layer.'],
    },
  },
  {
    id: 'geojson-inline', category: 'data', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: 'GeoJSON', en: 'GeoJSON' },
    copy: {
      zh: ['内联港口数据', '用一份内联 FeatureCollection 描绘北海的三个港口。'],
      en: ['Inline port GeoJSON', 'Plot three North Sea ports from an inline FeatureCollection.'],
    },
  },
  {
    id: 'geojson-multiline', category: 'data', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: 'GeoJSON', en: 'GeoJSON' },
    copy: {
      zh: ['合并河流支线', '将多条河道合并成一个 MultiLineString 要素。'],
      en: ['Merge river lines', 'Combine Natural Earth river paths into one MultiLineString feature.'],
    },
  },
  {
    id: 'geojson-feature-filter', category: 'data', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: 'GeoJSON', en: 'GeoJSON' },
    copy: {
      zh: ['筛选百万级城市', '根据人口字段筛选 500 万人以上的城市。'],
      en: ['Filter major cities', 'Filter Natural Earth cities to those with more than five million people.'],
    },
  },
  {
    id: 'geojson-bounds', category: 'data', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: 'GeoJSON', en: 'GeoJSON' },
    copy: {
      zh: ['根据点数据计算视野', '从北海港口坐标计算包围盒，再用 fitBounds 定位。'],
      en: ['Fit selected data', 'Compute bounds from North Sea ports and use fitBounds to frame them.'],
    },
  },
  {
    id: 'csv-city-population', category: 'data', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['CSV 城市人口', '将 CSV 的经纬度和人口列转换为可用于地图的要素。'],
      en: ['City population from CSV', 'Turn coordinates and population from a numeric CSV into point features.'],
    },
  },
  {
    id: 'json-row-data', category: 'data', size: [800, 480], background: '#121d32',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['JSON 行数据', '把独立经纬度字段和建筑高度从 JSON 行映射到柱图。'],
      en: ['JSON rows to GeoJSON', 'Convert JSON rows with longitude, latitude and elevation into map columns.'],
    },
  },
  {
    id: 'arrow-urban-labels', category: 'data', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['列式城市标注', '将城市要素转为列式表，在文字图层中读取名称字段。'],
      en: ['City labels from GeoArrow', 'Convert cities to a GeoArrow table and read the names in a text layer.'],
    },
  },
  {
    id: 'arrow-reuse-table', category: 'data', size: [800, 480], background: '#210f25',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['共享 GeoArrow 表', '同一张列式表同时供点和标签图层使用。'],
      en: ['Reuse a GeoArrow table', 'Reuse one GeoArrow table for the markers and text labels.'],
    },
  },
  {
    id: 'layer-spec-restore', category: 'data', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['从 JSON 恢复图层配置', '加载包含数据源和比例尺的 JSON 配置，并交给 addLayer。'],
      en: ['Load a layer specification from JSON', 'Load a JSON layer specification containing a data source and a scale, then pass it to addLayer.'],
    },
  },
  {
    id: 'layer-spec-roundtrip', category: 'data', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '表格与列式数据', en: 'Tables and columnar data' },
    copy: {
      zh: ['序列化图层样式', '用 JSON 对颜色和大小的声明式映射进行往返转换。'],
      en: ['Round-trip a layer style', 'Serialize and restore declarative color and size mappings with JSON.'],
    },
  },
  {
    id: 'analysis-station-buffer', category: 'data', size: [800, 480], background: '#0b1c30',
    topic: { zh: '空间分析', en: 'Spatial analysis' },
    data: nycStationData,
    copy: {
      zh: ['站点缓冲区', '用 buffer 绘制纽约轨道交通站点周边 500 米的直线距离范围。切换半径观察缓冲区重叠，悬停查看站名。'],
      en: ['Station buffers', 'Use buffer to draw a 500 m straight-line radius around each station. Change the radius to compare overlaps or hover over a station for its name.'],
    },
  },
  {
    id: 'analysis-stations-within', category: 'data', size: [800, 480], background: '#101e32',
    topic: { zh: '空间分析', en: 'Spatial analysis' },
    data: nycStationData,
    copy: {
      zh: ['按行政区统计站点', '用 summarizeWithin 统计纽约各区边界内的轨道交通站点。颜色越亮，站点越多。悬停查看各区数量。'],
      en: ['Stations by borough', 'Use summarizeWithin to count stations inside each New York City borough. Brighter areas have more stations. Hover for exact counts.'],
    },
  },
  {
    id: 'mvt-source-layers', category: 'data', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    attribution: openFreeMapAttribution,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    copy: {
      zh: ['共享 MVT 数据源', '从同一个 OpenFreeMap 矢量瓦片源绘制湖泊、水道外框和水道内线。'],
      en: ['Share an MVT source', 'Draw lakes, river casings, and river lines from one OpenFreeMap vector tile source.'],
    },
  },
  {
    id: 'mvt-point-features', category: 'data', size: [800, 480], background: '#111728',
    requiresAMap: true,
    attribution: openFreeMapAttribution,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    copy: {
      zh: ['MVT 点要素', '读取 OpenFreeMap 矢量瓦片中的城市点并分配颜色。'],
      en: ['Points from vector tiles', 'Read OpenFreeMap city points from vector tiles and color them.'],
    },
  },
  {
    id: 'bitmap-georeference', category: 'data', size: [800, 480], background: '#162f3a',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    copy: {
      zh: ['影像四至范围', '将阿尔卑斯山阴影影像贴在给定的经纬度边界上。'],
      en: ['Georeference an image', 'Place the Alps shaded relief image using its geographic bounds.'],
    },
  },
  {
    id: 'cog-file', category: 'data', size: [800, 480], background: '#142831',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    copy: {
      zh: ['读取 WGS84 COG', '直接加载带地理参考的阿尔卑斯山 RGB 影像。'],
      en: ['Load a WGS84 COG', 'Load a georeferenced RGB image of the Alps directly from a COG.'],
    },
  },
  {
    id: 'scene-china-aqi-glow', category: 'data', size: [800, 480], background: '#0a1026',
    requiresAMap: true,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    data: {
      sources: [
        ['China National Environmental Monitoring Network hourly AQI (via quotsoft.net)', 'https://quotsoft.net/air/'],
      ],
      files: [['china-aqi.geojson', 'https://mdn.alipayobjects.com/afts/file/348KQKsKuXgAAAAAQrAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['全国空气质量热力图', '在二维高德底图上展示 314 个城市的小时 AQI 热力分布。'],
      en: ['China AQI heatmap', 'Hourly AQI from 314 cities shown as a heatmap on a 2D AMap basemap.'],
    },
  },
  {
    id: 'temperature-grid', category: 'data', size: [800, 575], background: '#0b1220',
    topic: { zh: '栅格数据', en: 'Raster data' },
    attribution: 'Temperature: NOAA GFS · Borders: Standard Map Service',
    data: {
      ...gfsTemperatureData,
      sources: [...gfsTemperatureData.sources, ['Standard Map Service', 'https://bzdt.ch.mnr.gov.cn/']],
      files: [...gfsTemperatureData.files, ['World administrative boundaries', 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['全球气温格网', '在地球上渲染 NOAA GFS 2026-12-16 12Z 轮次的全球 2 米气温。点击地球读取最近的 0.25° 格点气温（°C）。'],
      en: ['Global temperature grid', 'Global 2 m temperature on a globe from the NOAA GFS 2026-12-16 12Z cycle. Click the globe to read the nearest 0.25° cell in °C.'],
    },
  },
  {
    id: 'raster-night-lights', category: 'data', size: [800, 480], background: '#050a18',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    data: {
      sources: [
        ['Harvard Dataverse · Global NPP-VIIRS-like nighttime lights', 'https://doi.org/10.7910/DVN/YGIVCD'],
      ],
      files: [['night-lights-2024-cog.tif', 'https://mdn.alipayobjects.com/afts/file/TeNcRIMn6dMAAAAAYIAAAAgAetugAQFr/original']],
      note: {
        zh: '将基于 2024 年 NPP-VIIRS-like V2 的着色夜光图提取红波段，转换为 WGS84 分块 GeoTIFF。像元值表示相对亮度。',
        en: 'The red channel of the colored 2024 NPP-VIIRS-like V2 image was converted to a tiled WGS84 GeoTIFF. Pixel values represent relative brightness.',
      },
    },
    copy: {
      zh: ['2024 全球夜光 GeoTIFF', '把 2024 年夜光影像转成带地理参考的 GeoTIFF，用 COG 图层叠加在暗色底图上，城市灯光一目了然。'],
      en: ['2024 global night lights GeoTIFF', 'Georeferenced GeoTIFF of the 2024 nighttime lights, drawn by the COG layer over a dark basemap.'],
    },
  },
  {
    id: 'raster-population', category: 'data', size: [800, 480], background: '#0d1420',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    data: {
      sources: [
        ['WorldPop · China 2020 population', 'https://www.worldpop.org/'],
      ],
      files: [['china-pop-2020-2km.tif', 'https://mdn.alipayobjects.com/afts/file/ffeoRKh6R8IAAAAAgCAAAAgAetugAQFr/original']],
      note: {
        zh: 'WorldPop 2020 年中国人口密度估计由约 1 公里重采样至约 2 公里。像元值单位为人/km²，WGS84 栅格在高德底图上按 GCJ-02 坐标对齐。',
        en: 'The WorldPop 2020 China population density estimates were resampled from about 1 km to 2 km. Values are in people/km². The WGS84 raster is aligned to AMap’s GCJ-02 coordinates.',
      },
    },
    copy: {
      zh: ['中国人口密度栅格', 'WorldPop 2020 年中国人口栅格重采样至约 2 公里，按人口密度着色，点击读取格点密度。'],
      en: ['China population raster', 'WorldPop 2020 China 1 km population grid (resampled to 2 km), shaded by density. Click to read the cell value.'],
    },
  },
  {
    id: 'raster-temperature', category: 'data', size: [800, 480], background: '#101826',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    data: gfsTemperatureData,
    copy: {
      zh: ['GFS 0.25° 气温格点', 'GFS 2026-12-16 12Z 轮次的全球 2 米气温（0.25° 网格，单位 °C），点击地图读取最近格点温度。'],
      en: ['GFS 0.25° temperature grid', 'Global 2 m temperature from the GFS 2026-12-16 12Z cycle (0.25° grid, °C). Click the map to read the nearest cell.'],
    },
  },
  {
    id: 'raster-ndvi', category: 'data', size: [800, 480], background: '#182623',
    topic: { zh: '栅格数据', en: 'Raster data' },
    requiresAMap: true,
    data: {
      sources: [
        ['Sentinel Hub · NDVI', 'https://custom-scripts.sentinel-hub.com/custom-scripts/sentinel-2/ndvi/'],
        ['AMap JS API', 'https://lbs.amap.com/api/jsapi-v2/documentation'],
      ],
      files: [['landsat-8-vegetation.tif', 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr']],
      note: {
        zh: '将 Landsat 8 影像裁片以最近邻重采样为 256 × 218 的 WGS84 GeoTIFF，保留第 3、4、5 波段的原始整数值，分别对应绿光、红光和近红外。',
        en: 'The Landsat 8 crop was resampled by nearest neighbor to a 256 × 218 WGS84 GeoTIFF. It retains the original digital numbers for bands 3, 4, and 5 (green, red, and near infrared).',
      },
    },
    copy: {
      zh: ['Landsat 植被指数与像元查询', '在高德卫星底图上切换 NDVI、NDWI 或波段差值，点击影像查看行列、波段原值和运算结果。'],
      en: ['Landsat vegetation index and pixel query', 'Switch between NDVI, NDWI, and a band difference over AMap satellite imagery. Click the image to inspect the cell, source bands, and result.'],
    },
  },
  {
    id: 'dem-grid', category: 'data', size: [800, 480], background: '#14242a',
    requiresAMap: true,
    topic: { zh: '栅格数据', en: 'Raster data' },
    copy: {
      zh: ['读取高程数值网格', '从规则网格读取高程，并创建可旋转的三维地表。'],
      en: ['Read an elevation grid', 'Load a regular elevation grid into a rotatable 3D surface.'],
    },
  },
  {
    id: 'dem-geotiff', category: 'data', size: [800, 480], background: '#152927',
    topic: { zh: '栅格数据', en: 'Raster data' },
    attribution: 'Copernicus DEM GLO-30 · Imagery © Esri',
    data: {
      sources: [['Copernicus DEM GLO-30', 'https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM']],
      files: [['Guilin–Yangshuo DEM (WGS84 COG)', 'https://mdn.alipayobjects.com/dituhuiservice/afts/file/2okqSLN_lr8AAAAAgHAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['桂林–阳朔地形晕渲', '在线读取桂林–阳朔 COG 的第一波段，在同一张地图上切换三维地形和俯视晕渲。'],
      en: ['Guilin–Yangshuo shaded relief', 'Read the first band of the Guilin–Yangshuo COG and switch between oblique terrain and overhead shaded relief on one map.'],
    },
  },
  {
    id: 'model-binary-gltf', category: 'data', size: [800, 480], background: '#132938',
    requiresAMap: true,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    copy: {
      zh: ['加载 GLB 模型', '加载 Khronos 的 Avocado 样本，并将模型锚定到坐标。'],
      en: ['Load a binary glTF model', 'Load the Khronos Avocado sample and anchor the model to geographic coordinates.'],
    },
  },
  {
    id: 'model-shanghai-lujiazui', category: 'data', size: [800, 480], background: '#0d1522', requiresSameOrigin: true,
    requiresAMap: true,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    copy: {
      zh: ['陆家嘴城市模型', '将上海陆家嘴沙盒模型对齐到真实坐标，叠加在暗色底图上。'],
      en: ['Lujiazui city model', 'Georeference a sandbox model of Lujiazui, Shanghai over a dark basemap.'],
    },
  },
  {
    id: 'point-cloud-ply', category: 'data', size: [800, 480], background: '#111929',
    requiresAMap: true,
    topic: { zh: '专用数据格式', en: 'Specialized formats' },
    copy: {
      zh: ['加载高程点云 PLY', '读取从阿尔卑斯山高程采样得到的 RGB 点云。'],
      en: ['Load an elevation point cloud from PLY', 'Load a colored point cloud sampled from real Alpine elevations.'],
    },
  },
  {
    id: 'point-coastal-ports', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '散点', en: 'Points' },
    copy: {
      zh: ['欧洲港口散点', '在海岸线上展示 Natural Earth 港口位置。'],
      en: ['European ports', 'Plot Natural Earth port locations along Europe’s coastline.'],
    },
  },
  {
    id: 'point-quake-magnitude', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '散点', en: 'Points' },
    copy: {
      zh: ['地震震级散点', '用散点面积表达美国西海岸的地震震级。'],
      en: ['Earthquake magnitude', 'Scale circle area by earthquake magnitude along the US West Coast.'],
    },
  },
  {
    id: 'line-river-rank', category: 'layer', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    copy: {
      zh: ['北美河流等级', '用河流等级驱动线宽，区分干流和支流。'],
      en: ['North American river hierarchy', 'Drive line widths from Natural Earth ranks to separate larger rivers from smaller tributaries.'],
    },
  },
  {
    id: 'line-beijing-subway-dash', category: 'layer', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    data: {
      sources: [
        ['AMap JS API', 'https://lbs.amap.com/api/javascript-api-v2/summary'],
      ],
    },
    copy: {
      zh: ['北京地铁虚线', '按线路名称为历史地铁数据着色。缩放地图，观察虚线跨折点延续，并保持 5 像素线段和 5 像素间隔。'],
      en: ['Dashed Beijing subway lines', 'Color historical subway routes by name. Zoom in to see 5-pixel dashes and gaps continue through bends.'],
    },
  },
  {
    id: 'arc-pacific', category: 'layer', size: [800, 480], background: '#0a1222',
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    copy: {
      zh: ['跨太平洋大圆弧', '连接东京羽田和环太平洋机场，比较球面最短路径。'],
      en: ['Pacific great circles', 'Connect Haneda to Pacific Rim airports along great circles.'],
    },
  },
  {
    id: 'arc-atlantic', category: 'layer', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '线与弧线', en: 'Lines and arcs' },
    copy: {
      zh: ['跨大西洋机场连线', '在墨卡托视图中查看伦敦希思罗出发的大圆弧。'],
      en: ['North Atlantic airport links', 'See great circles from London Heathrow in a Mercator view.'],
    },
  },
  {
    id: 'polygon-us-density', category: 'layer', size: [800, 480], background: '#272139',
    requiresAMap: true,
    topic: { zh: '面与掩膜', en: 'Polygons and masks' },
    copy: {
      zh: ['美国州人口密度', '使用自定义阈值区分美国各州的人口密度。'],
      en: ['US population density', 'Use custom breaks to map US state population-density classes.'],
    },
  },
  {
    id: 'mask-california', category: 'layer', size: [800, 480], background: '#13283a',
    aliases: ['mask-exclude-lakes', 'mask-spotlight'],
    topic: { zh: '面与掩膜', en: 'Polygons and masks' },
    attribution: 'NASA EOSDIS GIBS · Leaflet',
    data: {
      sources: [
        ['NASA GIBS Blue Marble', 'https://www.earthdata.nasa.gov/data/projects/gibs'],
        ['Leaflet choropleth tutorial', 'https://leafletjs.com/examples/choropleth/'],
      ],
      files: [['us-states.geojson', 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['按加州州界裁剪卫星影像', '用加州州界作为掩膜，只显示州内的卫星影像。关闭裁剪可查看完整影像。'],
      en: ['Clip satellite imagery to California', 'Use the state boundary to mask satellite imagery. Turn clipping off to see the full image.'],
    },
  },
  {
    id: 'icon-airport-symbols', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['机场剪影图标', '在欧洲主要机场位置放置飞机图标。'],
      en: ['Airport symbols', 'Place plane silhouettes at major European airports.'],
    },
  },
  {
    id: 'icon-airport-atlas', category: 'layer', size: [800, 480], background: '#142a31',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['机场图标图集', '根据机场等级从同一张图集选择标记。'],
      en: ['Airport sprite atlas', 'Choose a marker from a single sprite atlas using airport rank.'],
    },
  },
  {
    id: 'icon-text-airports', category: 'layer', size: [800, 480], background: '#e8f0f5',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['机场图标与代码', '图标和机场代码成组避让，优先保留主要机场。单击图标或文字查看机场名称。'],
      en: ['Airport icons and codes', 'Place icons and airport codes together, giving major airports priority. Click an icon or label to see the airport name.'],
    },
  },
  {
    id: 'text-capital-labels', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['欧洲首都标注', '筛选首都并读取名称字段，用文字图层标注。'],
      en: ['European capital labels', 'Filter capital cities and label them with their names.'],
    },
  },
  {
    id: 'text-population-labels', category: 'layer', size: [800, 480], background: '#162926',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['按人口调整字号', '让人口较多城市以更大的字显示。'],
      en: ['Population-sized labels', 'Give cities with greater populations larger type.'],
    },
  },
  {
    id: 'text-river-labels', category: 'layer', size: [800, 480], background: '#122c3c',
    topic: { zh: '图标与文字', en: 'Icons and text' },
    attribution: 'Natural Earth',
    data: {
      sources: [['Natural Earth', 'https://www.naturalearthdata.com/downloads/']],
      files: ['/example-data/mississippi-river-network.geojson', '/world-land.geojson'],
    },
    copy: {
      zh: ['沿河流标注名称', '在密西西比河及其支流上沿河道排布名称。缩放地图可观察短河段和重叠标签自动隐藏。'],
      en: ['Label rivers along their paths', 'Place names along the Mississippi and its tributaries. Zoom to see labels on short segments or overlapping paths drop out.'],
    },
  },
  {
    id: 'text-airport-codes', category: 'layer', size: [800, 480], background: '#e9f2f2',
    requiresAMap: true,
    topic: { zh: '图标与文字', en: 'Icons and text' },
    copy: {
      zh: ['机场三字代码', '在主要机场位置标出 IATA 三字代码。'],
      en: ['Airport codes', 'Label major airport locations with their three-letter IATA codes.'],
    },
  },
  {
    id: 'heatmap-quake-frequency', category: 'layer', size: [800, 480], background: '#0c1e32',
    aliases: ['heatmap-quake-weight'],
    topic: { zh: '热力图', en: 'Heatmaps' },
    attribution: 'USGS · Natural Earth',
    data: {
      sources: [
        ['USGS earthquake catalog', 'https://earthquake.usgs.gov/earthquakes/search/'],
        ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'],
      ],
      files: [['earthquakes.geojson', 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr'], '/world-land.geojson'],
    },
    copy: {
      zh: ['阿拉斯加地震热力对比', '用同一色带比较事件计数与震级加权。计数时每次地震权重为 1，加权时为震级除以 3。'],
      en: ['Compare Alaska earthquake heatmaps', 'Compare event counts and magnitude weighting with the same color ramp. Counting gives each event a weight of 1. Magnitude weighting divides magnitude by 3.'],
    },
  },
  {
    id: 'heatmap-basic', category: 'layer', size: [800, 480], background: '#0a1226',
    topic: { zh: '热力图', en: 'Heatmaps' },
    attribution: 'Earthquakes: USGS · Borders: Standard Map Service',
    data: {
      sources: [
        ['USGS earthquake catalog', 'https://earthquake.usgs.gov/earthquakes/search/'],
        ['Standard Map Service', 'https://bzdt.ch.mnr.gov.cn/'],
      ],
      files: [
        ['earthquakes.geojson', 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr'],
        ['World administrative boundaries', 'https://mdn.alipayobjects.com/afts/file/SNcxQr2D4FIAAAAAgDAAAAgAetugAQFr'],
      ],
    },
    copy: {
      zh: ['全球地震热力图', '以震级为权重的平滑渐变热力图，铺在球面上观察地震活跃带。'],
      en: ['Global earthquake heatmap', 'A smooth gradient heatmap weighted by magnitude, draped on the globe to reveal seismic belts.'],
    },
  },
  {
    id: 'heatmap-grid-3d', category: 'layer', size: [800, 480], background: '#0a1020',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    data: {
      sources: [
        ['NYC taxi trip tracks', 'https://www1.nyc.gov/site/tlc/about/tlc-trip-record-data.page'],
      ],
      files: [['nyc-trips.geojson', 'https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['纽约出租车轨迹计数柱', '把纽约出租车轨迹聚合到方格中，颜色和柱高都随数量变化。点击柱体查看该网格的轨迹数。'],
      en: ['NYC taxi trip-count columns', 'Bin NYC taxi tracks into square cells where color and column height both follow the count. Click a column to see its trip count.'],
    },
  },
  {
    id: 'grid-ports', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '空间聚合', en: 'Spatial aggregation' },
    copy: {
      zh: ['沿海港口方格', '用色阶展示每格的港口数。点击方格查看具体数量。'],
      en: ['Coastal port grid', 'Color square cells by port count. Click a cell to see its count.'],
    },
  },
  {
    id: 'grid-city-population', category: 'layer', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '空间聚合', en: 'Spatial aggregation' },
    copy: {
      zh: ['方格汇总城市人口', '按方格汇总城市人口。点击方格查看该格的城市人口合计。'],
      en: ['City population by grid cell', 'Sum city populations within each grid cell. Click a cell to see its total.'],
    },
  },
  {
    id: 'hexbin-earthquakes', category: 'layer', size: [800, 480], background: '#0c1e32',
    aliases: ['heatmap-hexagon', 'hexbin-airports'],
    topic: { zh: '空间聚合', en: 'Spatial aggregation' },
    attribution: 'USGS · Natural Earth',
    data: {
      sources: [
        ['USGS earthquake catalog', 'https://earthquake.usgs.gov/earthquakes/search/'],
        ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'],
      ],
      files: [['earthquakes.geojson', 'https://mdn.alipayobjects.com/afts/file/DudiSZh6nzwAAAAAWnAAAAgAetugAQFr'], '/world-land.geojson'],
    },
    copy: {
      zh: ['地震六边形聚合', '切换阿拉斯加和西太平洋两个区域，以不同大小的六边形网格汇总事件，使用同一色阶读出每格数量。'],
      en: ['Earthquakes by hexagon', 'Switch between Alaska and the western Pacific to compare two grid sizes. Both views use the same color scale for earthquake counts.'],
    },
  },
  {
    id: 'cluster-airports', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '空间聚合', en: 'Spatial aggregation' },
    copy: {
      zh: ['机场点聚合', '缩放地图，观察邻近机场合并和拆分。'],
      en: ['Airport clusters', 'Zoom to see nearby airports merge into and split out of clusters.'],
    },
  },
  {
    id: 's2-san-francisco', category: 'layer', size: [800, 480], background: '#d8e9ed',
    topic: { zh: 'S2 格网', en: 'S2 cells' },
    attribution: 'deck.gl sample data · Natural Earth',
    data: {
      sources: [
        ['deck.gl S2Layer', 'https://deck.gl/docs/api-reference/geo-layers/s2-layer'],
        ['Natural Earth 1:10m land', 'https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/'],
      ],
      files: ['/example-data/sf-s2cells.json', '/example-data/sf-bay-land.geojson'],
    },
    copy: {
      zh: ['旧金山 S2 格网挤出', '使用 deck.gl 的旧金山 S2 样本，以颜色和高度显示示例指标。数值仅供演示，不代表实际统计。'],
      en: ['Extruded S2 cells in San Francisco', 'Use color and height to compare values in the deck.gl San Francisco S2 sample. Values are illustrative, not measured statistics.'],
    },
  },
  {
    id: 's2-earthquakes', category: 'layer', size: [800, 480], background: '#101b1b',
    topic: { zh: 'S2 格网', en: 'S2 cells' },
    attribution: 'USGS Earthquake Catalog · Natural Earth',
    data: {
      sources: [
        ['USGS Earthquake Catalog', 'https://earthquake.usgs.gov/data/'],
        ['Natural Earth 1:110m land', 'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/'],
      ],
      files: ['/example-data/usgs-earthquakes-s2.json', '/world-land.geojson'],
    },
    copy: {
      zh: ['球面 S2 地震格网', '在地球上查看预聚合到 S2 第 5 级格网的 USGS 地震记录。颜色表示格内地震次数，拾取可查看最大震级。'],
      en: ['Earthquakes by S2 cell on the globe', 'Explore USGS earthquakes pre-aggregated into level-5 S2 cells. Color shows the event count; hover a cell for its maximum magnitude.'],
    },
  },
  {
    id: 'cluster-quake-count', category: 'layer', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '空间聚合', en: 'Spatial aggregation' },
    copy: {
      zh: ['可点击的地震聚合', '点击聚合点查看该簇的地震数量。'],
      en: ['Clickable earthquake clusters', 'Click a cluster to read the number of earthquake events it contains.'],
    },
  },
  {
    id: 'column-building-heights', category: 'layer', size: [800, 480], background: '#14283f',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    copy: {
      zh: ['纽约建筑高度柱图', '在楼宇中心绘制高度柱，比较曼哈顿天际线。'],
      en: ['NYC building height columns', 'Compare the Manhattan skyline using columns at building centers.'],
    },
  },
  {
    id: 'column-earthquake-depth', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    copy: {
      zh: ['阿拉斯加地震深度柱', '柱高表示震源深度，颜色表示震级。'],
      en: ['Alaska earthquake depth columns', 'Use column height for focal depth and color for magnitude.'],
    },
  },
  {
    id: 'polygon-extrusion-toggle', category: 'layer', size: [800, 480], background: '#221b29',
    aliases: ['polygon-extruded-buildings'],
    topic: { zh: '3D 场景', en: '3D scenes' },
    attribution: 'Overture Maps Foundation · NYC Department of City Planning',
    data: {
      sources: [['Overture Maps Foundation', 'https://overturemaps.org/'], ['NYC borough boundaries', 'https://www.arcgis.com/home/item.html?id=b453651e5be94d7f954cbf1642bdf6ef']],
      files: [['Manhattan building footprints and heights', 'https://mdn.alipayobjects.com/afts/file/1cEsQbgo4WIAAAAAgDAAAAgAetugAQFr'], '/example-data/nyc-borough-boundaries.geojson'],
    },
    copy: {
      zh: ['曼哈顿建筑平面与挤出', '切换平面轮廓与按楼高挤出的建筑，两个视图用同一色阶表示真实楼高。'],
      en: ['Manhattan footprints and extrusions', 'Switch between flat footprints and extruded buildings. Both views use the same color scale for recorded heights.'],
    },
  },
  {
    id: 'terrain-elevation-scale', category: 'layer', size: [800, 480], background: '#152a34',
    requiresAMap: true,
    topic: { zh: '地形', en: 'Terrain' },
    copy: {
      zh: ['地形高程倍率', '在自然高程和夸张高程间切换，观察山脊形态。'],
      en: ['Terrain elevation scale', 'Switch between natural and exaggerated elevation to study ridgelines.'],
    },
  },
  {
    id: 'model-airport-aircraft', category: 'layer', size: [760, 680], background: '#13293f',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    copy: {
      zh: ['机场上的飞机模型', '按米制比例把波音 747 模型锚定到上海浦东国际机场。'],
      en: ['Aircraft model at an airport', 'Anchor a Boeing 747 model scaled in meters at Shanghai Pudong International Airport.'],
    },
  },
  {
    id: 'model-rotation', category: 'layer', size: [740, 640], background: '#192735',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    copy: {
      zh: ['调整三维模型方位', '用地图按钮更改模型方位，查看同一模型的不同角度。'],
      en: ['Rotate a 3D model', 'Change a model’s heading with map buttons to see it from different angles.'],
    },
  },
  {
    id: 'point-cloud-lod', category: 'layer', size: [800, 480], background: '#19172e',
    requiresAMap: true,
    topic: { zh: '3D 场景', en: '3D scenes' },
    copy: {
      zh: ['按距离调节点云细节', '开启分块 LOD，用按钮对比不同观察距离。'],
      en: ['Point cloud level of detail', 'Enable chunk-based level of detail and compare near and far views.'],
    },
  },
  {
    id: 'bitmap-opacity', category: 'layer', size: [800, 480], background: '#111d2f',
    requiresAMap: true,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    copy: {
      zh: ['调整影像透明度', '以同一份山体阴影影像对比全层和半透明叠加。'],
      en: ['Adjust image opacity', 'Compare a solid relief image against a translucent overlay.'],
    },
  },
  {
    id: 'raster-tile-overzoom', category: 'layer', size: [800, 480], background: '#172536',
    requiresAMap: true,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    copy: {
      zh: ['栅格瓦片超采样', '把单张 z=0 世界瓦片放大，观察源瓦片与显示缩放的关系。'],
      en: ['Raster tile overzoom', 'Zoom past the source zoom of a single z=0 world tile.'],
    },
  },
  {
    id: 'raster-tile-wmts', category: 'layer', size: [800, 480], background: '#102838',
    attribution: '<a href="https://nasa-gibs.github.io/gibs-api-docs/" target="_blank" rel="noopener">NASA GIBS</a>',
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    data: { sources: [['NASA GIBS · Blue Marble', 'https://nasa-gibs.github.io/gibs-api-docs/access-basics/']] },
    copy: {
      zh: ['WMTS 栅格瓦片', '将 XYZ 坐标映射到 WMTS GetTile 参数，加载 NASA GIBS 的 Blue Marble 影像。'],
      en: ['WMTS raster tiles', 'Map XYZ coordinates to WMTS GetTile parameters to display NASA Blue Marble imagery from GIBS.'],
    },
  },
  {
    id: 'mvt-hydrography-style', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    attribution: openFreeMapAttribution,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    copy: {
      zh: ['矢量瓦片水系样式', '分别为矢量瓦片中的河流和湖泊设置线宽与填充。'],
      en: ['Style vector-tile hydrography', 'Set separate stroke widths and fills for rivers and lakes from vector tiles.'],
    },
  },
  {
    id: 'mvt-city-picking', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    attribution: openFreeMapAttribution,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    copy: {
      zh: ['拾取矢量瓦片城市', '悬停城市点查看名称，点击选中，再点一次取消选择。'],
      en: ['Pick cities in vector tiles', 'Hover a city to see its name. Click to select it, then click again to clear the selection.'],
    },
  },
  {
    id: 'cog-overlay', category: 'layer', size: [800, 480], background: '#241b26',
    requiresAMap: true,
    topic: { zh: '影像与瓦片', en: 'Imagery and tiles' },
    copy: {
      zh: ['COG 山体阴影叠加', '在独立地图上半透明叠加阿尔卑斯山的 COG 阴影影像。'],
      en: ['COG shaded relief overlay', 'Overlay a translucent COG of shaded relief on a standalone map.'],
    },
  },
  {
    id: 'trips-taxi-replay', category: 'layer', size: [780, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '动画', en: 'Animation' },
    copy: {
      zh: ['纽约出租车回放', '在高德深色底图上播放 10,000 条出租车轨迹，包含 996 条原始轨迹及同路线的错时回放。暖色和冷色尾迹区分运营方。'],
      en: ['NYC taxi playback', 'Replay 10,000 taxi tracks on a dark AMap basemap using 996 original trips and staggered replays of the same routes. Warm and cool trails distinguish vendors.'],
    },
  },
  {
    id: 'trips-scrubber', category: 'layer', size: [800, 480], background: '#1c1b2a',
    aliases: ['layer-class-trips'],
    topic: { zh: '动画', en: 'Animation' },
    attribution: 'NYC Department of City Planning · deck.gl sample trips',
    data: {
      sources: [['deck.gl sample trips', 'https://github.com/visgl/deck.gl-data/tree/master/examples/trips'], ['NYC borough boundaries', 'https://www.arcgis.com/home/item.html?id=b453651e5be94d7f954cbf1642bdf6ef']],
      files: [['Sampled NYC routes', 'https://mdn.alipayobjects.com/afts/file/3Q6PQoaMyZcAAAAAXmAAAAgAetugAQFr'], '/example-data/nyc-borough-boundaries.geojson'],
    },
    copy: {
      zh: ['出租车轨迹时间节点与播放', '切换到第 9 或第 20 分钟冻结轨迹，也可以循环播放同一组 GeoArrow 轨迹。'],
      en: ['Scrub and replay taxi tracks', 'Freeze the tracks at 9 or 20 minutes, or loop through the same GeoArrow trajectories.'],
    },
  },
  {
    id: 'wind-global', category: 'layer', size: [800, 480], background: '#101a2c',
    aliases: ['wind-atlantic', 'wind-pacific'],
    topic: { zh: '动画', en: 'Animation' },
    attribution: '10 m wind: NOAA / NCEP (via Leaflet Velocity) · Land: Natural Earth',
    data: {
      sources: [
        ['Leaflet Velocity · NCEP global wind sample', 'https://github.com/onaci/leaflet-velocity/blob/master/demo/wind-global.json'],
        ['Natural Earth 1:110m land', 'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/'],
      ],
      files: [['Global 10 m wind snapshot (U/V grid JSON)', 'https://mdn.alipayobjects.com/afts/file/Br_GSpP08AkAAAAAa6AAAAgAetugAQFr']],
    },
    copy: {
      zh: ['全球粒子风场', '叠加全球 10 米风速着色与流动粒子。使用 NCEP 历史快照，可切换粒子与尾迹，并调整播放速度。'],
      en: ['Global wind particles', 'Explore a historical NCEP 10 m wind snapshot. Switch between particles and fading trails, and adjust the playback speed.'],
    },
  },
  {
    id: 'style-linear-depth', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['连续色表示震源深度', '在浅源与深源地震之间连续映射颜色。'],
      en: ['Linear focal-depth colors', 'Interpolate colors continuously between shallow and deep earthquakes.'],
    },
  },
  {
    id: 'style-sqrt-population', category: 'layer', size: [800, 480], background: '#172535',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['按人口比例绘制气泡', '对人口取平方根映射半径，使气泡面积反映人口。'],
      en: ['Population-proportional circles', 'Map population to radius with a square-root scale so circle area reflects population.'],
    },
  },
  {
    id: 'style-log-population', category: 'layer', size: [800, 480], background: '#251d30',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['城市人口对数比例尺', '压缩人口跨度，让小城市与超大城市同时可读。'],
      en: ['Log-scaled city populations', 'Compress the population range so small and very large cities remain visible.'],
    },
  },
  {
    id: 'style-ordinal-continent', category: 'layer', size: [800, 480], background: '#172233',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['大洲分类设色', '用有序类别色表区分国家所在的大洲。'],
      en: ['Categorical continents', 'Color countries by continent using an explicit categorical palette.'],
    },
  },
  {
    id: 'style-field-fallback', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['缺少代码时显示备用标签', '机场代码为空时改用占位符，让缺失值可见。'],
      en: ['Airport label fallbacks', 'Show a placeholder where a major airport has no IATA code.'],
    },
  },
  {
    id: 'style-function-capitals', category: 'layer', size: [800, 480], background: '#142238',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['用函数突出首都', '根据首都标记和人口字段，自定义颜色与大小。'],
      en: ['Highlight capitals with an accessor', 'Use capital status and population in JavaScript accessors for color and size.'],
    },
  },
  {
    id: 'style-threshold-magnitude', category: 'layer', size: [800, 480], background: '#172135',
    requiresAMap: true,
    topic: { zh: '数据驱动样式', en: 'Data-driven styling' },
    copy: {
      zh: ['按震级阈值设色', '使用两个明确的震级分界应用三档颜色。'],
      en: ['Earthquake magnitude thresholds', 'Use two explicit magnitude cutoffs to apply three colors.'],
    },
  },
  {
    id: 'pick-airport-click', category: 'layer', size: [760, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    copy: {
      zh: ['点击查询机场', '点击任一主要机场，查看名称和 IATA 代码。'],
      en: ['Click an airport', 'Click a major airport to see its name and IATA code.'],
    },
  },
  {
    id: 'pick-manual', category: 'layer', size: [760, 510], background: '#102828',
    requiresAMap: true,
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    copy: {
      zh: ['手动拾取湖泊', '浏览全球 3,000 个湖泊，双击水面，通过 map.pick 查询湖泊名称。'],
      en: ['Pick a lake manually', 'Explore 3,000 lakes worldwide. Double-click the water to look up a lake with map.pick.'],
    },
  },
  {
    id: 'layer-data-filter', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    copy: {
      zh: ['按震级替换图层数据', '用 setData 切换全部震源和 3 级以上地震。'],
      en: ['Filter a layer by magnitude', 'Use setData to switch between all events and earthquakes of magnitude 3 or above.'],
    },
  },
  {
    id: 'layer-visibility', category: 'layer', size: [800, 480], background: '#e0edf2',
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    attribution: 'Natural Earth',
    data: {
      sources: [
        ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'],
        ['Leaflet · Layers Control', 'https://leafletjs.com/examples/layers-control/'],
      ],
      files: ['/example-data/great-lakes-hydrography.geojson', '/world-land.geojson'],
    },
    copy: {
      zh: ['切换五大湖水系图层显隐', '分别开关五大湖及周边河流，对比湖面与河网。'],
      en: ['Toggle Great Lakes overlays', 'Toggle lakes and rivers independently to compare the Great Lakes with the surrounding river network.'],
    },
  },
  {
    id: 'layer-order-zoom', category: 'layer', size: [800, 480], background: '#e7f1f5',
    requiresAMap: true,
    topic: { zh: '图层管理', en: 'Layer management' },
    data: {
      sources: [
        ['OpenLayers · Layer Z-Index', 'https://openlayers.org/en/latest/examples/layer-z-index.html'],
        ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'],
        ['Leaflet · Choropleth', 'https://leafletjs.com/examples/choropleth/'],
      ],
      files: ['/world-land.geojson', ['great-lakes.geojson', 'https://mdn.alipayobjects.com/afts/file/TdqSTKNXaZgAAAAARnAAAAgAetugAQFr'], ['us-states.geojson', 'https://mdn.alipayobjects.com/afts/file/8R98T7u2TpoAAAAARXAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['五大湖图层排序与缩放显隐', '用 Swap 交换湖面和州界图层的叠放顺序。切换到 4 或 5 级，观察湖面从 5 级起显示。'],
      en: ['Great Lakes layer order and zoom visibility', 'Use Swap to change whether lakes or states are drawn on top. Switch between zoom 4 and 5 to see lakes appear from zoom 5.'],
    },
  },
  {
    id: 'layer-lifecycle', category: 'layer', size: [800, 480], background: '#111728',
    requiresAMap: true,
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    copy: {
      zh: ['添加与移除机场图层', '通过 getLayer 查询图层，在同一按钮中切换添加与移除。'],
      en: ['Add and remove an airport layer', 'Query a layer by ID and use one button to add or remove it.'],
    },
  },
  {
    id: 'layer-update-color', category: 'layer', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '拾取与更新', en: 'Picking and updates' },
    copy: {
      zh: ['实时更新图层颜色', '保留港口数据，用 updateLayer 更换颜色与半径。'],
      en: ['Update layer colors', 'Keep the port data and use updateLayer to change color and radius.'],
    },
  },
  {
    id: 'layer-class-point', category: 'layer', size: [800, 480], background: '#0c2334',
    topic: { zh: '散点', en: 'Points' },
    attribution: 'GeoNames · Natural Earth',
    data: {
      sources: [['GeoNames', 'https://www.geonames.org/'], ['Natural Earth', 'https://www.naturalearthdata.com/downloads/']],
      files: [['City locations and populations', 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr'], '/world-land.geojson'],
    },
    copy: {
      zh: ['GeoArrow 城市人口图', '从 GeoArrow 表绘制欧洲及周边的首都与百万人口城市，用点大小表示人口，悬停查看城市信息。'],
      en: ['City populations with GeoArrow', 'Plot capitals and cities of at least one million around Europe from a GeoArrow table. Size the circles by population and hover for city details.'],
    },
  },
  {
    id: 'draw-basic', category: 'component', size: [800, 480], background: '#e8f1f3',
    requiresAMap: true,
    topic: { zh: '地图绘制', en: 'Map drawing' },
    data: drawHeartArrowData,
    copy: {
      zh: ['交互绘制与测量', '用工具栏绘制点、线、面、矩形和圆，支持点击或拖拽创建、节点上限与连续绘制，实时显示距离、面积和 GeoJSON 状态。'],
      en: ['Interactive drawing and measurement', 'Draw points, lines, polygons, rectangles, and circles from the toolbar with click or drag creation, vertex limits, and continuous drawing, plus live distance, area, and GeoJSON state.'],
    },
  },
  {
    id: 'draw-editing', category: 'component', size: [800, 480], background: '#e8f1f3',
    requiresAMap: true,
    topic: { zh: '地图绘制', en: 'Map drawing' },
    data: drawHeartArrowData,
    copy: {
      zh: ['编辑已有图形', '导入 MultiPoint、MultiLineString 和 MultiPolygon，拖拽图形与节点、中点插点、右键删点；Shift 多选与框选，撤销重做与快捷键。'],
      en: ['Editing existing shapes', 'Import MultiPoint, MultiLineString, and MultiPolygon, drag features and vertices, insert or delete vertices, with Shift multi-select, box selection, undo, redo, and shortcuts.'],
    },
  },
  {
    id: 'draw-programmatic', category: 'component', size: [800, 480], background: '#e8f1f3',
    requiresAMap: true,
    topic: { zh: '地图绘制', en: 'Map drawing' },
    data: drawHeartArrowData,
    copy: {
      zh: ['编程式绘制与高级控制', '隐藏工具栏，通过 API 绘制并导出 GeoJSON；演示吸附、可绘制范围围栏、圆边数和图形数量上限。'],
      en: ['Programmatic drawing and advanced control', 'Hide the toolbar, draw and export GeoJSON through the API, with snapping, a drawable bounds fence, circle steps, and feature limits.'],
    },
  },
  {
    id: 'map-export-png', category: 'component', size: [800, 480], background: '#e6eff6',
    requiresAMap: true,
    topic: { zh: '地图工具', en: 'Map tools' },
    allowDownloads: true,
    data: {
      sources: [
        ['OpenLayers · Map Export', 'https://openlayers.org/en/latest/examples/export-map.html'],
        ['Natural Earth', 'https://www.naturalearthdata.com/downloads/'],
      ],
      files: ['/world-land.geojson', ['rivers.geojson', 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_10m_rivers_lake_centerlines.geojson'], ['airports.geojson', 'https://mdn.alipayobjects.com/afts/file/Bf0PTbEDb7EAAAAAgBAAAAgAetugAQFr']],
    },
    copy: {
      zh: ['导出欧洲机场地图', '拖动或缩放地图，点击 PNG 下载当前视图。图片包含高德底图和 L7 机场图层。'],
      en: ['Export a map of European airports', 'Pan or zoom the map, then click PNG to download the current view with the AMap basemap and L7 airport layer.'],
    },
  },
  {
    id: 'control-zoom', category: 'component', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['缩放按钮', '在港口地图上添加默认的放大、缩小按钮。'],
      en: ['Zoom controls', 'Add default zoom buttons to a port map.'],
    },
  },
  {
    id: 'control-reset', category: 'component', size: [800, 480], background: '#0b1527',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['恢复初始视角', '拖动或缩放杭州西湖地图后点击重置，返回初始视角。'],
      en: ['Reset the initial view', 'Pan or zoom the map of West Lake in Hangzhou, then reset it to the initial camera.'],
    },
  },
  {
    id: 'control-vertical-groups', category: 'component', size: [800, 480], background: '#151d2d',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['分组垂直控件', '把缩放和重置划分成两个垂直按钮组。'],
      en: ['Vertical control groups', 'Put zoom and reset actions into two button groups on the map’s side.'],
    },
  },
  {
    id: 'control-custom-position', category: 'component', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['自定义跳转按钮', '点击图钉按钮，定位到伦敦并调整缩放。'],
      en: ['Custom location button', 'Select the pin button to jump to London at a closer zoom.'],
    },
  },
  {
    id: 'control-update-position', category: 'component', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['动态移动控件', '切换控件的上下锚点，观察位置和间距。'],
      en: ['Move a toolbar', 'Switch the toolbar between top and bottom anchors.'],
    },
  },
  {
    id: 'popup-landmark', category: 'component', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '弹窗', en: 'Popups' },
    copy: {
      zh: ['地标弹窗', '让地标弹窗在拖拽和缩放时跟随经纬度。'],
      en: ['Landmark popup', 'Keep a landmark popup anchored to its coordinates while panning and zooming.'],
    },
  },
  {
    id: 'popup-dom-content', category: 'component', size: [800, 480], background: '#132638',
    requiresAMap: true,
    topic: { zh: '弹窗', en: 'Popups' },
    copy: {
      zh: ['信息卡片弹窗', '用 HTMLElement 构造一张含有标题与地点信息的卡片。'],
      en: ['Popup information card', 'Use an HTMLElement to compose a card with a heading and location details.'],
    },
  },
  {
    id: 'popup-switch-places', category: 'component', size: [800, 480], background: '#1c2337',
    requiresAMap: true,
    topic: { zh: '弹窗', en: 'Popups' },
    copy: {
      zh: ['重复使用同一弹窗', '通过 updateComponent 在罗马和雅典之间移动弹窗。'],
      en: ['Move a reusable popup', 'Use updateComponent to move one popup between Rome and Athens.'],
    },
  },
  {
    id: 'popup-close-reopen', category: 'component', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '弹窗', en: 'Popups' },
    copy: {
      zh: ['关闭后重新显示弹窗', '关闭弹窗后，用地图按钮将它恢复到原位置。'],
      en: ['Reopen a closed popup', 'Close the popup and use a map button to restore it at the same point.'],
    },
  },
  {
    id: 'popup-globe-visibility', category: 'component', size: [800, 480], background: '#0b1524',
    topic: { zh: '弹窗', en: 'Popups' },
    copy: {
      zh: ['球面背后的弹窗', '旋转地球，观察地点转到球面背后时弹窗隐藏。'],
      en: ['Globe popup visibility', 'Rotate the globe to see a popup disappear as its landmark moves behind the globe.'],
    },
  },
  {
    id: 'marker-pickup', category: 'component', size: [800, 481], background: '#bcdbe8',
    topic: { zh: '点位标记', en: 'Markers' },
    data: { sources: [['Natural Earth', 'https://www.naturalearthdata.com/']], files: ['/world-land.geojson'] },
    copy: {
      zh: ['拖动上车点', '拖动绿色上车点，或点击其他图钉查看坐标。示例使用五种内置图标；点位为模拟数据，陆地边界来自 Natural Earth。'],
      en: ['Draggable pickup point', 'Drag the green pickup pin or select another pin for its coordinates. Five built-in icons mark sample locations; land boundaries are from Natural Earth.'],
    },
  },
  {
    id: 'marker-globe', category: 'component', size: [800, 481], background: '#0b1524',
    topic: { zh: '点位标记', en: 'Markers' },
    data: { sources: [['Natural Earth', 'https://www.naturalearthdata.com/']], files: ['/world-land.geojson'] },
    copy: {
      zh: ['地球上的城市标记', '拖动自定义城市标签，或旋转地球查看背面隐藏效果。陆地边界来自 Natural Earth。'],
      en: ['City markers on the globe', 'Drag custom city labels or rotate the globe to see them disappear behind it. Land boundaries are from Natural Earth.'],
    },
  },
  {
    id: 'scale-metric', category: 'component', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '比例尺', en: 'Scale bars' },
    copy: {
      zh: ['公制比例尺', '拖动与缩放五大湖地图，比例尺自动切换米和千米。'],
      en: ['Metric scale bar', 'Pan and zoom the Great Lakes to see the scale update in meters and kilometers.'],
    },
  },
  {
    id: 'scale-dual-units', category: 'component', size: [800, 480], background: '#102828',
    requiresAMap: true,
    topic: { zh: '比例尺', en: 'Scale bars' },
    copy: {
      zh: ['公制与英制并排对照', '同一地图放置两个比例尺，比较海湾的千米和英里尺度。'],
      en: ['Metric and imperial scales', 'Compare distances in kilometers and miles with two scale bars on the same harbor map.'],
    },
  },
  {
    id: 'scale-vertical', category: 'component', size: [800, 480], background: '#101e30',
    requiresAMap: true,
    topic: { zh: '比例尺', en: 'Scale bars' },
    copy: {
      zh: ['垂直比例尺', '沿地图右边缘显示垂直距离刻度。'],
      en: ['Vertical scale bar', 'Show a vertical distance scale along the map’s right edge.'],
    },
  },
  {
    id: 'scale-switch-unit', category: 'component', size: [800, 480], background: '#131b2b',
    requiresAMap: true,
    topic: { zh: '比例尺', en: 'Scale bars' },
    copy: {
      zh: ['切换比例尺单位', '通过 updateComponent 在公制和英制之间切换。'],
      en: ['Switch scale units', 'Use updateComponent to switch the scale between metric and imperial.'],
    },
  },
  {
    id: 'component-lifecycle', category: 'component', size: [800, 480], background: '#142631',
    requiresAMap: true,
    topic: { zh: '地图控件', en: 'Map controls' },
    copy: {
      zh: ['添加与移除比例尺', '点击控件，使用 getComponent 查询比例尺并添加或移除。'],
      en: ['Add and remove a scale bar', 'Select a control to look up the scale by ID, then add or remove it.'],
    },
  },
];

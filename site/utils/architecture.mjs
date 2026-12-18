const archIcons = {
  map: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  components: '<path d="M4 5h16v11h-9l-4 4v-4H4V5Z"/><path d="M8 9h8m-8 3h5"/>',
  data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
  analysis: '<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9" stroke-dasharray="2 3"/>',
};

const archLabels = {
  zh: {
    app: '你的应用',
    appChips: 'React · Vue · AI 助手（Agent Skill · MCP）',
    toL7: '创建地图并添加图层',
    engine: 'L7 3.0',
    engineSub: '地理空间可视化引擎',
    map: 'Map',
    mapSub: '视图与相机',
    mapItems: '墨卡托 · 平面坐标 · 地球',
    layers: 'Layers',
    layersSub: '矢量、栅格与三维',
    layersItems: '散点 · 轨迹 · 地形',
    components: 'Components',
    componentsSub: '地图控件与信息展示',
    componentsItems: '控件 · 弹窗 · 比例尺',
    data: 'Data',
    dataSub: '文件、瓦片与数据表',
    dataItems: 'GeoJSON · MVT · COG',
    analysis: 'Analysis',
    analysisSub: '空间分析与处理',
    analysisItems: '缓冲区 · 裁剪 · 空间连接',
    toRender: 'WebGL 2 渲染',
    render: 'luma.gl',
    renderSub: 'GPU 渲染引擎',
    basemap: '底图 SDK（可选）',
    basemapChips: 'MapLibre · Mapbox · 高德 · 天地图 · 百度 · 腾讯 · Google',
    sync: '相机同步',
  },
  en: {
    app: 'Your application',
    appChips: 'React · Vue · AI assistants (Agent Skill · MCP)',
    toL7: 'Create a map and add layers',
    engine: 'L7 3.0',
    engineSub: 'Geospatial visualization engine',
    map: 'Map',
    mapSub: 'Views and camera',
    mapItems: 'Mercator · XY · Globe',
    layers: 'Layers',
    layersSub: 'Vector, raster and 3D',
    layersItems: 'Point · Trips · Terrain',
    components: 'Components',
    componentsSub: 'Map UI and controls',
    componentsItems: 'Control · Popup · Scale',
    data: 'Data',
    dataSub: 'Files, tiles and tables',
    dataItems: 'GeoJSON · MVT · COG',
    analysis: 'Analysis',
    analysisSub: 'Spatial operations',
    analysisItems: 'Buffer · Clip · Spatial join',
    toRender: 'WebGL 2 rendering',
    render: 'luma.gl',
    renderSub: 'GPU rendering engine',
    basemap: 'Basemap SDKs (optional)',
    basemapChips: 'MapLibre · Mapbox · AMap · Tianditu · Baidu · Tencent · Google',
    sync: 'Camera sync',
  },
};

/** @param {import('../content/navigation.mjs').Locale} locale */
export function architectureSvg(locale) {
  const t = archLabels[locale];
  const box = (x, y, w, h, attrs = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${attrs} />`;
  const arrow = (y1, y2) =>
    `<path d="M 480 ${y1} V ${y2} M 476 ${y2 - 5} L 480 ${y2} L 484 ${y2 - 5}" fill="none" stroke="var(--muted)" stroke-linecap="round" stroke-linejoin="round" />`;
  const text = (x, y, content, attrs = '') =>
    `<text x="${x}" y="${y}" ${attrs}>${content}</text>`;
  const module = (x, title, sub, items, icon) => `<g>
    ${box(x, 192, 152, 118, 'fill="var(--background)" stroke="var(--border)" stroke-width="1"')}
    <svg x="${x + 68}" y="204" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--architecture-icon, #77b09d)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>
    ${text(x + 76, 240, title, 'text-anchor="middle" fill="var(--text)" font-size="14" font-weight="550"')}
    ${text(x + 76, 261, sub, 'text-anchor="middle" fill="var(--muted)" font-size="12"')}
    <path d="M ${x + 16} 272 H ${x + 136}" stroke="var(--border)" stroke-width="0.75" />
    ${text(x + 76, 293, items, 'text-anchor="middle" fill="var(--muted)" font-size="12"')}
  </g>`;
  return `<svg viewBox="0 0 1000 600" role="img" aria-label="${t.engine} ${t.engineSub}" font-family="var(--font-body)">
    ${box(160, 16, 680, 76, 'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${text(180, 44, t.app, 'fill="var(--text)" font-size="14" font-weight="550"')}
    ${text(500, 72, t.appChips, 'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}
    ${arrow(92, 130)}
    ${text(494, 116, t.toL7, 'fill="var(--muted)" font-size="12"')}
    ${box(80, 134, 840, 204, 'fill="var(--architecture-tint, rgba(198, 221, 213, 0.06))" stroke="#4d8a76"')}
    ${text(104, 172, t.engine, 'fill="var(--text)" font-size="18" font-weight="550"')}
    ${text(188, 172, t.engineSub, 'fill="var(--muted)" font-size="12.5"')}
    ${module(100, t.map, t.mapSub, t.mapItems, archIcons.map)}
    ${module(262, t.data, t.dataSub, t.dataItems, archIcons.data)}
    ${module(424, t.layers, t.layersSub, t.layersItems, archIcons.layers)}
    ${module(586, t.analysis, t.analysisSub, t.analysisItems, archIcons.analysis)}
    ${module(748, t.components, t.componentsSub, t.componentsItems, archIcons.components)}
    ${arrow(338, 376)}
    ${text(494, 362, t.toRender, 'fill="var(--muted)" font-size="12"')}
    ${box(160, 380, 680, 64, 'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${text(180, 418, t.render, 'fill="var(--text)" font-size="14" font-weight="550"')}
    ${text(256, 418, t.renderSub, 'fill="var(--muted)" font-size="12.5"')}
    ${box(160, 496, 680, 76, 'fill="none" stroke="var(--border)" stroke-dasharray="4 4"')}
    ${text(180, 524, t.basemap, 'fill="var(--text)" font-size="14" font-weight="550"')}
    ${text(500, 552, t.basemapChips, 'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}
    <g fill="none" stroke="var(--muted)" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 920 236 H 952 V 534 H 846" stroke-dasharray="4 4" />
      <path d="M 852 530 L 846 534 L 852 538 M 925 232 L 920 236 L 925 240" />
    </g>
    <text transform="rotate(-90 966 385)" x="966" y="385" text-anchor="middle" fill="var(--muted)" font-size="12">${t.sync}</text>
  </svg>`;
}

import { copy, type Locale } from '../content';
import { quickstartHtml } from 'virtual:l7-home-quickstart';
import { href } from './header.mjs';

const formats = {
  GeoJSON: 'geojson',
  MVT: 'mvt',
  XYZ: 'xyz',
  COG: 'cog',
  glTF: 'gltf-glb',
  PLY: 'ply-las-laz',
  LAS: 'ply-las-laz',
  LAZ: 'ply-las-laz',
};

const archLabels = {
  zh: {
    app: '你的应用',
    appChips: 'React · Vue · AI 助手（Agent Skill · MCP）',
    toL7: '创建 Map · 添加图层',
    engine: 'L7 3.0',
    engineSub: '地理空间可视化引擎',
    map: 'Map',
    mapSub: '视图与相机',
    mapItems: 'none · globe 等 4 种',
    layers: 'Layers',
    layersSub: '图层',
    layersItems: '点 · 线 · 面 等 20+ 种',
    components: 'Components',
    componentsSub: '组件',
    componentsItems: '弹窗 · 图例 · 缩放',
    data: 'Data',
    dataSub: '数据源',
    dataItems: 'GeoJSON 等 10+ 种',
    analysis: 'Analysis',
    analysisSub: '空间分析',
    analysisItems: '缓冲区 · 聚类 等 20+ 种',
    toRender: 'WebGL 2 渲染',
    render: 'luma.gl',
    renderSub: 'WebGL 2 渲染引擎',
    basemap: '底图 SDK（可选）',
    basemapChips: 'MapLibre · Mapbox · 高德 · 天地图 · 百度 · 腾讯 · Google',
    sync: '相机同步',
  },
  en: {
    app: 'Your application',
    appChips: 'React · Vue · AI assistants (Agent Skill · MCP)',
    toL7: 'Create a Map · add layers',
    engine: 'L7 3.0',
    engineSub: 'Geospatial visualization engine',
    map: 'Map',
    mapSub: 'Views and camera',
    mapItems: 'none · globe · 4 total',
    layers: 'Layers',
    layersSub: 'Layers',
    layersItems: 'Point · line · 20+ types',
    components: 'Components',
    componentsSub: 'Components',
    componentsItems: 'Popup · legend · zoom',
    data: 'Data',
    dataSub: 'Data sources',
    dataItems: 'GeoJSON · 10+ formats',
    analysis: 'Analysis',
    analysisSub: 'Spatial analysis',
    analysisItems: 'Buffer · 20+ ops',
    toRender: 'WebGL 2 rendering',
    render: 'luma.gl',
    renderSub: 'WebGL 2 rendering engine',
    basemap: 'Basemap SDKs (optional)',
    basemapChips: 'MapLibre · Mapbox · AMap · Tianditu · Baidu · Tencent · Google',
    sync: 'Camera sync',
  },
} as const;

function architectureSvg(locale: Locale): string {
  const t = archLabels[locale];
  const box = (x: number, y: number, w: number, h: number, attrs = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ${attrs} />`;
  const arrow = (y1: number, y2: number) =>
    `<line x1="480" y1="${y1}" x2="480" y2="${y2 - 8}" stroke="var(--muted)" stroke-width="1.5" /><path d="M 474 ${y2 - 10} L 486 ${y2 - 10} L 480 ${y2}" fill="var(--muted)" />`;
  const text = (x: number, y: number, content: string, attrs = '') =>
    `<text x="${x}" y="${y}" ${attrs}>${content}</text>`;
  const module = (x: number, title: string, sub: string, items: string) =>
    `<g>${box(x, 192, 152, 158, 'fill="var(--background)" stroke="var(--border)" stroke-width="1"')}${text(x + 76, 226, title, 'text-anchor="middle" fill="var(--text)" font-size="16" font-weight="600"')}${text(x + 76, 250, sub, 'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}${text(x + 76, 284, items, 'text-anchor="middle" fill="var(--muted)" font-size="12"')}</g>`;
  return `<svg viewBox="0 0 1000 640" role="img" aria-label="${t.engine} ${t.engineSub}" font-family="var(--font-body)">
    ${box(160, 16, 680, 76, 'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${text(180, 44, t.app, 'fill="var(--text)" font-size="16" font-weight="600"')}
    ${text(500, 72, t.appChips, 'text-anchor="middle" fill="var(--muted)" font-size="13.5"')}
    ${arrow(92, 130)}
    ${text(494, 116, t.toL7, 'fill="var(--muted)" font-size="12.5"')}
    ${box(80, 134, 840, 244, 'fill="rgba(198, 221, 213, 0.06)" stroke="#4d8a76" stroke-width="1.5"')}
    ${text(104, 172, t.engine, 'fill="var(--text)" font-size="20" font-weight="600"')}
    ${text(196, 172, t.engineSub, 'fill="var(--muted)" font-size="13.5"')}
    ${module(100, t.map, t.mapSub, t.mapItems)}
    ${module(262, t.layers, t.layersSub, t.layersItems)}
    ${module(424, t.components, t.componentsSub, t.componentsItems)}
    ${module(586, t.data, t.dataSub, t.dataItems)}
    ${module(748, t.analysis, t.analysisSub, t.analysisItems)}
    ${arrow(378, 416)}
    ${text(494, 402, t.toRender, 'fill="var(--muted)" font-size="12.5"')}
    ${box(160, 420, 680, 64, 'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${text(180, 448, t.render, 'fill="var(--text)" font-size="16" font-weight="600"')}
    ${text(268, 448, t.renderSub, 'fill="var(--muted)" font-size="13.5"')}
    ${box(160, 536, 680, 76, 'fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 5"')}
    ${text(180, 564, t.basemap, 'fill="var(--text)" font-size="16" font-weight="600"')}
    ${text(500, 592, t.basemapChips, 'text-anchor="middle" fill="var(--muted)" font-size="13.5"')}
    <path d="M 920 256 H 952 V 574 H 848" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 5" />
    <path d="M 856 568 L 846 574 L 856 580" fill="none" stroke="var(--muted)" stroke-width="1.5" />
    <path d="M 926 250 L 920 256 L 926 262" fill="none" stroke="var(--muted)" stroke-width="1.5" />
    <text transform="rotate(-90 966 415)" x="966" y="415" text-anchor="middle" fill="var(--muted)" font-size="12.5">${t.sync}</text>
  </svg>`;
}

export function home(locale: Locale): string {
  const t = copy[locale];
  const docs = href(locale, 'documentation');
  const examples = href(locale, 'examples');
  const dataFormats = `${docs}data/formats/`;
  return `<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${t.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${href(locale, 'blog')}#v3"><span aria-hidden="true"></span>${t.release} <span aria-hidden="true">→</span></a>
        <h1 id="hero-title">
          <span class="hero-title-line" lang="en">
            <span class="hero-version">L7 3.0</span>
            <span class="hero-slogan">Bring Geospatial Data to Life</span>
          </span>
          <span>${t.tagline}</span>
        </h1>
        <p>${t.intro}</p>
        <div class="hero-actions">
          <a class="button primary" href="${examples}">${t.exploreExamples} <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="${docs}quickstart/">${t.quickstart} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    <section id="features" class="features container" aria-labelledby="features-title">
      <h2 class="section-title" id="features-title">${t.featureHeading}</h2>
      <div class="feature-grid">
        ${t.cards.map(([id, title, description]) => `<article class="feature-card" data-feature="${id}">
          <h3>${title}</h3>
          <p>${description}</p>
          <img class="feature-art" src="/features/${id.replaceAll('/', '-')}.svg" width="440" height="220" alt="" loading="lazy" decoding="async" />
          <a class="card-link" href="${docs}${id}/" aria-label="${title}"><span aria-hidden="true">↗</span></a>
        </article>`).join('')}
      </div>
    </section>
    <section class="data-section container" aria-labelledby="data-title">
      <div>
        <h2 class="section-title" id="data-title">${t.dataHeading}</h2>
        <p>${t.dataIntro}</p>
        <a class="text-link" href="${dataFormats}">${t.dataDocs} <span aria-hidden="true">→</span></a>
      </div>
      <div class="format-grid" aria-label="${t.dataHeading}">
        ${Object.entries(formats).map(([format, anchor]) => `<a href="${dataFormats}#${anchor}">${format}</a>`).join('')}
      </div>
    </section>
    <section class="integration" aria-labelledby="integration-title">
      <div class="container integration-inner">
        <div>
          <h2 class="section-title" id="integration-title">${t.codeHeading}</h2>
          <p>${t.codeIntro}</p>
          <a class="text-link" href="${docs}quickstart/">${t.quickstart} <span aria-hidden="true">→</span></a>
        </div>
        <div class="code-panel">
          <div class="panel-title">main.ts</div>
          ${quickstartHtml}
        </div>
      </div>
    </section>
    <section class="architecture container" aria-labelledby="architecture-title">
      <h2 class="section-title" id="architecture-title">${t.archHeading}</h2>
      <p class="arch-intro">${t.archIntro}</p>
      ${architectureSvg(locale)}
    </section>
  </main>`;
}

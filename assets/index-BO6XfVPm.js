const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hero-map-BYBPkEYA.js","assets/map-CohchOYe.js","assets/preload-helper-BXl3LOEh.js","assets/shell-BNinBFQb.js","assets/header-DrEFB2UF.js"])))=>i.map(i=>d[i]);
import{_ as f}from"./preload-helper-BXl3LOEh.js";import{c as $,f as g}from"./shell-BNinBFQb.js";import{g as b,h as y,a as v,i as F}from"./header-DrEFB2UF.js";/* empty css               */const S=`<pre class="shiki github-dark" tabindex="0"><code><span class="line"><span style="color:#F97583">import</span><span style="color:#E1E4E8"> { Map } </span><span style="color:#F97583">from</span><span style="color:#9ECBFF"> '@antv/l7'</span><span style="color:#E1E4E8">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583">const</span><span style="color:#79B8FF"> map</span><span style="color:#F97583"> =</span><span style="color:#F97583"> new</span><span style="color:#B392F0"> Map</span><span style="color:#E1E4E8">({</span></span>
<span class="line"><span style="color:#E1E4E8">  container: </span><span style="color:#9ECBFF">'map'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  map: { type: </span><span style="color:#9ECBFF">'none'</span><span style="color:#E1E4E8">, center: [</span><span style="color:#79B8FF">120.2</span><span style="color:#E1E4E8">, </span><span style="color:#79B8FF">30.3</span><span style="color:#E1E4E8">], zoom: </span><span style="color:#79B8FF">6</span><span style="color:#E1E4E8"> },</span></span>
<span class="line"><span style="color:#E1E4E8">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#F97583">await</span><span style="color:#E1E4E8"> map.</span><span style="color:#B392F0">addLayer</span><span style="color:#E1E4E8">({</span></span>
<span class="line"><span style="color:#E1E4E8">  id: </span><span style="color:#9ECBFF">'places'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  type: </span><span style="color:#9ECBFF">'point'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">  data: {</span></span>
<span class="line"><span style="color:#E1E4E8">    type: </span><span style="color:#9ECBFF">'FeatureCollection'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">    features: [{</span></span>
<span class="line"><span style="color:#E1E4E8">      type: </span><span style="color:#9ECBFF">'Feature'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">      geometry: { type: </span><span style="color:#9ECBFF">'Point'</span><span style="color:#E1E4E8">, coordinates: [</span><span style="color:#79B8FF">120.2</span><span style="color:#E1E4E8">, </span><span style="color:#79B8FF">30.3</span><span style="color:#E1E4E8">] },</span></span>
<span class="line"><span style="color:#E1E4E8">    }],</span></span>
<span class="line"><span style="color:#E1E4E8">  },</span></span>
<span class="line"><span style="color:#E1E4E8">  fill: </span><span style="color:#9ECBFF">'#47d7f4'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">});</span></span></code></pre>`,p={map:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',components:'<path d="M4 5h16v11h-9l-4 4v-4H4V5Z"/><path d="M8 9h8m-8 3h5"/>',data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',analysis:'<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="9" stroke-dasharray="2 3"/>'},k={zh:{app:"你的应用",appChips:"React · Vue · AI 助手（Agent Skill · MCP）",toL7:"创建地图并添加图层",engine:"L7 3.0",engineSub:"地理空间可视化引擎",map:"Map",mapSub:"视图与相机",mapItems:"墨卡托 · 平面坐标 · 地球",layers:"Layers",layersSub:"矢量、栅格与三维",layersItems:"散点 · 轨迹 · 地形",components:"Components",componentsSub:"地图控件与信息展示",componentsItems:"控件 · 弹窗 · 比例尺",data:"Data",dataSub:"文件、瓦片与数据表",dataItems:"GeoJSON · MVT · COG",analysis:"Analysis",analysisSub:"空间分析与处理",analysisItems:"缓冲区 · 裁剪 · 空间连接",toRender:"WebGL 2 渲染",render:"luma.gl",renderSub:"GPU 渲染引擎",basemap:"底图 SDK（可选）",basemapChips:"MapLibre · Mapbox · 高德 · 天地图 · 百度 · 腾讯 · Google",sync:"相机同步"},en:{app:"Your application",appChips:"React · Vue · AI assistants (Agent Skill · MCP)",toL7:"Create a map and add layers",engine:"L7 3.0",engineSub:"Geospatial visualization engine",map:"Map",mapSub:"Views and camera",mapItems:"Mercator · XY · Globe",layers:"Layers",layersSub:"Vector, raster and 3D",layersItems:"Point · Trips · Terrain",components:"Components",componentsSub:"Map UI and controls",componentsItems:"Control · Popup · Scale",data:"Data",dataSub:"Files, tiles and tables",dataItems:"GeoJSON · MVT · COG",analysis:"Analysis",analysisSub:"Spatial operations",analysisItems:"Buffer · Clip · Spatial join",toRender:"WebGL 2 rendering",render:"luma.gl",renderSub:"GPU rendering engine",basemap:"Basemap SDKs (optional)",basemapChips:"MapLibre · Mapbox · AMap · Tianditu · Baidu · Tencent · Google",sync:"Camera sync"}};function x(n){const a=k[n],l=(s,o,r,i,d="")=>`<rect x="${s}" y="${o}" width="${r}" height="${i}" rx="8" ${d} />`,c=(s,o)=>`<path d="M 480 ${s} V ${o} M 476 ${o-5} L 480 ${o} L 484 ${o-5}" fill="none" stroke="var(--muted)" stroke-linecap="round" stroke-linejoin="round" />`,e=(s,o,r,i="")=>`<text x="${s}" y="${o}" ${i}>${r}</text>`,t=(s,o,r,i,d)=>`<g>
    ${l(s,192,152,118,'fill="var(--background)" stroke="var(--border)" stroke-width="1"')}
    <svg x="${s+68}" y="204" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--architecture-icon, #77b09d)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>
    ${e(s+76,240,o,'text-anchor="middle" fill="var(--text)" font-size="14" font-weight="550"')}
    ${e(s+76,261,r,'text-anchor="middle" fill="var(--muted)" font-size="12"')}
    <path d="M ${s+16} 272 H ${s+136}" stroke="var(--border)" stroke-width="0.75" />
    ${e(s+76,293,i,'text-anchor="middle" fill="var(--muted)" font-size="12"')}
  </g>`;return`<svg viewBox="0 0 1000 600" role="img" aria-label="${a.engine} ${a.engineSub}" font-family="var(--font-body)">
    ${l(160,16,680,76,'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${e(180,44,a.app,'fill="var(--text)" font-size="14" font-weight="550"')}
    ${e(500,72,a.appChips,'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}
    ${c(92,130)}
    ${e(494,116,a.toL7,'fill="var(--muted)" font-size="12"')}
    ${l(80,134,840,204,'fill="var(--architecture-tint, rgba(198, 221, 213, 0.06))" stroke="#4d8a76"')}
    ${e(104,172,a.engine,'fill="var(--text)" font-size="18" font-weight="550"')}
    ${e(188,172,a.engineSub,'fill="var(--muted)" font-size="12.5"')}
    ${t(100,a.map,a.mapSub,a.mapItems,p.map)}
    ${t(262,a.data,a.dataSub,a.dataItems,p.data)}
    ${t(424,a.layers,a.layersSub,a.layersItems,p.layers)}
    ${t(586,a.analysis,a.analysisSub,a.analysisItems,p.analysis)}
    ${t(748,a.components,a.componentsSub,a.componentsItems,p.components)}
    ${c(338,376)}
    ${e(494,362,a.toRender,'fill="var(--muted)" font-size="12"')}
    ${l(160,380,680,64,'fill="var(--surface-raised)" stroke="var(--border)" stroke-width="1"')}
    ${e(180,418,a.render,'fill="var(--text)" font-size="14" font-weight="550"')}
    ${e(256,418,a.renderSub,'fill="var(--muted)" font-size="12.5"')}
    ${l(160,496,680,76,'fill="none" stroke="var(--border)" stroke-dasharray="4 4"')}
    ${e(180,524,a.basemap,'fill="var(--text)" font-size="14" font-weight="550"')}
    ${e(500,552,a.basemapChips,'text-anchor="middle" fill="var(--muted)" font-size="12.5"')}
    <g fill="none" stroke="var(--muted)" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 920 236 H 952 V 534 H 846" stroke-dasharray="4 4" />
      <path d="M 852 530 L 846 534 L 852 538 M 925 232 L 920 236 L 925 240" />
    </g>
    <text transform="rotate(-90 966 385)" x="966" y="385" text-anchor="middle" fill="var(--muted)" font-size="12">${a.sync}</text>
  </svg>`}const C={GeoJSON:"geojson",MVT:"mvt",XYZ:"xyz",COG:"cog",glTF:"gltf-glb",PLY:"ply-las-laz",LAS:"ply-las-laz",LAZ:"ply-las-laz"};function M(n){const a=$[n],l=y(n,"documentation"),c=y(n,"examples"),e=`${l}data/`;return`<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${a.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${b}"><span aria-hidden="true"></span>${a.release} <span aria-hidden="true">→</span></a>
        <h1 id="hero-title">
          <span class="hero-title-line" lang="en">
            <span class="hero-version">L7 3.0</span>
            <span class="hero-slogan">Bring Geospatial Data to Life</span>
          </span>
          <span>${a.tagline}</span>
        </h1>
        <p>${a.intro}</p>
        <div class="hero-actions">
          <a class="button primary" href="${c}">${a.exploreExamples} <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="${l}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    <section id="features" class="features container" aria-labelledby="features-title">
      <h2 class="section-title" id="features-title">${a.featureHeading}</h2>
      <div class="feature-grid">
        ${a.cards.map(([t,s,o])=>`<article class="feature-card" data-feature="${t}">
          <h3>${s}</h3>
          <p>${o}</p>
          <img class="feature-art" src="/features/${t.replaceAll("/","-")}.svg" width="440" height="220" alt="" loading="lazy" decoding="async" />
          <a class="card-link" href="${l}${t==="layers/3d"?"layers/configuration/#terrain":`${t}/`}" aria-label="${s}"><span aria-hidden="true">↗</span></a>
        </article>`).join("")}
      </div>
    </section>
    <section class="data-section container" aria-labelledby="data-title">
      <div>
        <h2 class="section-title" id="data-title">${a.dataHeading}</h2>
        <p>${a.dataIntro}</p>
        <a class="text-link" href="${e}">${a.dataDocs} <span aria-hidden="true">→</span></a>
      </div>
      <div class="format-grid" aria-label="${a.dataHeading}">
        ${Object.entries(C).map(([t,s])=>`<a href="${e}#${s}">${t}</a>`).join("")}
      </div>
    </section>
    <section class="integration" aria-labelledby="integration-title">
      <div class="container integration-inner">
        <div>
          <h2 class="section-title" id="integration-title">${a.codeHeading}</h2>
          <p>${a.codeIntro}</p>
          <a class="text-link" href="${l}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
        <div class="code-panel">
          <div class="panel-title">main.ts</div>
          ${S}
        </div>
      </div>
    </section>
    <section class="architecture container" aria-labelledby="architecture-title">
      <h2 class="section-title" id="architecture-title">${a.archHeading}</h2>
      <p class="arch-intro">${a.archIntro}</p>
      ${x(n)}
    </section>
  </main>`}const m=document.documentElement.lang==="zh-CN"?"zh":"en",h=document.querySelector("#site");h.hasChildNodes()||(h.innerHTML=v(m,"home")+M(m)+g(m,"home"));const E=document.querySelector("[data-hero-map]");E&&f(async()=>{const{mountHeroMap:n}=await import("./hero-map-BYBPkEYA.js");return{mountHeroMap:n}},__vite__mapDeps([0,1,2,3,4])).then(({mountHeroMap:n})=>n(E)).catch(n=>console.warn("Could not render the L7 hero map",n));const L=document.querySelector("header"),u=()=>{L.dataset.scrolled=String(window.scrollY>24)};u();window.addEventListener("scroll",u,{passive:!0});F();location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView();

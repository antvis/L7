const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hero-map-B4Rfe95g.js","assets/preload-helper-BnwrxaLI.js","assets/preload-helper-DqOury4E.css","assets/shell-CnbE7zei.js","assets/header-C6gmSd1x.js"])))=>i.map(i=>d[i]);
import{_ as d}from"./preload-helper-BnwrxaLI.js";import{c as y,f as h}from"./shell-CnbE7zei.js";import{h as t,a as m,i as u}from"./header-C6gmSd1x.js";const F=`<pre class="shiki github-dark" tabindex="0"><code><span class="line"><span style="color:#F97583">import</span><span style="color:#E1E4E8"> { Map } </span><span style="color:#F97583">from</span><span style="color:#9ECBFF"> '@antv/l7'</span><span style="color:#E1E4E8">;</span></span>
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
<span class="line"><span style="color:#E1E4E8">  getFillColor: </span><span style="color:#9ECBFF">'#47d7f4'</span><span style="color:#E1E4E8">,</span></span>
<span class="line"><span style="color:#E1E4E8">});</span></span></code></pre>`,f={GeoJSON:"geojson",MVT:"mvt",XYZ:"xyz",COG:"cog",glTF:"gltf-glb",PLY:"ply-las-laz",LAS:"ply-las-laz",LAZ:"ply-las-laz"};function $(s){const a=y[s],e=t(s,"documentation"),c=t(s,"examples"),p=`${e}data/formats/`;return`<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${a.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${t(s,"blog")}#v3"><span aria-hidden="true"></span>${a.release} <span aria-hidden="true">→</span></a>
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
          <a class="button secondary" href="${e}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    <section id="features" class="features container" aria-labelledby="features-title">
      <h2 class="section-title" id="features-title">${a.featureHeading}</h2>
      <div class="feature-grid">
        ${a.cards.map(([n,l,E])=>`<article class="feature-card" data-feature="${n}">
          <h3>${l}</h3>
          <p>${E}</p>
          <img class="feature-art" src="/features/${n.replaceAll("/","-")}.svg" width="440" height="220" alt="" loading="lazy" decoding="async" />
          <a class="card-link" href="${e}${n}/" aria-label="${l}"><span aria-hidden="true">↗</span></a>
        </article>`).join("")}
      </div>
    </section>
    <section class="data-section container" aria-labelledby="data-title">
      <div>
        <h2 class="section-title" id="data-title">${a.dataHeading}</h2>
        <p>${a.dataIntro}</p>
        <a class="text-link" href="${p}">${a.dataDocs} <span aria-hidden="true">→</span></a>
      </div>
      <div class="format-grid" aria-label="${a.dataHeading}">
        ${Object.entries(f).map(([n,l])=>`<a href="${p}#${l}">${n}</a>`).join("")}
      </div>
    </section>
    <section class="integration" aria-labelledby="integration-title">
      <div class="container integration-inner">
        <div>
          <h2 class="section-title" id="integration-title">${a.codeHeading}</h2>
          <p>${a.codeIntro}</p>
          <a class="text-link" href="${e}quickstart/">${a.quickstart} <span aria-hidden="true">→</span></a>
        </div>
        <div class="code-panel">
          <div class="panel-title">main.ts</div>
          ${F}
        </div>
      </div>
    </section>
  </main>`}const o=document.documentElement.lang==="zh-CN"?"zh":"en",g=document.querySelector("#site");g.innerHTML=m(o,"home")+$(o)+h(o,"home");const r=document.querySelector("[data-hero-map]");r&&d(async()=>{const{mountHeroMap:s}=await import("./hero-map-B4Rfe95g.js").then(a=>a.z);return{mountHeroMap:s}},__vite__mapDeps([0,1,2,3,4])).then(({mountHeroMap:s})=>s(r)).catch(s=>console.warn("Could not render the L7 hero map",s));const v=document.querySelector("header"),i=()=>{v.dataset.scrolled=String(window.scrollY>24)};i();window.addEventListener("scroll",i,{passive:!0});u();location.hash&&document.getElementById(location.hash.slice(1))?.scrollIntoView();

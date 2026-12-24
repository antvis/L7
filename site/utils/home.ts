import { copy, github, type Locale } from '../content';
import { quickstartHtml } from 'virtual:l7-home-quickstart';
import { architectureSvg } from './architecture.mjs';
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

export function home(locale: Locale): string {
  const t = copy[locale];
  const docs = href(locale, 'documentation');
  const examples = href(locale, 'examples');
  const dataFormats = `${docs}data/`;
  return `<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${t.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${github}"><span aria-hidden="true"></span>${t.release} <span aria-hidden="true">→</span></a>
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
          <a class="card-link" href="${docs}${id === 'layers/3d' ? 'layers/configuration/#terrain' : `${id}/`}" aria-label="${title}"><span aria-hidden="true">↗</span></a>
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

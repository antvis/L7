import { copy, type Locale } from '../content';
import { quickstartHtml } from 'virtual:l7-home-quickstart';
import { href } from './header.mjs';

const formats = ['GeoJSON', 'MVT', 'XYZ', 'COG', 'glTF', 'PLY', 'LAS', 'LAZ'];
export function home(locale: Locale): string {
  const t = copy[locale];
  const docs = href(locale, 'documentation');
  const examples = href(locale, 'examples');
  const blog = href(locale, 'blog');
  return `<main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-map" id="preview" data-hero-map role="region" aria-label="${t.mapTitle}"></div>
      <div class="hero-intro container">
        <a class="release-pill" href="${blog}#v3"><span aria-hidden="true"></span>${t.releaseBadge} <span aria-hidden="true">→</span></a>
        <h1 id="hero-title"><span lang="en">L7 3.0</span><br />${t.tagline}</h1>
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
        <a class="text-link" href="${docs}data/">${t.dataDocs} <span aria-hidden="true">→</span></a>
      </div>
      <div class="format-grid" aria-label="${t.dataHeading}">
        ${formats.map((format) => `<a href="${docs}data/">${format}</a>`).join('')}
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
  </main>`;
}

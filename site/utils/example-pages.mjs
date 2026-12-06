import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { exampleCatalog, exampleCategories, exampleCopy } from '../content/examples.mjs';
import { navigation } from '../content/navigation.mjs';
import { header, href } from './header.mjs';

const locales = ['en', 'zh'];
const languages = { en: 'en', zh: 'zh-CN' };

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function exampleHref(locale, example) {
  return href(locale, 'examples') + (example ? example.id + '/' : '');
}

function exampleNavigation(locale, example) {
  return exampleCategories.map((category) => {
    const topics = new Map();
    for (const item of exampleCatalog.filter((item) => item.category === category)) {
      const topic = item.topic?.[locale];
      if (!topics.has(topic)) topics.set(topic, []);
      topics.get(topic).push(item);
    }
    return `<details class="example-sidebar-group"${category === example.category ? ' open' : ''}>
      <summary>${exampleCopy[locale].categories[category]}</summary>
      <div class="example-sidebar-children">
        ${[...topics].map(([topic, items]) => `<div class="example-sidebar-topic">
          ${topic ? `<h2>${escapeHtml(topic)}</h2>` : ''}
          <ul>
            ${items.map((item) => `<li><a href="${exampleHref(locale, item)}"${item === example ? ' aria-current="page"' : ''}>${escapeHtml(item.copy[locale][0])}</a></li>`).join('')}
          </ul>
        </div>`).join('')}
      </div>
    </details>`;
  }).join('');
}

function gallery(locale) {
  const t = exampleCopy[locale];
  const count = exampleCatalog.length;
  const total = locale === 'zh' ? `共 ${count} 个案例` : `${count} ${count === 1 ? 'example' : 'examples'}`;
  return `<main id="main" class="listing container" data-example-gallery>
    <div class="example-gallery-heading">
      <h1>${navigation[locale].pages.examples}</h1>
      <p class="example-count">${total}</p>
    </div>
    <div class="example-filters" role="group" aria-label="${t.filters}" hidden>
      ${['all', ...exampleCategories].map((filter) => `<button type="button" data-example-filter="${filter}" aria-pressed="${filter === 'all'}">${t.categories[filter]}</button>`).join('')}
    </div>
    <div class="example-grid">
      ${exampleCatalog.map((example) => {
        const [title, description] = example.copy[locale];
        const [width, height] = example.size;
        return `<article class="example-card" data-example-category="${example.category}">
          <a href="${exampleHref(locale, example)}">
            ${example.livePreview ? `<div class="example-live-preview">
              <strong>${escapeHtml(example.livePreview[locale])}</strong>
              <span>${t.liveMap}</span>
            </div>` : `<img src="/examples/${example.id}.webp" alt="" width="${width}" height="${height}" loading="lazy">`}
            <div class="example-copy">
              <h2>${escapeHtml(title)} <span aria-hidden="true">↗</span></h2>
              <p>${escapeHtml(description)}</p>
            </div>
          </a>
        </article>`;
      }).join('')}
    </div>
  </main>`;
}

function dataDownloads(locale, data) {
  const t = exampleCopy[locale];
  return `<details class="example-data">
    <summary>${data.files?.length ? t.data : t.sources}</summary>
    <ul>${data.sources.map(([name, url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(name)}</a></li>`).join('')}</ul>
    ${data.files?.length ? `<p>${t.dataHelp}</p>
    <ul>${data.files.map((path) => `<li><a href="${escapeHtml(path)}" download><code>${escapeHtml(path)}</code></a></li>`).join('')}</ul>` : ''}
  </details>`;
}

function detail(locale, example, source) {
  const t = exampleCopy[locale];
  const [title, description] = example.copy[locale].map(escapeHtml);
  const galleryHref = exampleHref(locale);
  return `<main id="main" class="example-layout">
    <aside class="example-sidebar">
      <div class="example-sidebar-top">
        <a class="example-back" href="${galleryHref}"><span aria-hidden="true">←</span> ${t.back}</a>
        <button class="example-action example-switcher" type="button" aria-expanded="true" aria-controls="example-navigation" hidden>
          ${t.switcher} <span aria-hidden="true">⌄</span>
        </button>
      </div>
      <nav id="example-navigation" aria-label="${t.switcher}">
        ${exampleNavigation(locale, example)}
      </nav>
    </aside>
    <article class="example-workbench">
      <div class="example-preview">
        <div class="example-heading">
          <div>
            <div class="example-title">
              <span class="example-category">${t.categories[example.category]}</span>
              <h1>${title}</h1>
            </div>
            <p class="example-description">${description}</p>
            ${example.data ? dataDownloads(locale, example.data) : ''}
          </div>
          <div class="example-heading-actions">
            <button class="example-action example-primary" type="button" data-example-code aria-expanded="false" aria-controls="example-editor" hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></svg>
              <span>${t.showCode}</span>
            </button>
          </div>
        </div>
        <div class="example-stage">
          <div class="example-map-surface">
            <iframe sandbox="allow-scripts" title="${title}" data-example-frame style="background-color: ${example.background}"${example.attribution ? ` data-attribution="${escapeHtml(example.attribution)}"` : ''}${example.requiresAMap ? ' data-requires-amap' : ''} tabindex="-1"></iframe>
            <p class="example-map-status" data-example-status role="status">${t.loading}</p>
          </div>
          <div class="example-editor" id="example-editor" hidden>
            <div class="example-editor-toolbar">
              <span id="example-editor-filename">${example.id}.js</span>
              <div class="example-editor-actions">
                <button class="example-action" type="button" data-example-reset disabled>${t.reset}</button>
                <button class="example-action" type="button" data-example-copy>${t.copy}</button>
                <button class="example-action example-primary" type="button" data-example-run disabled>${t.run}</button>
              </div>
            </div>
            <div class="example-editor-code" id="example-source">
              <pre><code data-example-source>${escapeHtml(source)}</code></pre>
            </div>
            <output class="example-feedback" data-example-feedback aria-live="polite"></output>
          </div>
        </div>
      </div>
    </article>
  </main>`;
}

function renderPage(locale, example, origin, source) {
  const t = exampleCopy[locale];
  const [title, description] = (example?.copy[locale] ?? [navigation[locale].pages.examples, t.intro]).map(escapeHtml);
  const url = escapeHtml(origin + exampleHref(locale, example));
  return `<!doctype html>
<html class="inner-site${example ? ' example-preview-page' : ''}" lang="${languages[locale]}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title} · L7">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  ${example && !example.livePreview ? `<meta property="og:image" content="${escapeHtml(origin)}/examples/${example.id}.webp">` : ''}
  <link rel="icon" type="image/png" href="/l7-mark.png">
  <link vite-ignore rel="canonical" href="${url}">
  ${locales.map((language) => `<link vite-ignore rel="alternate" hreflang="${languages[language]}" href="${escapeHtml(origin + exampleHref(language, example))}">`).join('\n  ')}
  <title>${title} · L7</title>
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/examples.css">
  <script type="module" src="/utils/example-page.ts"></script>
</head>
<body>
  ${header(locale, 'examples', { subpath: example ? example.id + '/' : '' })}
  ${example ? detail(locale, example, source) : gallery(locale)}
</body>
</html>`;
}

function renderLegacy(locale) {
  const galleryHref = exampleHref(locale);
  const ids = exampleCatalog.map(({ id }) => id);
  return `<!doctype html>
<html lang="${languages[locale]}">
<head>
  <meta charset="UTF-8">
  <meta name="robots" content="noindex">
  <title>${navigation[locale].pages.examples} · L7</title>
  <script>
    const demo = new URLSearchParams(location.search).get('demo');
    location.replace(${JSON.stringify(galleryHref)} + (${JSON.stringify(ids)}.includes(demo) ? demo + '/' : ''));
  </script>
</head>
<body><a href="${galleryHref}">${exampleCopy[locale].back}</a></body>
</html>`;
}

export function generateExamples(root) {
  const origin = process.env.L7_SITE_URL ? new URL(process.env.L7_SITE_URL).origin : '';
  const demos = resolve(root, 'demos');
  const pages = locales.flatMap((locale) => [
    { locale, path: exampleHref(locale) },
    { locale, path: exampleHref(locale) + 'preview/', legacy: true },
    ...exampleCatalog.map((example) => ({ locale, path: exampleHref(locale, example), example })),
  ]);
  const routes = new Map(pages.map((page) => [page.path, page]));
  const entries = new Map(pages.map((page) => [resolve(root, '.' + page.path, 'index.html'), page]));

  async function render({ locale, example, legacy }, watch) {
    if (legacy) return renderLegacy(locale);
    if (!example) return renderPage(locale, null, origin);
    const file = resolve(demos, example.id + '.js');
    watch?.(file);
    return renderPage(locale, example, origin, await readFile(file, 'utf8'));
  }

  return {
    input: [...entries.keys()],
    plugin: {
      name: 'l7-examples',
      resolveId(id) {
        if (entries.has(id)) return id;
      },
      load(id) {
        const page = entries.get(id);
        if (page) return render(page, (file) => this.addWatchFile(file));
      },
      configureServer(server) {
        server.watcher.on('change', (file) => {
          if (file.startsWith(demos + '/') && file.endsWith('.js')) server.ws.send({ type: 'full-reload' });
        });
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next();
          const path = new URL(req.url, 'http://localhost').pathname.replace(/(?:\/index\.html|\/?$)/, '/');
          const page = routes.get(path);
          if (!page) return next();
          try {
            const html = await server.transformIndexHtml(page.path, await render(page));
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(html);
          } catch (error) {
            next(error);
          }
        });
      },
    },
  };
}

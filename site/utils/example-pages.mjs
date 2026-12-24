import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { exampleCatalog, exampleCategories, exampleCopy } from '../content/examples.mjs';
import { navigation } from '../content/navigation.mjs';
import { header, href } from './header.mjs';
import { escapeHtml } from './html.mjs';
import { renderSeo, siteUrl } from './seo.mjs';

const locales = ['en', 'zh'];
const languages = { en: 'en', zh: 'zh-CN' };

function exampleHref(locale, example) {
  return href(locale, 'examples') + (example ? example.id + '/' : '');
}

async function loadExampleSource(demos, example) {
  const file = resolve(demos, example.id + '.' + (example.source ?? 'js'));
  if (example.source === 'ts') {
    const { outputFiles } = await build({
      entryPoints: [file],
      bundle: true,
      external: ['@antv/l7'],
      format: 'esm',
      target: 'es2022',
      write: false,
    });
    return outputFiles[0].text;
  }
  return readFile(file, 'utf8');
}

function markdownForExample(locale, example, source) {
  const t = exampleCopy[locale];
  const [title, description] = example.copy[locale];
  const category = t.categories[example.category];
  const lang = example.source ?? 'js';
  return [
    `# ${title}`,
    '',
    description,
    '',
    `${locale === 'zh' ? '分类' : 'Category'}: ${category}`,
    `${t.runOnline}: ${siteUrl}${exampleHref(locale, example)}`,
    '',
    '```' + lang,
    source.replace(/\n$/, ''),
    '```',
    '',
  ].join('\n');
}

function renderExamplesIndex(locale) {
  const t = exampleCopy[locale];
  const zh = locale === 'zh';
  const lines = [
    zh ? '# L7 在线示例' : '# L7 Live Examples',
    '',
    zh
      ? `共 ${exampleCatalog.length} 个可运行的地图示例，每个示例附完整可复制的源码。`
      : `${exampleCatalog.length} runnable map examples, each with complete copyable source code.`,
    '',
  ];
  for (const category of exampleCategories) {
    lines.push(`## ${t.categories[category]}`, '');
    for (const example of exampleCatalog.filter((item) => item.category === category)) {
      const [title, description] = example.copy[locale];
      lines.push(`- [${title}](${siteUrl}${exampleHref(locale, example)}index.md): ${description}`);
    }
    lines.push('');
  }
  return lines.join('\n') + '\n';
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
            <img src="/examples/${example.id}.webp" alt="" width="${width}" height="${height}" loading="lazy">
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
  const files = (data.files ?? []).map((file) => typeof file === 'string' ? [file, file] : file);
  return `<details class="example-data">
    <summary>${files.length ? t.data : t.sources}</summary>
    <ul>${data.sources.map(([name, url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(name)}</a></li>`).join('')}</ul>
    ${data.note?.[locale] ? `<p>${escapeHtml(data.note[locale])}</p>` : ''}
    ${files.some(([, url]) => url.startsWith('/') && !url.startsWith('//')) ? `<p>${t.dataHelp}</p>` : ''}
    ${files.length ? `<ul>${files.map(([name, url]) => `<li><a href="${escapeHtml(url)}" download><code>${escapeHtml(name)}</code></a></li>`).join('')}</ul>` : ''}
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
            <iframe sandbox="allow-scripts${example.allowDownloads ? ' allow-downloads' : ''}" title="${title}" data-example-frame style="background-color: ${example.background}"${example.attribution ? ` data-attribution="${escapeHtml(example.attribution)}"` : ''}${example.requiresAMap ? ' data-requires-amap' : ''}${example.requiresSameOrigin ? ' data-requires-same-origin' : ''} tabindex="-1"></iframe>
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

function renderPage(locale, example, source) {
  const t = exampleCopy[locale];
  const [title, description] = example?.copy[locale] ?? [t.galleryTitle, t.intro];
  const subpath = example ? example.id + '/' : '';
  const seo = renderSeo({
    locale, section: 'examples', subpath, pageName: title, description,
    title: `${title} · ${example ? `L7 ${navigation[locale].pages.examples}` : 'AntV L7'}`,
    image: example ? `/examples/${example.id}.webp` : undefined,
    imageAlt: example ? title : undefined,
  });
  return `<!doctype html>
<html class="inner-site${example ? ' example-preview-page' : ''}" lang="${languages[locale]}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/svg+xml" href="/antv.svg">
  <link rel="alternate" type="text/markdown" href="${siteUrl}${exampleHref(locale, example)}index.md">
  ${seo}
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/examples.css">
  <script type="module" src="/utils/example-page.ts"></script>
</head>
<body>
  ${header(locale, 'examples', { subpath })}
  ${example ? detail(locale, example, source) : gallery(locale)}
</body>
</html>`;
}

export function generateExamples(root) {
  const demos = resolve(root, 'demos');
  const pages = locales.flatMap((locale) => [
    { locale, path: exampleHref(locale) },
    ...exampleCatalog.flatMap((example) => [
      { locale, path: exampleHref(locale, example), example },
      ...(example.aliases ?? []).map((alias) => ({ locale, path: exampleHref(locale) + alias + '/', example, alias: true })),
    ]),
  ]);
  const routes = new Map(pages.map((page) => [page.path, page]));
  const entries = new Map(pages.map((page) => [resolve(root, '.' + page.path, 'index.html'), page]));

  async function render({ locale, example, alias }, watch) {
    if (!example) return renderPage(locale, null);
    if (alias) {
      const target = exampleHref(locale, example);
      const title = escapeHtml(example.copy[locale][0]);
      return `<!doctype html>
<html lang="${languages[locale]}">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <link rel="canonical" href="${siteUrl}${target}">
  <meta http-equiv="refresh" content="0; url=${target}">
</head>
<body><a href="${target}">${title}</a></body>
</html>`;
    }
    const file = resolve(demos, example.id + '.' + (example.source ?? 'js'));
    watch?.(file);
    if (example.source === 'ts') {
      const { outputFiles, metafile } = await build({
        entryPoints: [file],
        bundle: true,
        external: ['@antv/l7'],
        format: 'esm',
        target: 'es2022',
        write: false,
        metafile: true,
      });
      for (const input of Object.keys(metafile.inputs)) watch?.(resolve(input));
      return renderPage(locale, example, outputFiles[0].text);
    }
    return renderPage(locale, example, await readFile(file, 'utf8'));
  }

  return {
    input: [...entries.keys()],
    paths: pages.filter((page) => !('alias' in page)).map((page) => page.path),
    plugin: {
      name: 'l7-examples',
      resolveId(id) {
        if (entries.has(id)) return id;
      },
      load(id) {
        const page = entries.get(id);
        if (page) return render(page, (file) => this.addWatchFile(file));
      },
      async generateBundle() {
        for (const locale of locales) {
          this.emitFile({ type: 'asset', fileName: exampleHref(locale).slice(1) + 'index.md', source: renderExamplesIndex(locale) });
        }
        for (const page of pages) {
          if (!page.example) continue;
          const source = await loadExampleSource(demos, page.example);
          this.emitFile({ type: 'asset', fileName: page.path.slice(1) + 'index.md', source: markdownForExample(page.locale, page.example, source) });
        }
      },
      configureServer(server) {
        server.watcher.on('change', (file) => {
          if (file.startsWith(demos + '/') && /\.[jt]s$/.test(file)) server.ws.send({ type: 'full-reload' });
        });
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next();
          const url = new URL(req.url, 'http://localhost');
          if (url.pathname.endsWith('.md')) {
            const page = routes.get(url.pathname.replace(/\/index\.md$/, '/'));
            if (!page) return next();
            try {
              res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
              res.end(page.example
                ? markdownForExample(page.locale, page.example, await loadExampleSource(demos, page.example))
                : renderExamplesIndex(page.locale));
            } catch (error) {
              next(error);
            }
            return;
          }
          const path = url.pathname.replace(/(?:\/index\.html|\/?$)/, '/');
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

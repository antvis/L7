import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Lexer, Marked, Parser, Renderer, TextRenderer } from 'marked';
import { createHighlighter } from 'shiki';
import groups from '../content/chapters.json' with { type: 'json' };
import { github } from '../content/navigation.mjs';
import { documentationSeoDescriptions } from '../content/seo.mjs';
import { header } from './header.mjs';
import { escapeHtml } from './html.mjs';
import { renderSeo } from './seo.mjs';

const theme = 'github-light';
const languages = ['javascript', 'typescript', 'html', 'json', 'bash', 'jsx', 'vue'];
const skillRoute = '/documentation/skill/';
const textParser = new Parser();
const textRenderer = new TextRenderer();
textRenderer.link = ({ tokens }) => textParser.parseInline(tokens, textRenderer);
const localeCopy = {
  zh: {
    lang: 'zh-CN', docs: '文档', api: 'API 参考',
    browse: '浏览文档', chapters: '文档章节', toc: '本页内容', help: '有问题？',
    copy: '复制', copied: '已复制', copyPage: '复制页面', edit: '在 GitHub 上编辑此页',
    previous: '上一页', next: '下一页', footer: 'AntV · L7 文档',
  },
  en: {
    lang: 'en', docs: 'Docs', api: 'API Reference',
    browse: 'Browse documentation', chapters: 'Documentation chapters', toc: 'On this page', help: 'Have a question?',
    copy: 'Copy', copied: 'Copied', copyPage: 'Copy page', edit: 'Edit this page on GitHub',
    previous: 'Previous', next: 'Next', footer: 'AntV · L7 Docs',
  },
};
const icons = {
  copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
};

function localized(root, path) {
  return root === '/' ? path : root.slice(0, -1) + path;
}

function copyButton(label, copied, target) {
  return `<button class="docs-copy" type="button" data-copy="${target}" data-copied="${copied}">${icons.copy}<span aria-live="polite">${label}</span></button>`;
}

function renderPage(page, chapters, highlighter) {
  const t = localeCopy[page.locale];
  const section = page.route.startsWith('/api/') ? 'api' : 'documentation';
  const subpath = page.route.slice(section.length + 2);
  const seo = renderSeo({
    locale: page.locale, section, subpath, pageName: page.title, type: 'article',
    title: `${page.title} · L7 3.0${page.route === '/api/' ? '' : ` ${section === 'api' ? t.api : t.docs}`}`,
    description: documentationSeoDescriptions[page.locale][page.route]
      ?? textParser.parseInline(Lexer.lexInline(page.description), textRenderer),
  });
  const url = (path) => localized(page.root, path);
  const toc = [];
  const ids = new Set();
  const markdown = new Marked({
    walkTokens(token) {
      if (token.type === 'link' && /^\/(documentation|api|examples|blog)\//.test(token.href)) {
        token.href = url(token.href);
      }
    },
    renderer: {
      heading({ depth: level, text, tokens }) {
        const base = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
        let id = base;
        for (let i = 2; ids.has(id); i++) id = `${base}-${i}`;
        ids.add(id);
        toc.push({ id, level, text: text.replaceAll('`', '') });
        return `<h${level} id="${id}"><a class="docs-heading-link" href="#${id}">${this.parser.parseInline(tokens)}</a></h${level}>`;
      },
      code({ text, lang }) {
        const code = highlighter.codeToHtml(text, {
          lang: languages.includes(lang) ? lang : 'text',
          theme,
          transformers: [{ pre(node) { delete node.properties.style; } }],
        });
        return `<div class="docs-code-block"><div class="docs-code-toolbar"><span>${escapeHtml(lang || 'text')}</span>${copyButton(t.copy, t.copied, 'code')}</div>${code}</div>`;
      },
      blockquote({ tokens }) {
        return `<aside class="docs-callout"><span aria-hidden="true">i</span><div>${this.parser.parse(tokens)}</div></aside>`;
      },
      table(token) {
        return `<div class="docs-table" tabindex="0">${Renderer.prototype.table.call(this, token)}</div>`;
      },
    },
  });
  const article = markdown.parse(page.body);
  const description = markdown.parseInline(page.description);
  const tocLinks = toc.map(({ id, level, text }) => `<a href="#${id}"${level === 3 ? ' class="docs-toc-nested"' : ''}>${escapeHtml(text)}</a>`).join('');
  const group = groups.find(({ routes }) => routes.includes(page.route));
  const nav = groups.map((group) => `<div class="docs-nav-group"><p>${group[page.locale]}</p>${group.routes.filter((route) => route !== skillRoute).map((route) => {
    const chapter = chapters.find((item) => item.route === route);
    return `<a href="${chapter.href}"${chapter === page ? ' aria-current="page"' : ''}>${escapeHtml(chapter.title)}</a>`;
  }).join('')}</div>`).join('');
  const paginated = chapters.filter((chapter) => chapter === page || chapter.route !== skillRoute);
  const index = paginated.indexOf(page);
  const pagination = [paginated[index - 1], paginated[index + 1]].map((chapter, position) => chapter
    ? `<a href="${chapter.href}"${position ? ' class="docs-next"' : ''}><span>${position ? t.next : t.previous}</span><strong>${escapeHtml(chapter.title)}</strong></a>`
    : '<div></div>').join('');

  return `<!doctype html>
<html lang="${t.lang}" class="docs-site inner-site">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/svg+xml" href="/antv.svg">
  ${seo}
  <link rel="stylesheet" href="/docs.css">
  <script type="module" src="/utils/docs.ts"></script>
</head>
<body>
  ${header(page.locale, section, { subpath, mainId: 'docs-content' })}
  <details class="docs-mobile-nav">
    <summary><span aria-hidden="true">☰</span> ${t.browse} <span aria-hidden="true">⌄</span></summary>
    <nav aria-label="${t.chapters}">${nav}</nav>
  </details>
  <div class="docs-layout">
    <aside class="docs-sidebar">
      <a class="docs-sidebar-label" href="${url('/documentation/')}"><span class="docs-book-icon" aria-hidden="true">▤</span> ${t.docs}</a>
      <nav aria-label="${t.chapters}">${nav}</nav>
      <div class="docs-sidebar-footer" lang="en"><span class="docs-status-dot"></span> Bring Geospatial Data to Life</div>
    </aside>
    <main class="docs-main" id="docs-content">
      <div class="docs-page-toolbar">
        <div class="docs-eyebrow">${group[page.locale]}</div>
        ${copyButton(t.copyPage, t.copied, 'page')}
      </div>
      <h1>${escapeHtml(page.title)}</h1>
      <p class="docs-description">${description}</p>
      ${tocLinks ? `<details class="docs-inline-toc">
        <summary>${t.toc}</summary>
        <nav aria-label="${t.toc}">${tocLinks}</nav>
      </details>` : ''}
      <article class="docs-prose${page.route === '/documentation/' ? ' docs-overview' : ''}">${article}</article>
      <div class="docs-page-meta"><a href="${github}/edit/v3/${page.file}">${t.edit} <span aria-hidden="true">↗</span></a></div>
      <nav class="docs-pagination" aria-label="${t.chapters}">${pagination}</nav>
      <footer class="docs-footer"><span>${t.footer}</span><a href="${github}">L7 on GitHub</a></footer>
      <textarea id="docs-markdown" hidden>${escapeHtml(page.source)}</textarea>
    </main>
    ${toc.length ? `<aside class="docs-toc">
      <nav aria-label="${t.toc}">
        <p><span aria-hidden="true">≡</span> ${t.toc}</p>
        ${tocLinks}
      </nav>
      <a class="docs-help-link" href="${github}/issues">${t.help} <span aria-hidden="true">↗</span></a>
    </aside>` : ''}
  </div>
</body>
</html>`;
}

export function generateDocumentation(root) {
  const pages = Object.keys(localeCopy).flatMap((locale) => {
    const prefix = locale === 'zh' ? '/zh/' : '/';
    return groups.flatMap(({ routes }) => routes.map((route) => {
      const slug = route.slice(1, -1).replace(/^documentation\/?/, '') || 'overview';
      const href = localized(prefix, route);
      const file = `site/content/docs/${locale}/${slug.replaceAll('/', '-')}.md`;
      return { locale, route, href, root: prefix, file, entry: resolve(root, '.' + href, 'index.html') };
    }));
  });
  const entries = new Map(pages.map((page) => [page.entry, page]));
  const routes = new Map(pages.map((page) => [page.href, page]));
  let highlighter;

  async function render(page, watch) {
    const chapters = await Promise.all(pages.filter(({ locale }) => locale === page.locale).map(async (chapter) => {
      const filename = resolve(root, '..', chapter.file);
      watch?.(filename);
      const source = (await readFile(filename, 'utf8')).replaceAll('\r\n', '\n').trim();
      const [heading, description, ...body] = source.split(/\n\n/);
      return { ...chapter, source, title: heading.slice(2), description, body: body.join('\n\n') };
    }));
    highlighter ??= createHighlighter({ themes: [theme], langs: languages });
    return renderPage(chapters.find(({ href }) => href === page.href), chapters, await highlighter);
  }

  return {
    input: [...entries.keys()],
    paths: [...routes.keys()],
    plugin: {
      name: 'l7-docs',
      resolveId(id) {
        if (entries.has(id)) return id;
      },
      load(id) {
        const page = entries.get(id);
        if (page) return render(page, (file) => this.addWatchFile(file));
      },
      configureServer(server) {
        server.watcher.add(resolve(root, 'content/docs'));
        server.watcher.on('change', (file) => {
          if (file.startsWith(resolve(root, 'content/docs') + '/') && file.endsWith('.md')) {
            server.ws.send({ type: 'full-reload' });
          }
        });
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next();
          const path = new URL(req.url, 'http://localhost').pathname;
          const page = routes.get(path.replace(/(?:\/index\.html|\/?$)/, '/'));
          if (!page) return next();
          try {
            const html = await server.transformIndexHtml(page.href, await render(page));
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

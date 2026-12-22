import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Lexer, Marked, Parser, Renderer, TextRenderer } from 'marked';
import groups from '../content/chapters.json' with { type: 'json' };
import { github } from '../content/navigation.mjs';
import { documentationSeoDescriptions } from '../content/seo.mjs';
import { architectureSvg } from './architecture.mjs';
import { copyButton, createCodeHighlighter, renderCodeBlock } from './code-block.mjs';
import { header } from './header.mjs';
import { escapeHtml } from './html.mjs';
import { renderSeo, siteUrl } from './seo.mjs';

const textParser = new Parser();
const textRenderer = new TextRenderer();
textRenderer.link = ({ tokens }) => textParser.parseInline(tokens, textRenderer);
const localeCopy = {
  zh: {
    lang: 'zh-CN', docs: '文档',
    browse: '浏览文档', chapters: '文档章节', toc: '本页内容', help: '有问题？',
    copy: '复制', copied: '已复制', copyPage: '复制页面', edit: '编辑此页',
    previous: '上一页', next: '下一页', footer: 'AntV · L7 文档',
  },
  en: {
    lang: 'en', docs: 'Docs',
    browse: 'Browse documentation', chapters: 'Documentation chapters', toc: 'On this page', help: 'Have a question?',
    copy: 'Copy', copied: 'Copied', copyPage: 'Copy page', edit: 'Edit page',
    previous: 'Previous', next: 'Next', footer: 'AntV · L7 Docs',
  },
};

function localized(root, path) {
  return root === '/' ? path : root.slice(0, -1) + path;
}

function plainText(markdown) {
  return textParser.parseInline(Lexer.lexInline(markdown), textRenderer);
}

function renderPage(page, chapters, highlighter) {
  const t = localeCopy[page.locale];
  const section = 'documentation';
  const subpath = page.route.slice(section.length + 2);
  const seo = renderSeo({
    locale: page.locale, section, subpath, pageName: page.title, type: 'article',
    title: `${page.title} · L7 3.0 ${t.docs}`,
    description: documentationSeoDescriptions[page.locale][page.route]
      ?? plainText(page.description),
  });
  const url = (path) => localized(page.root, path);
  const toc = [];
  const ids = new Set();
  const markdown = new Marked({
    walkTokens(token) {
      if (token.type === 'link' && /^\/(documentation|examples|blog)\//.test(token.href)) {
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
      code(token) {
        return renderCodeBlock(token, highlighter, t);
      },
      html({ text }) {
        return text.trim() === '<!-- l7-architecture -->'
          ? `<figure class="docs-architecture">${architectureSvg(page.locale)}</figure>`
          : text;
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
  const nav = groups.map((group) => `<div class="docs-nav-group"><p>${group[page.locale]}</p>${group.routes.map((route) => {
    const chapter = chapters.find((item) => item.route === route);
    return `<a href="${chapter.href}"${chapter === page ? ' aria-current="page"' : ''}>${escapeHtml(chapter.title)}</a>`;
  }).join('')}</div>`).join('');
  const index = chapters.indexOf(page);
  const pagination = [chapters[index - 1], chapters[index + 1]].map((chapter, position) => chapter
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
        <div class="docs-page-actions">
          ${copyButton(t.copyPage, t.copied, 'page')}
          <a class="docs-edit-page" href="${github}/edit/v3/${page.file}">${t.edit} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <h1>${escapeHtml(page.title)}</h1>
      <p class="docs-description">${description}</p>
      ${tocLinks ? `<details class="docs-inline-toc">
        <summary>${t.toc}</summary>
        <nav aria-label="${t.toc}">${tocLinks}</nav>
      </details>` : ''}
      <article class="docs-prose${page.route === '/documentation/' ? ' docs-overview' : ''}">${article}</article>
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

function markdownForIndex(page) {
  return page.source.replace(/\]\((\/(?:documentation|examples|blog)\/[^)\s]*)(?=[)\s])/g, (_, href) => {
    const url = new URL(localized(page.root, href), siteUrl);
    if (href.startsWith('/documentation/') && url.pathname.endsWith('/')) url.pathname += 'index.md';
    return `](${url.href}`;
  }) + '\n';
}

function indexTopics(page) {
  const topics = new Set();
  for (const token of Lexer.lex(page.body)) {
    if (token.type === 'heading') topics.add(token.text);
    if (token.type === 'paragraph' && token.tokens[0]?.type === 'html' && /^<span id="/.test(token.tokens[0].text)) {
      const term = token.tokens.find(({ type }) => type === 'codespan');
      if (term) topics.add(`\`${term.text}\``);
    }
  }
  return [...topics].join(page.locale === 'zh' ? '、' : ', ');
}

function renderIndex(chaptersByLocale) {
  const lines = [
    '# AntV L7 3.0 Documentation', '',
    '> AntV L7 3.0 is an open-source browser engine for geospatial visualization. The `@antv/l7` package exposes `Map` for coordinating basemaps, layers, and components.',
    '', 'Use this index for L7 3.0, not the separate 2.x reference. Each entry links to the full Markdown page, including its API tables and examples. Choose the English or Chinese section that matches the request.',
    '', '本索引对应 L7 3.0。每条链接提供完整的 Markdown 文档，包含 API、配置表和案例。可按请求语言选择中文或英文，并用条目中的主题定位所需内容。',
  ];
  const chapters = new Map(chaptersByLocale);
  for (const locale of ['zh', 'en']) {
    const zh = locale === 'zh';
    lines.push('', zh ? '## 中文' : '## English', '');
    for (const page of chapters.get(locale)) {
      const summary = plainText(page.description).replace(/\s+/g, ' ').trim();
      const topics = indexTopics(page);
      const detail = topics ? (zh ? ` 主题：${topics}。` : ` Topics: ${topics}.`) : '';
      lines.push(`- [${page.title}](${siteUrl}${page.href}index.md): ${summary}${detail}`);
    }
    lines.push(zh
      ? `- [在线示例](${siteUrl}/zh/examples/): 可运行的地图和可编辑的示例代码。`
      : `- [Live examples](${siteUrl}/examples/): Runnable maps and editable source code.`);
  }
  return lines.join('\n') + '\n';
}

export function generateDocumentation(root) {
  const locales = ['en', 'zh'];
  const pages = locales.flatMap((locale) => {
    const prefix = locale === 'zh' ? '/zh/' : '/';
    return groups.flatMap(({ routes }) => routes.map((route) => {
      const slug = route.slice('/documentation/'.length, -1) || 'overview';
      const href = localized(prefix, route);
      const file = `site/content/docs/${locale}/${slug.replaceAll('/', '-')}.md`;
      return { locale, route, href, root: prefix, file, entry: resolve(root, '.' + href, 'index.html') };
    }));
  });
  const entries = new Map(pages.map((page) => [page.entry, page]));
  const routes = new Map(pages.map((page) => [page.href, page]));
  const drawAliases = new Map(pages.filter(({ route }) => route === '/documentation/draw/')
    .map(({ href, locale }) => [`${href}configuration/`, { href, locale }]));
  const buildChapters = new Map();
  let highlighter;

  function readChapters(locale) {
    return Promise.all(pages.filter((chapter) => chapter.locale === locale).map(async (chapter) => {
      const source = (await readFile(resolve(root, '..', chapter.file), 'utf8')).replaceAll('\r\n', '\n').trim();
      const [heading, description, ...body] = source.split(/\n\n/);
      return { ...chapter, source, title: heading.slice(2), description, body: body.join('\n\n') };
    }));
  }

  async function render(page, chapters) {
    highlighter ??= createCodeHighlighter();
    return renderPage(chapters.find(({ href }) => href === page.href), chapters, await highlighter);
  }

  return {
    input: [...entries.keys()],
    paths: [...routes.keys()],
    plugin: {
      name: 'l7-docs',
      buildStart() {
        buildChapters.clear();
        for (const page of pages) this.addWatchFile(resolve(root, '..', page.file));
      },
      resolveId(id) {
        if (entries.has(id)) return id;
      },
      load(id) {
        const page = entries.get(id);
        if (!page) return;
        if (!buildChapters.has(page.locale)) buildChapters.set(page.locale, readChapters(page.locale));
        return buildChapters.get(page.locale).then((chapters) => render(page, chapters));
      },
      async generateBundle() {
        const chaptersByLocale = await Promise.all(locales.map(async (locale) => [locale, await buildChapters.get(locale)]));
        for (const [, chapters] of chaptersByLocale) {
          for (const page of chapters) {
            this.emitFile({ type: 'asset', fileName: page.href.slice(1) + 'index.md', source: markdownForIndex(page) });
          }
        }
        for (const [alias, { href, locale }] of drawAliases) {
          const title = locale === 'zh' ? '地图绘制' : 'Map drawing';
          const target = `${href}#drawconfig`;
          this.emitFile({
            type: 'asset', fileName: alias.slice(1) + 'index.html',
            source: `<!doctype html><html lang="${localeCopy[locale].lang}"><head><meta charset="utf-8"><title>${title}</title><link rel="canonical" href="${siteUrl}${href}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">${title}</a></body></html>`,
          });
          this.emitFile({
            type: 'asset', fileName: alias.slice(1) + 'index.md',
            source: `# ${title}\n\n[${title}](${siteUrl}${href}index.md)\n`,
          });
        }
        this.emitFile({ type: 'asset', fileName: 'llms.txt', source: renderIndex(chaptersByLocale) });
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
          const route = path.replace(/(?:\/index\.(?:html|md)|\/?$)/, '/');
          const alias = drawAliases.get(route);
          if (alias) {
            res.writeHead(308, { Location: alias.href + (path.endsWith('/index.md') ? 'index.md' : '#drawconfig') });
            return res.end();
          }
          const page = routes.get(route);
          if (!page && path !== '/llms.txt') return next();
          try {
            if (path === '/llms.txt') {
              const chapters = await Promise.all(locales.map(async (locale) => [locale, await readChapters(locale)]));
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              return res.end(renderIndex(chapters));
            }
            const chapters = await readChapters(page.locale);
            if (path.endsWith('/index.md')) {
              res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
              return res.end(markdownForIndex(chapters.find(({ href }) => href === page.href)));
            }
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(await server.transformIndexHtml(page.href, await render(page, chapters)));
          } catch (error) {
            next(error);
          }
        });
      },
    },
  };
}

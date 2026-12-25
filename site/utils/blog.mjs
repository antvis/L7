import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Marked } from 'marked';
import { navigation } from '../content/navigation.mjs';
import { createCodeHighlighter, renderCodeBlock } from './code-block.mjs';
import { header, href } from './header.mjs';
import { escapeHtml } from './html.mjs';
import { renderSeo } from './seo.mjs';

const posts = [{
  id: 'ancient-china-atlas', slug: 'ancient-china-atlas', date: '2026-12-18',
  image: '/atlas-data/preview.webp', preview: { zh: '/maps/jiangshan/', en: '/maps/jiangshan/?lang=en' },
  caption: { zh: '公元 741 年的唐朝疆域示意图', en: 'Schematic map of Tang territory in 741 CE' },
}, {
  id: 'v3', slug: 'l7-3-0-preview', date: '2026-12-11', example: 'scene-china-migration-glow',
  caption: { zh: '在高德底图上绘制的城市迁徙弧线', en: 'City migration arcs drawn over an AMap basemap' },
}, {
  id: 'compliant-maps', slug: 'china-compliant-maps', date: '2026-12-18', example: 'tianditu-sdk',
  caption: { zh: '在天地图 JavaScript SDK 上查看川滇及周边地震的震级与震源深度', en: 'Earthquake magnitude and depth near Sichuan and Yunnan on the Tianditu JavaScript SDK' },
}];
const languages = { zh: 'zh-CN', en: 'en' };
const blogIntro = { zh: '版本动态、设计思考和地图案例。', en: 'Release updates, design notes, and map stories.' };
const clipboard = { zh: { copy: '复制', copied: '已复制' }, en: { copy: 'Copy', copied: 'Copied' } };

function renderPage(locale, post, articles, highlighter) {
  const indexHref = href(locale, 'blog');
  const blogTitle = navigation[locale].pages.blog;
  const postHref = ({ slug }) => indexHref + slug + '/';
  const cover = ({ image, example }) => image ?? `/examples/${example}.webp`;
  const previewHref = ({ preview, example }) => preview?.[locale] ?? href(locale, 'examples') + example + '/';
  const dateFormatter = new Intl.DateTimeFormat(languages[locale], { dateStyle: 'long', timeZone: 'UTC' });
  const date = (value) => {
    const day = new Date(value);
    const label = locale === 'zh'
      ? dateFormatter.formatToParts(day).map((part) => part.value).join(' ')
      : dateFormatter.format(day);
    return `<time datetime="${value}">${label}</time>`;
  };
  const markdown = new Marked({
    walkTokens(token) {
      if (locale === 'zh' && token.type === 'link' && /^\/(documentation|api|examples|blog)\//.test(token.href)) {
        token.href = '/zh' + token.href;
      }
    },
    renderer: {
      code(token) {
        return renderCodeBlock(token, highlighter, clipboard[locale]);
      },
    },
  });
  const subpath = post ? post.slug + '/' : '';
  const seo = renderSeo({
    locale, section: 'blog', subpath, ...(post ? {
      title: `${post.title} · AntV L7`, description: post.summary.replaceAll('`', ''),
      type: 'article', pageName: post.title, image: cover(post), imageAlt: post.caption[locale],
    } : { title: `L7 ${blogTitle} · AntV`, description: blogIntro[locale] }),
  });
  const main = post ? `<article>
      <a class="blog-back" href="${indexHref}"><span aria-hidden="true">&larr;</span> ${blogTitle}</a>
      <header class="blog-heading">
        <h1>${escapeHtml(post.title)}</h1>
        ${date(post.date)}
        <p class="docs-description">${markdown.parseInline(post.summary)}</p>
        ${post.preview ? `<p><a class="blog-preview" href="${previewHref(post)}">${locale === 'zh' ? '打开交互地图' : 'Open the interactive map'} <span aria-hidden="true">&nearr;</span></a></p>` : ''}
      </header>
      <figure class="blog-cover">
        <img src="${cover(post)}" alt="${escapeHtml(post.caption[locale])}" width="800" height="500">
        <figcaption>${post.preview ? escapeHtml(post.caption[locale]) : `<a href="${previewHref(post)}">${locale === 'zh' ? '查看示例：' : 'Explore the example: '}${escapeHtml(post.caption[locale])} <span aria-hidden="true">&nearr;</span></a>`}</figcaption>
      </figure>
      <div class="docs-prose">${markdown.parse(post.body)}</div>
    </article>` : `<h1>${blogTitle}</h1>
    <p class="docs-description">${blogIntro[locale]}</p>
    ${articles.map((item) => `<article class="blog-item" id="${item.id}">
      <img src="${cover(item)}" alt="" width="800" height="500">
      <div>
        ${date(item.date)}
        <h2><a href="${postHref(item)}">${escapeHtml(item.title)}</a></h2>
        <p>${markdown.parseInline(item.summary)}</p>
      </div>
    </article>`).join('')}`;

  return `<!doctype html>
<html lang="${languages[locale]}" class="docs-site inner-site blog-site">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/svg+xml" href="/antv.svg">
  ${seo}
  <link rel="stylesheet" href="/blog.css">
  <script type="module">
    import '/utils/docs.ts';
    import { footer } from '/utils/shell.ts';
    document.body.insertAdjacentHTML('beforeend', footer('${locale}', 'blog'));
  </script>
</head>
<body>
  ${header(locale, 'blog', { subpath })}
  <main id="main" class="blog-main container${post ? ' blog-detail' : ''}">${main}</main>
</body>
</html>`;
}

export function generateBlog(root) {
  const pages = Object.keys(languages).flatMap((locale) => [undefined, ...posts].map((post) => ({
    locale, post, path: href(locale, 'blog') + (post ? post.slug + '/' : ''),
  })));
  const entries = new Map(pages.map((page) => [resolve(root, '.' + page.path, 'index.html'), page]));
  const routes = new Map(pages.map((page) => [page.path, page]));
  let highlighter;

  async function render({ locale, post }, watch) {
    const items = post ? [post] : [...posts].sort((a, b) => b.date.localeCompare(a.date));
    const articles = await Promise.all(items.map(async (item) => {
      const file = resolve(root, 'content', `blog-${item.slug}.${locale}.md`);
      watch?.(file);
      const [heading, summary, ...body] = (await readFile(file, 'utf8')).trim().split(/\r?\n\r?\n/);
      return { ...item, title: heading.slice(2), summary, body: body.join('\n\n') };
    }));
    highlighter ??= createCodeHighlighter();
    return renderPage(locale, post ? articles[0] : undefined, articles, await highlighter);
  }

  return {
    input: [...entries.keys()],
    paths: [...routes.keys()],
    plugin: {
      name: 'l7-blog',
      resolveId(id) {
        if (entries.has(id)) return id;
      },
      load(id) {
        const page = entries.get(id);
        if (page) return render(page, (file) => this.addWatchFile(file));
      },
      configureServer(server) {
        server.watcher.on('change', (file) => {
          if (file.startsWith(resolve(root, 'content', 'blog-')) && file.endsWith('.md')) {
            server.ws.send({ type: 'full-reload' });
          }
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

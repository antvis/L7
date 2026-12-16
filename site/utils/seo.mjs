import { resolve } from 'node:path';
import { navigation } from '../content/navigation.mjs';
import { staticPageSeo } from '../content/seo.mjs';
import { href } from './header.mjs';
import { escapeHtml } from './html.mjs';

export const siteUrl = 'https://l7.antv.vision';
const siteName = 'AntV L7';
const languages = { en: 'en', zh: 'zh-CN' };
const ogLocales = { en: 'en_US', zh: 'zh_CN' };
const globeAlt = { en: 'Nighttime Earth and flight routes rendered with AntV L7', zh: '使用 AntV L7 渲染的夜光地球与航线' };

export function renderSeo({
  locale, section, subpath = '', title, description, type = 'website',
  image = '/examples/scene-night-lights-flights.webp', imageAlt = globeAlt[locale], pageName,
}) {
  const enUrl = siteUrl + href('en', section) + subpath;
  const zhUrl = siteUrl + href('zh', section) + subpath;
  const url = locale === 'zh' ? zhUrl : enUrl;
  const altLocale = locale === 'zh' ? 'en' : 'zh';
  const imageUrl = siteUrl + image;
  const labels = navigation[locale].pages;
  const breadcrumbs = [[labels.home, siteUrl + href(locale)], [labels[section], siteUrl + href(locale, section)]];
  if (subpath) breadcrumbs.push([pageName, url]);
  const structuredData = section === 'home'
    ? { '@type': 'WebSite', name: siteName, alternateName: 'L7', url: siteUrl + '/' }
    : {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map(([name, item], index) => ({
        '@type': 'ListItem', position: index + 1, name, item,
      })),
    };
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', ...structuredData }).replaceAll('<', '\\u003c');

  return `<title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link vite-ignore rel="canonical" href="${escapeHtml(url)}">
  <link vite-ignore rel="alternate" hreflang="${languages.en}" href="${escapeHtml(enUrl)}">
  <link vite-ignore rel="alternate" hreflang="${languages.zh}" href="${escapeHtml(zhUrl)}">
  <link vite-ignore rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}">
  <meta property="og:site_name" content="${siteName}">
  <meta property="og:type" content="${type}">
  <meta property="og:locale" content="${ogLocales[locale]}">
  <meta property="og:locale:alternate" content="${ogLocales[altLocale]}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(url)}">
  <meta property="og:image" content="${escapeHtml(imageUrl)}">
  <meta property="og:image:alt" content="${escapeHtml(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(imageUrl)}">
  <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}">
  <script type="application/ld+json">${jsonLd}</script>`;
}

export function generateSiteSeo(root, routes) {
  const entries = new Map();
  const paths = new Set(routes);
  for (const [locale, pages] of Object.entries(staticPageSeo)) {
    for (const [section, seo] of Object.entries(pages)) {
      const path = href(locale, section);
      paths.add(path);
      entries.set(resolve(root, '.' + path, 'index.html'), { locale, section, ...seo });
    }
  }
  const sitemapUrl = siteUrl + '/sitemap.xml';
  const sitemapEntries = [...paths].sort().map((path) => `  <url><loc>${escapeHtml(siteUrl + path)}</loc></url>`).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

  return {
    input: [...entries.keys()],
    plugin: {
      name: 'l7-seo',
      transformIndexHtml: {
        order: 'pre',
        handler(html, { filename }) {
          const page = entries.get(resolve(filename));
          return page ? html.replace('<!-- seo -->', () => renderSeo(page)) : html;
        },
      },
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next();
          if (new URL(req.url, siteUrl).pathname !== '/sitemap.xml') return next();
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(req.method === 'HEAD' ? undefined : sitemap);
        });
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
        this.emitFile({
          type: 'asset', fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`,
        });
      },
    },
  };
}

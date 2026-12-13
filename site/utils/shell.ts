import { copy, github, type Locale, type Page } from '../content';
import { brand, href } from './header.mjs';

export function footer(locale: Locale, page: Page): string {
  const t = copy[locale];
  const docs = href(locale, 'documentation');
  const showSlogan = page === 'home' || page === 'examples';
  const groups = [
    [
      [t.pages.documentation, docs],
      [t.quickstart, docs + 'quickstart/'],
      [t.pages.api, href(locale, 'api')],
      ['llms.txt', '/llms.txt'],
    ],
    [['GitHub', github], ['Issues', github + '/issues'], ['Discussions', github + '/discussions']],
    [
      ['G2', 'https://g2.antv.antgroup.com/'],
      ['G6', 'https://g6.antv.antgroup.com/'],
      ['AVA', 'https://ava.antv.antgroup.com/'],
      ['Infographic', 'https://infographic.antv.vision/'],
    ],
  ];

  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">${brand(locale)}<p>${t.tagline}</p></div>
        ${groups.map((links, index) => `<nav aria-label="${t.footer[index]}">
          <h2>${t.footer[index]}</h2>
          <ul>${links.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul>
        </nav>`).join('')}
      </div>
      <div class="footer-bottom">AntV · L7${showSlogan ? ' · <span lang="en">Bring Geospatial Data to Life</span>' : ''}</div>
    </div>
  </footer>`;
}

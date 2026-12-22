// @ts-check

import { github, navigation, pages } from '../content/navigation.mjs';

/** @typedef {import('../content/navigation.mjs').Locale} Locale */
/** @typedef {import('../content/navigation.mjs').Page} Page */

/** @param {Locale} locale @param {Page} page */
export function href(locale, page = 'home') {
  const root = locale === 'zh' ? '/zh/' : '/';
  if (page === 'skill') return root + 'documentation/skill/';
  if (page === 'api') return root + 'documentation/advanced/api/';
  return page === 'home' ? root : root + page + '/';
}

/** @param {Locale} locale */
export function brand(locale) {
  return `<a class="brand" href="${href(locale)}" aria-label="L7 · ${navigation[locale].pages.home}">
    <img src="/antv.svg" width="38" height="34" alt="" />
    <span>L7</span>
  </a>`;
}

/** @param {Locale} locale @param {Page} page */
export function header(locale, page, { subpath = '', mainId = 'main' } = {}) {
  const t = navigation[locale];
  const other = locale === 'zh' ? 'en' : 'zh';
  const languageLabel = other === 'en' ? 'Switch to English' : '切换到中文';
  const currentPath = href(locale, page) + subpath;
  const currentPage = pages.find((item) => href(locale, item) === currentPath) ?? page;
  const links = pages.map((item) => `<a href="${href(locale, item)}"${item === currentPage ? ' aria-current="page"' : ''}>${t.pages[item]}</a>`).join('');

  return `<a class="skip-link" href="#${mainId}">${t.skip}</a>
    <header class="site-header">
      <div class="header-inner">
        ${brand(locale)}
        <nav class="desktop-nav" aria-label="${t.mainNav}">${links}</nav>
        <div class="header-actions">
          <a class="header-icon" href="${href(other, page)}${subpath}" lang="${other === 'zh' ? 'zh-CN' : 'en'}" hreflang="${other}" aria-label="${languageLabel}" title="${languageLabel}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3 12h18" />
            </svg>
          </a>
          <a class="header-icon" href="${github}" aria-label="L7 on GitHub" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.59 9.59 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
            </svg>
          </a>
          <details class="mobile-nav">
            <summary aria-label="${t.menu}"><span aria-hidden="true"></span></summary>
            <nav aria-label="${t.mainNav}">${links}</nav>
          </details>
          <a class="header-version" href="https://l7-2.x.antv.vision/" target="_blank" rel="noopener">L7 2.x</a>
        </div>
      </div>
    </header>`;
}

export function initHeader() {
  const menu = document.querySelector('.site-header .mobile-nav');
  if (!(menu instanceof HTMLDetailsElement)) return;
  menu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
}

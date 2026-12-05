import { type Locale, type Page } from './content';
import { blog, footer, header, home, initHeader } from './utils';
import './styles.css';

const locale: Locale = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const page: Page = location.pathname.split('/').includes('blog') ? 'blog' : 'home';
const render = page === 'blog' ? blog : home;
const site = document.querySelector('#site')!;
site.innerHTML = header(locale, page) + render(locale) + footer(locale, page);

const heroMap = document.querySelector<HTMLElement>('[data-hero-map]');
if (heroMap) {
  void import('./utils/hero-map')
    .then(({ mountHeroMap }) => mountHeroMap(heroMap))
    .catch((error: unknown) => console.warn('Could not render the L7 hero map', error));
}

if (page === 'home') {
  const siteHeader = document.querySelector('header')!;
  const updateHeader = () => {
    siteHeader.dataset.scrolled = String(window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

initHeader();

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

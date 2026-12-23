import { type Locale } from './content';
import { footer, header, home, initHeader } from './utils';
import './styles.css';

const locale: Locale = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const site = document.querySelector('#site')!;
if (!site.hasChildNodes()) {
  site.innerHTML = header(locale, 'home') + home(locale) + footer(locale, 'home');
}

const heroMap = document.querySelector<HTMLElement>('[data-hero-map]');
if (heroMap) {
  void import('./utils/hero-map')
    .then(({ mountHeroMap }) => mountHeroMap(heroMap))
    .catch((error: unknown) => console.warn('Could not render the L7 hero map', error));
}

const siteHeader = document.querySelector('header')!;
const updateHeader = () => {
  siteHeader.dataset.scrolled = String(window.scrollY > 24);
};
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

initHeader();

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

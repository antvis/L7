import { exampleCategories } from '../content/examples.mjs';
import { footer } from './shell';
import { initHeader } from './header.mjs';
import '../styles.css';
import '../examples.css';

initHeader();

const locale = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const gallery = document.querySelector<HTMLElement>('[data-example-gallery]');
if (gallery) {
  const filters = gallery.querySelector<HTMLElement>('.example-filters')!;
  const grid = gallery.querySelector<HTMLElement>('.example-grid')!;
  const buttons = filters.querySelectorAll<HTMLButtonElement>('[data-example-filter]');
  const cards = gallery.querySelectorAll<HTMLElement>('[data-example-category]');
  const url = new URL(location.href);
  const select = (filter: string) => {
    grid.dataset.filter = filter;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.exampleFilter === filter));
    }
    for (const card of cards) {
      card.hidden = filter !== 'all' && card.dataset.exampleCategory !== filter;
    }
  };
  const current = url.searchParams.get('category');
  select(exampleCategories.find((filter) => filter === current) ?? 'all');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.exampleFilter!;
      select(filter);
      if (filter === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', filter);
      history.replaceState(null, '', url);
    });
  }
  filters.hidden = false;
  document.body.insertAdjacentHTML('beforeend', footer(locale, 'examples'));
} else {
  void import('./example-editor').then(({ mountExampleEditor }) => mountExampleEditor(locale));
}

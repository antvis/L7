import { exampleCategories } from '../content/examples.mjs';
import { footer } from './shell';
import { initHeader } from './header.mjs';

function initMasonry(grid: HTMLElement, cards: NodeListOf<HTMLElement>) {
  const layout = () => {
    const style = getComputedStyle(grid);
    const columns = Number(style.getPropertyValue('--example-columns'));
    const gap = parseFloat(style.rowGap);
    grid.toggleAttribute('data-masonry', columns > 1);
    if (columns === 1) return;

    const visibleCards = Array.from(cards).filter((card) => !card.hidden);
    const heights = visibleCards.map((card) => card.getBoundingClientRect().height);
    const offsets = new Array<number>(columns).fill(0);
    visibleCards.forEach((card, index) => {
      const column = index % columns;
      card.style.setProperty('--masonry-column', String(column));
      card.style.setProperty('--masonry-offset', `${offsets[column]}px`);
      offsets[column] += heights[index] + gap;
    });
    grid.style.setProperty('--masonry-height', `${Math.max(0, Math.max(...offsets) - gap)}px`);
  };

  const observer = new ResizeObserver(() => requestAnimationFrame(layout));
  observer.observe(grid);
  for (const card of cards) observer.observe(card);
  return layout;
}

initHeader();

const locale = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const gallery = document.querySelector<HTMLElement>('[data-example-gallery]');
if (gallery) {
  const filters = gallery.querySelector<HTMLElement>('.example-filters')!;
  const grid = gallery.querySelector<HTMLElement>('.example-grid')!;
  const buttons = filters.querySelectorAll<HTMLButtonElement>('[data-example-filter]');
  const cards = gallery.querySelectorAll<HTMLElement>('[data-example-category]');
  const layout = initMasonry(grid, cards);
  const url = new URL(location.href);
  const select = (filter: string) => {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.exampleFilter === filter));
    }
    for (const card of cards) {
      card.hidden = filter !== 'all' && card.dataset.exampleCategory !== filter;
    }
    layout();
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

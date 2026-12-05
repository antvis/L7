import '../docs.css';
import { initHeader } from './header.mjs';

initHeader();

const sidebar = document.querySelector<HTMLElement>('.docs-sidebar');
const menu = document.querySelector<HTMLDetailsElement>('.docs-mobile-nav');

function revealChapter(container: HTMLElement | null | undefined) {
  const active = container?.querySelector('[aria-current="page"]');
  if (!container?.clientHeight || !active) return;
  const item = active.getBoundingClientRect();
  const viewport = container.getBoundingClientRect();
  if (item.top < viewport.top + 16) container.scrollTop += item.top - viewport.top - 16;
  else if (item.bottom > viewport.bottom - 16) container.scrollTop += item.bottom - viewport.bottom + 16;
}

revealChapter(sidebar);
menu?.addEventListener('toggle', () => {
  if (menu.open) revealChapter(menu.querySelector('nav'));
});
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});

const links = [...document.querySelectorAll<HTMLAnchorElement>('.docs-toc nav > a')];
const headings = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1)))!);
let frame = 0;
let currentLink: HTMLAnchorElement | undefined;

function updateOutline() {
  frame = 0;
  let current = 0;
  for (const [index, heading] of headings.entries()) {
    if (heading.getBoundingClientRect().top > 150) break;
    current = index;
  }
  if (links[current] === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  currentLink = links[current];
  currentLink?.setAttribute('aria-current', 'location');
}

updateOutline();
window.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(updateOutline);
}, { passive: true });

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const label = button.querySelector('span')!;
  const initialLabel = label.textContent;
  let reset: number;
  button.addEventListener('click', async () => {
    const text = button.dataset.copy === 'page'
      ? document.querySelector<HTMLTextAreaElement>('#docs-markdown')!.value
      : button.closest('.docs-code-block')!.querySelector('code')!.textContent;
    try {
      await navigator.clipboard.writeText(text ?? '');
      label.textContent = button.dataset.copied!;
    } catch {
      label.textContent = document.documentElement.lang === 'zh-CN' ? '复制失败' : 'Copy failed';
    }
    window.clearTimeout(reset);
    reset = window.setTimeout(() => { label.textContent = initialLabel; }, 1600);
  });
}

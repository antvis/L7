import type { DrawControlButton } from '../types';

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICON_CONTENT: Record<DrawControlButton, string> = {
  edit: '<path d="m4 20 4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z"/><path d="m14 7 3 3"/>',
  select: '<path d="m4 3 7.5 17 2.4-6.6L20 11 4 3Z"/><path d="m14 14 5 5"/>',
  point: '<path d="M19 10c0 4.8-7 11-7 11S5 14.8 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2" fill="currentColor" stroke="none"/>',
  line: '<path d="M5 18 19 5"/><circle cx="5" cy="18" r="2" fill="currentColor" stroke="none"/><circle cx="19" cy="5" r="2" fill="currentColor" stroke="none"/>',
  polygon: '<path d="m12 3 8 5.5-3 10H7l-3-10L12 3Z"/>',
  rectangle: '<rect x="4" y="6" width="16" height="12" rx="1"/>',
  circle: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  undo: '<path d="M9 7 4 12l5 5"/><path d="M4 12h9a6 6 0 0 1 6 6"/>',
  redo: '<path d="m15 7 5 5-5 5"/><path d="M20 12h-9a6 6 0 0 0-6 6"/>',
  delete: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
  clear: '<path d="m6 6 12 12M18 6 6 18"/>',
};

/** Built-in SVG icons inherit the button's currentColor. */
export function createDrawIcon(name: DrawControlButton): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('l7-draw-icon');
  svg.innerHTML = ICON_CONTENT[name];
  return svg;
}

const GLYPHS = {
  pin: 'M12 12h.01',
  flag: 'M8 17V7m0 1c3-3 5 3 9 0v6c-4 3-6-3-9 0',
  car: 'm6 11 1.5-3.5h9L18 11m-12 0h12v5H6zm1 5v1.5m10-1.5v1.5M9 13.5h.01m5.99 0h.01',
  parking: 'M9.5 17.5v-10H13a3 3 0 0 1 0 6H9.5',
  restaurant: 'M6.5 7v4a2.5 2.5 0 0 0 5 0V7M9 7v10.5M17 7c-2.5 1-3 4-3 6h3m0-6v10.5',
};

export type MarkerIcon = keyof typeof GLYPHS;

export function createMarkerPin(icon: MarkerIcon = 'pin', color = '#1764d5', size = 24): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.classList.add('l7-marker-pin');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', '0 0 24 32');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size * 4 / 3));

  const body = document.createElementNS(ns, 'path');
  body.setAttribute('d', 'M12 32C9 27 0 20 0 12a12 12 0 0 1 24 0c0 8-9 15-12 20Z');
  body.setAttribute('fill', color);

  const glyph = document.createElementNS(ns, 'path');
  glyph.setAttribute('d', GLYPHS[icon]);
  glyph.setAttribute('fill', 'none');
  glyph.setAttribute('stroke', 'white');
  glyph.setAttribute('stroke-width', icon === 'pin' ? '7.5' : '1.5');
  glyph.setAttribute('stroke-linecap', 'round');
  glyph.setAttribute('stroke-linejoin', 'round');
  svg.append(body, glyph);
  return svg;
}

import { assert } from './assert';

/** Resolves a container: id string or selector / DOM element → HTMLElement; throws when not found. */
export function resolveContainer(
  container: string | HTMLElement | undefined,
): HTMLElement {
  const el =
    typeof container === 'string'
      ? (document.getElementById(container) ??
        (document.querySelector<HTMLElement>(container) as HTMLElement | null))
      : container;
  assert(el instanceof HTMLElement, 'container must reference an existing HTML element');
  return el;
}

/** Event coordinates: CSS pixels → canvas physical pixels. */
export function eventPixel(
  e: MouseEvent,
  canvas: HTMLCanvasElement,
): [number, number] {
  const rect = canvas.getBoundingClientRect();
  return [
    (e.clientX - rect.left) * (canvas.width / rect.width),
    (e.clientY - rect.top) * (canvas.height / rect.height),
  ];
}

export function isMapControlTarget(target: EventTarget | null, container: HTMLElement): boolean {
  const control = target instanceof Element
    && target.closest('.l7-ui, [data-l7-no-gesture], button, input, select, textarea, a[href], [contenteditable]');
  return Boolean(control && control !== container && container.contains(control));
}

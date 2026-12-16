import { assert } from './assert';

/** 解析容器：id 字符串或选择器 / DOM 元素 → HTMLElement，找不到抛错。 */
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

/** 事件坐标：CSS 像素 → 画布物理像素。 */
export function eventPixel(
  e: MouseEvent,
  container: HTMLElement,
  canvas: HTMLCanvasElement,
): [number, number] {
  const rect = container.getBoundingClientRect();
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

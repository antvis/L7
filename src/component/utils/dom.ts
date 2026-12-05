import { componentStyles } from './styles';

export function createControlOverlay(container: HTMLElement): HTMLElement {
  const overlay = document.createElement('div');
  overlay.className = 'l7-ui';
  const style = document.createElement('style');
  style.textContent = componentStyles;
  overlay.append(style);
  for (const type of ['pointerdown', 'mousedown', 'click', 'dblclick', 'contextmenu', 'touchstart', 'wheel']) {
    overlay.addEventListener(type, (event) => event.stopPropagation());
  }
  container.append(overlay);
  return overlay;
}

import type { Map } from '../map';
import type { MapControl } from './control';
import { controlButton } from './utils';

export class FullscreenControl implements MapControl {
  private cleanup?: () => void;

  onAdd(map: Map): HTMLElement {
    const container = map.getContainer();
    const doc = container.ownerDocument;
    const button = controlButton('⛶', '全屏地图');
    button.disabled = !doc.fullscreenEnabled;
    const update = () => {
      const fullscreen = doc.fullscreenElement === container;
      const label = fullscreen ? '退出全屏' : '全屏地图';
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(fullscreen));
      button.title = label;
    };
    button.addEventListener('click', () => {
      const task = doc.fullscreenElement === container
        ? doc.exitFullscreen()
        : container.requestFullscreen();
      void task.catch(() => update());
    });
    doc.addEventListener('fullscreenchange', update);
    this.cleanup = () => doc.removeEventListener('fullscreenchange', update);
    update();
    return button;
  }

  onRemove(): void {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

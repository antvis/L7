import type { Map } from '../map';
import type { MapControl } from './control';
import { controlButton } from './utils';

export interface ZoomControlOptions {
  step?: number;
}

export class ZoomControl implements MapControl {
  private buttons: HTMLButtonElement[] = [];

  constructor(private readonly options: ZoomControlOptions = {}) {}

  onAdd(map: Map): HTMLElement {
    const group = document.createElement('div');
    group.className = 'l7-control-group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', '地图缩放');
    const step = this.options.step ?? 1;
    this.buttons = [controlButton('+', '放大地图'), controlButton('−', '缩小地图')];
    this.buttons.forEach((button, index) => {
      button.disabled = true;
      button.addEventListener('click', () => map.setZoom(map.getZoom() + (index === 0 ? step : -step)));
      group.append(button);
    });
    return group;
  }

  onUpdate(map: Map): void {
    for (const button of this.buttons) button.disabled = !map.canSetCamera();
  }

  onRemove(): void {
    this.buttons = [];
  }
}

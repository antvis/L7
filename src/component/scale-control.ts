import type { Map } from '../map';
import type { MapControl } from './control';
import { scaleDistance } from './utils';

export interface ScaleControlOptions {
  /** 比例尺的最大 CSS 像素宽度，默认 100。 */
  maxWidth?: number;
}

export class ScaleControl implements MapControl {
  private readonly element = document.createElement('div');

  constructor(private readonly options: ScaleControlOptions = {}) {
    this.element.className = 'l7-scale';
    this.element.hidden = true;
    this.element.setAttribute('aria-label', '地图比例尺');
  }

  onAdd(): HTMLElement {
    return this.element;
  }

  onUpdate(map: Map): void {
    const { clientWidth, clientHeight } = map.getContainer();
    const width = Math.min(this.options.maxWidth ?? 100, clientWidth / 2);
    const left = map.unproject([(clientWidth - width) / 2, clientHeight / 2]);
    const right = map.unproject([(clientWidth + width) / 2, clientHeight / 2]);
    const simple = map.projection === 'simple';
    const distance = left && right ? +scaleDistance(left, right, simple).toPrecision(12) : 0;
    this.element.hidden = !(distance > 0);
    if (this.element.hidden) return;
    const magnitude = 10 ** Math.floor(Math.log10(distance));
    const ratio = distance / magnitude;
    const length = (ratio >= 5 ? 5 : ratio >= 2 ? 2 : 1) * magnitude;
    const unit = simple ? '单位' : length >= 1000 ? 'km' : 'm';
    const label = `${+(unit === 'km' ? length / 1000 : length).toPrecision(2)} ${unit}`;
    if (this.element.textContent !== label) this.element.textContent = label;
    this.element.style.width = `${Math.min(width, width * length / distance)}px`;
  }
}

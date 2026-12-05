import type { Viewport } from '../engine';
import { BaseComponent } from './base';
import type { ControlPosition } from './control';
import { measureScale, POSITION } from './utils';

export type ScaleUnit = 'metric' | 'imperial';

export interface ScaleConfig {
  id: string;
  type: 'scale';
  visible?: boolean;
  /** 方位的第一段决定排列方向，上下横排，左右竖排。 */
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  /** 比例尺最大长度（CSS 像素），横排时为宽度，竖排时为高度，默认 100。 */
  maxWidth?: number;
  /** 默认公制；平面视图的坐标单位按米计算。 */
  unit?: ScaleUnit;
}

export type ScaleUpdate = Partial<Omit<ScaleConfig, 'id' | 'type'>>;

export class Scale extends BaseComponent<ScaleConfig> {
  private readonly label = document.createElement('span');

  constructor(overlay: HTMLElement, config: ScaleConfig, private viewport: Viewport) {
    super(config);
    this.host.className = 'l7-scale';
    this.label.className = 'l7-scale-label';
    this.host.append(this.label);
    overlay.append(this.host);
    this.refresh(viewport);
  }

  protected onUpdate(): void {
    this.refresh(this.viewport);
  }

  refresh(viewport: Viewport): void {
    this.viewport = viewport;
    const { visible = true, position = 'bottom-left', offsetX = 0, offsetY = 0, maxWidth = 100, unit = 'metric' } = this.config;
    const [side] = position.split('-');
    const vertical = side === 'left' || side === 'right';
    const [x, y] = POSITION[position];
    this.host.dataset.side = side;
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
    const scale = measureScale(viewport, maxWidth, unit, vertical);
    this.host.hidden = !visible || !scale;
    if (scale) {
      this.host.style.setProperty('--l7-scale-length', `${scale.length}px`);
      this.label.textContent = scale.label;
    }
  }
}

import type { Viewport } from '../engine';
import { BaseComponent } from './base';
import type { ControlPosition } from './control';
import { measureScale, POSITION } from './utils';

export type ScaleUnit = 'metric' | 'imperial';

export interface ScaleConfig {
  id: string;
  type: 'scale';
  visible?: boolean;
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  /** 比例尺最大宽度（CSS 像素），默认 100。 */
  maxWidth?: number;
  /** 默认公制；平面视图的坐标单位按米计算。 */
  unit?: ScaleUnit;
}

export type ScaleUpdate = Partial<Omit<ScaleConfig, 'id' | 'type'>>;

export interface ScaleComponent {
  readonly id: string;
  readonly type: 'scale';
  readonly options: Readonly<ScaleConfig>;
}

export class Scale extends BaseComponent<ScaleConfig> implements ScaleComponent {
  constructor(overlay: HTMLElement, config: ScaleConfig, private viewport: Viewport) {
    super(config);
    this.host.className = 'l7-scale';
    overlay.append(this.host);
    this.refresh(viewport);
  }

  protected onUpdate(): void {
    this.refresh(this.viewport);
  }

  refresh(viewport: Viewport): void {
    this.viewport = viewport;
    const { visible = true, position = 'bottom-left', offsetX = 0, offsetY = 0, maxWidth = 100, unit = 'metric' } = this.config;
    const [x, y] = POSITION[position];
    this.host.style.left = `${x}%`;
    this.host.style.top = `${y}%`;
    this.host.style.transform = `translate(${-x}%, ${-y}%) translate(${offsetX}px, ${offsetY}px)`;
    const scale = measureScale(viewport, maxWidth, unit);
    this.host.hidden = !visible || !scale;
    if (scale) {
      this.host.style.width = `${scale.width}px`;
      this.host.textContent = scale.label;
    }
  }
}

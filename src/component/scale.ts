import type { Viewport } from '../engine';
import type { Map } from '../map';
import { BaseComponent } from './base';
import type { ControlPosition } from './control';
import { measureScale, POSITION } from './utils';

export type ScaleUnit = 'metric' | 'imperial';

export interface ScaleConfig {
  id: string;
  type: 'scale';
  visible?: boolean;
  /** The first segment of the position decides the layout direction: horizontal for top/bottom, vertical for left/right. */
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  /** Maximum scale bar length in CSS pixels: width when horizontal, height when vertical. Defaults to 100. */
  maxWidth?: number;
  /** Defaults to metric; planar views compute coordinates in meters. */
  unit?: ScaleUnit;
}

export type ScaleUpdate = Partial<Omit<ScaleConfig, 'id' | 'type'>>;

export class Scale extends BaseComponent<ScaleConfig> {
  private readonly label = document.createElement('span');

  constructor(private readonly map: Map, overlay: HTMLElement, config: ScaleConfig) {
    super(config);
    this.host.className = 'l7-scale';
    this.label.className = 'l7-scale-label';
    this.host.append(this.label);
    overlay.append(this.host);
  }

  initialize(): void {
    this.refresh(this.map.getViewport());
  }

  protected onUpdate(): void {
    this.refresh(this.map.getViewport());
  }

  refresh(viewport: Viewport): void {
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

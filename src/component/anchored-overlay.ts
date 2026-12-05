import type { Map } from '../map';
import { UI_PADDING } from './utils';

export type OverlayCoordinates = [x: number, y: number];
export type OverlayAnchor = 'center' | 'top' | 'bottom' | 'left' | 'right';

export interface OverlayOptions {
  coordinates?: OverlayCoordinates;
  anchor?: OverlayAnchor;
  /** 相对锚点的 CSS 像素偏移。 */
  offset?: OverlayCoordinates;
}

const ANCHORS: Record<OverlayAnchor, [string, string]> = {
  center: ['-50%', '-50%'],
  top: ['-50%', `${-UI_PADDING}px`],
  bottom: ['-50%', `calc(-100% + ${UI_PADDING}px)`],
  left: [`${-UI_PADDING}px`, '-50%'],
  right: [`calc(-100% + ${UI_PADDING}px)`, '-50%'],
};

export class AnchoredOverlay {
  private coordinates?: OverlayCoordinates;
  private map?: Map;
  private host?: HTMLElement;
  private unmount?: () => void;
  private readonly anchor: [string, string];
  private readonly offset: OverlayCoordinates;

  constructor(private readonly element: HTMLElement, options: OverlayOptions) {
    this.coordinates = options.coordinates;
    this.anchor = ANCHORS[options.anchor ?? 'bottom'];
    this.offset = options.offset ?? [0, 0];
  }

  getElement(): HTMLElement {
    return this.element;
  }

  setCoordinates(coordinates: OverlayCoordinates): this {
    this.coordinates = coordinates;
    this.updatePosition();
    return this;
  }

  remove(): this {
    this.unmount?.();
    return this;
  }

  /** @internal */
  attach(map: Map, host: HTMLElement, unmount: () => void): void {
    this.map = map;
    this.host = host;
    this.unmount = unmount;
    this.updatePosition();
  }

  /** @internal */
  detach(): void {
    this.map = undefined;
    this.host = undefined;
    this.unmount = undefined;
  }

  /** @internal */
  updatePosition(): void {
    const host = this.host;
    if (!host) return;
    const point = this.coordinates && this.map?.project(this.coordinates);
    host.hidden = !point || !point.every(Number.isFinite);
    if (!host.hidden && point) {
      const x = point[0] + this.offset[0];
      const y = point[1] + this.offset[1];
      host.style.transform = `translate(${x}px, ${y}px) translate(${this.anchor.join(',')})`;
    }
  }
}

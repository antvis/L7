import type { Map } from '../map';

export type ControlPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface MapControl {
  onAdd(map: Map): HTMLElement;
  /** 相机或视口变化后调用。 */
  onUpdate?(map: Map): void;
  onRemove?(): void;
}

import type { BaseLayerOptions, PickableLayerOptions } from '../layer';

export function resolveLayerId(options: BaseLayerOptions, fallback: string): string {
  return options.id ?? fallback;
}

export function resolveVisible(options: BaseLayerOptions): boolean {
  return options.visible ?? true;
}

export function resolveOpacity(options: BaseLayerOptions): number {
  return options.opacity ?? 1;
}

export function resolvePickable(options: PickableLayerOptions): boolean {
  return options.pickable ?? Boolean(options.onHover || options.onClick);
}

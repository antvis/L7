import type { BaseLayerOptions, PickableLayerOptions } from '../layer';

export function resolveLayerId(options: BaseLayerOptions, fallback: string): string {
  const id = options.id ?? fallback;
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new Error('[l7] layer.id 必须是非空字符串');
  }
  return id;
}

export function resolveVisible(options: BaseLayerOptions): boolean {
  const visible = options.visible ?? true;
  if (typeof visible !== 'boolean') throw new Error('[l7] layer.visible 必须是布尔值');
  return visible;
}

export function resolveOpacity(options: BaseLayerOptions): number {
  const opacity = options.opacity ?? 1;
  if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1) {
    throw new Error('[l7] layer.opacity 必须是 0-1 的有限数字');
  }
  return opacity;
}

export function resolvePickable(options: PickableLayerOptions): boolean {
  if (options.onHover !== undefined && typeof options.onHover !== 'function') {
    throw new Error('[l7] layer.onHover 必须是函数');
  }
  if (options.onClick !== undefined && typeof options.onClick !== 'function') {
    throw new Error('[l7] layer.onClick 必须是函数');
  }
  const pickable = options.pickable ?? Boolean(options.onHover || options.onClick);
  if (typeof pickable !== 'boolean') throw new Error('[l7] layer.pickable 必须是布尔值');
  return pickable;
}

export function positiveOption(name: string, value: number): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`[l7] ${name} 必须是大于 0 的有限数字`);
  }
  return value;
}

export function nonNegativeOption(name: string, value: number): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`[l7] ${name} 必须是大于等于 0 的有限数字`);
  }
  return value;
}

export function integerOption(name: string, value: number, minimum = 0): number {
  if (!Number.isInteger(value) || value < minimum) {
    throw new Error(`[l7] ${name} 必须是大于等于 ${minimum} 的整数`);
  }
  return value;
}

export function nonEmptyStringOption(name: string, value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`[l7] ${name} 必须是非空字符串`);
  }
  return value;
}

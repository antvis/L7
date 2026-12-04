import type { DataTable } from '../../source';
import { LineLayer, type LineOptions } from '../line';

export type ArcOptions = Omit<LineOptions, 'curve'>;

/** 大圆弧线图层：复用 LineLayer 的线段渲染，仅固定使用大圆插值。 */
export class ArcLayer extends LineLayer {
  constructor(data: DataTable, options: ArcOptions = {}) {
    super(data, {
      ...options,
      id: options.id ?? 'arc-layer',
      curve: 'great-circle',
    });
  }
}

import type { DataTable } from '../../source';
import { LineLayer, type LineOptions } from '../line';

export interface ArcOptions extends Omit<LineOptions, 'curve'> {
  /** Peak height in meters above the map for each arc segment. Defaults to 0. */
  arcHeight?: number;
}

/** 大圆弧线图层：复用 LineLayer 的线段渲染，使用大圆插值，可设置弧线高度。 */
export class ArcLayer extends LineLayer {
  constructor(data: DataTable, options: ArcOptions = {}) {
    super(data, {
      ...options,
      id: options.id ?? 'arc-layer',
      curve: 'great-circle',
    }, options.arcHeight);
  }
}

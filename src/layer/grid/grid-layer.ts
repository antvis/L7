import type { DataTable } from '../../source';
import { CellLayer, type CellOptions, type CellStrokeOptions } from '../cell-layer';

export interface GridOptions extends CellOptions, CellStrokeOptions {
  /** Grid cell edge length (Mercator meters), defaults to 50000 */
  cellSizeMeters?: number;
}

/** Grid aggregation layer. */
export class GridLayer extends CellLayer {
  constructor(data: DataTable, options: GridOptions = {}) {
    const size = options.cellSizeMeters ?? 50000;
    super(data, options, 'grid-layer', {
      key: (x, y) => `${Math.floor(x / size)}:${Math.floor(y / size)}`,
      ring: (key) => {
        const [i, j] = key.split(':').map(Number);
        const left = i * size;
        const top = j * size;
        const right = (i + 1) * size;
        const bottom = (j + 1) * size;
        return [[left, top], [right, top], [right, bottom], [left, bottom]];
      },
    });
  }
}

import type { DataTable } from '../../source';
import { CellLayer, type CellOptions, type CellStrokeOptions } from '../cell-layer';
import { hexKey, hexCenter, hexCorners } from './hex';

export interface HexagonOptions extends CellOptions, CellStrokeOptions {
  /** Hexagon circumradius (Mercator projected meters), defaults to 50000. */
  radius?: number;
}

/** Pointy-top hexagon aggregation layer. */
export class HexagonLayer extends CellLayer {
  constructor(data: DataTable, options: HexagonOptions = {}) {
    const radius = options.radius ?? 50000;
    super(data, options, 'hexagon-layer', {
      key: (x, y) => hexKey(x, y, radius),
      ring: (key) => {
        const [x, y] = hexCenter(key, radius);
        return hexCorners(x, y, radius);
      },
    });
  }
}

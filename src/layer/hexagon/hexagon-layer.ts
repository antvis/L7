import type { DataTable } from '../../source';
import { CellLayer, type CellOptions } from '../cell-layer';
import { hexKey, hexCenter, hexCorners } from './hex';

export interface HexagonOptions extends CellOptions {
  /** 六边形外接圆半径（墨卡托米），默认 50000 */
  radiusMeters?: number;
}

/** 尖顶六边形聚合图层。 */
export class HexagonLayer extends CellLayer {
  constructor(data: DataTable, options: HexagonOptions = {}) {
    const radius = options.radiusMeters ?? 50000;
    super(data, options, 'hexagon-layer', {
      key: (x, y) => hexKey(x, y, radius),
      ring: (key) => {
        const [x, y] = hexCenter(key, radius);
        return hexCorners(x, y, radius);
      },
    });
  }
}

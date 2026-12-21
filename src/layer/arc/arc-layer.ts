import type { DataTable } from '../../source';
import { LineLayer, type LineOptions } from '../line';
import { resolveFloats, type AccessorValue } from '../utils';
import { densifyPath, scaleArcPath } from '../utils/geodesic';
import { readLinePaths } from '../utils/geometry';

export interface ArcOptions extends Omit<LineOptions, 'curve'> {
  /**
   * 弧顶抬升倍率：抬升高度 = 大圆距离 × arcHeight，默认 0（平直大圆测地线）。
   * 对应 deck ArcLayer 的 getHeight；绝对高程请写入坐标 z 值。
   */
  arcHeight?: AccessorValue<number>;
}

/** 大圆弧线图层：复用 LineLayer 的线段渲染，使用大圆插值，弧顶按大圆距离倍率抬升。 */
export class ArcLayer extends LineLayer {
  constructor(data: DataTable, options: ArcOptions = {}) {
    const { arcHeight, ...lineOptions } = options;
    const heights = arcHeight === undefined ? undefined : resolveFloats(data, arcHeight);
    const paths = readLinePaths(data).map((feature, index) => feature.map((path) => {
      const distinct = path.filter(([x, y, z = 0], i) => i === 0 ||
        x !== path[i - 1][0] || y !== path[i - 1][1] || z !== (path[i - 1][2] ?? 0));
      const height = Math.max(0, heights?.[index] ?? 0);
      if (height > 0 || distinct.some((position) => position[2])) return scaleArcPath(distinct, height);
      return densifyPath(distinct.map(([x, y]) => [x, y]));
    }));
    super(data, {
      ...lineOptions,
      id: options.id ?? 'arc-layer',
      curve: 'great-circle',
    }, { arc: paths });
  }
}

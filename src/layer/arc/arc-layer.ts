import type { DataTable } from '../../source';
import { LineLayer, type LineOptions } from '../line';
import { resolveFloats, type AccessorValue } from '../utils';
import { densifyPath, elevateArcPath, scaleArcPath } from '../utils/geodesic';
import { readLinePaths } from '../utils/geometry';

export interface ArcOptions extends Omit<LineOptions, 'curve'> {
  /** Midpoint lift in meters above the interpolated endpoint elevations. Defaults to 0. */
  arcHeight?: number;
  /** deck.gl-style height multiplier. Overrides arcHeight when supplied. */
  arcHeightScale?: AccessorValue<number>;
}

/** 大圆弧线图层：复用 LineLayer 的线段渲染，使用大圆插值，可设置弧线高度。 */
export class ArcLayer extends LineLayer {
  constructor(data: DataTable, options: ArcOptions = {}) {
    const { arcHeight = 0, arcHeightScale, ...lineOptions } = options;
    const scales = arcHeightScale === undefined ? undefined : resolveFloats(data, arcHeightScale);
    const paths = readLinePaths(data).map((feature, index) => feature.map((path) => {
      const distinct = path.filter(([x, y, z = 0], i) => i === 0 ||
        x !== path[i - 1][0] || y !== path[i - 1][1] || z !== (path[i - 1][2] ?? 0));
      if (scales) return scaleArcPath(distinct, scales[index]);
      if (arcHeight > 0 || distinct.some((position) => position[2])) return elevateArcPath(distinct, Math.max(0, arcHeight));
      return densifyPath(distinct.map(([x, y]) => [x, y]));
    }));
    super(data, {
      ...lineOptions,
      id: options.id ?? 'arc-layer',
      curve: 'great-circle',
    }, paths);
  }
}

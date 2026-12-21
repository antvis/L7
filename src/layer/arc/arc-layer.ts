import type { DataTable } from '../../source';
import { LineLayer, type LineOptions } from '../line';
import { resolveFloats, type AccessorValue } from '../utils';
import { densifyPath, scaleArcPath } from '../utils/geodesic';
import { readLinePaths } from '../utils/geometry';

export interface ArcOptions extends Omit<LineOptions, 'curve'> {
  /**
   * Arc apex lift ratio: lift height = great-circle distance × arcHeight, defaults to 0 (flat great-circle geodesic).
   * Corresponds to deck ArcLayer's getHeight; write absolute elevation into the coordinate z value.
   */
  arcHeight?: AccessorValue<number>;
}

/** Great-circle arc layer: reuses LineLayer's segment rendering with great-circle interpolation; the apex lifts by a fraction of the great-circle distance. */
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
    }, paths);
  }
}

import { isolines } from '@turf/isolines';
import type { AnalysisOptions } from '../types';
import { geometryOf, numericField, points, readFeatures, result } from '../utils';

function isRegular(axis: Set<number>): boolean {
  const sorted = [...axis].sort((a, b) => a - b);
  if (sorted.length < 2) return false;

  const step = sorted[1] - sorted[0];
  const tolerance = step * 1e-7 + 1e-12;
  return sorted.every((value, index) => Math.abs(value - (sorted[0] + index * step)) <= tolerance);
}

/**
 * Extract isolines from a complete, evenly spaced rectangular point grid.
 *
 * @example
 * await contour({
 *   source: { data: grid },
 *   field: 'temperature',
 *   levels: [15, 20], // in the same unit as the field
 * });
 */
export async function contour(options: AnalysisOptions<'contour'>) {
  const source = points(await readFeatures(options.source));
  const { field, levels } = options;
  if (levels.some((level) => !Number.isFinite(level))) {
    throw new Error('[l7/analysis] Contour levels must be finite');
  }
  if (!source.length || !levels.length) return result([]);

  const rows = new Set<number>();
  const columns = new Set<number>();
  const cells = new Set<string>();
  const features = source.map((feature) => {
    const [x, y] = feature.geometry.coordinates;
    const value = numericField(feature, field);
    if (value === undefined) throw new Error(`[l7/analysis] Contour field must be numeric: ${field}`);

    rows.add(y);
    columns.add(x);
    cells.add(`${x}:${y}`);
    return { ...feature, properties: { value } };
  });

  const complete = cells.size === features.length && cells.size === rows.size * columns.size;
  if (!complete || !isRegular(rows) || !isRegular(columns)) {
    throw new Error('[l7/analysis] Contour requires a complete regular grid of at least 2 by 2 points');
  }

  const lines = isolines({ type: 'FeatureCollection', features }, [...levels], { zProperty: 'value' });
  const contours = lines.features
    .filter(({ geometry }) => geometry.coordinates.length)
    .map((feature) => ({
      ...feature,
      geometry: geometryOf(feature.geometry),
      properties: { [field]: feature.properties?.value },
    }));

  return result(contours);
}

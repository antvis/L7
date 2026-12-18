import { area as turfArea } from '@turf/area';
import type { AnalysisOptions } from '../types';
import { polygons, readFeatures, result } from '../utils';

/**
 * Measure polygon area in square meters and return the sum in `summary.area`.
 *
 * @example
 * await area({
 *   source: { data: districts },
 * });
 */
export async function area({ source }: AnalysisOptions<'area'>) {
  const features = polygons(await readFeatures(source));
  let totalArea = 0;

  const measured = features.map((feature) => {
    const area = turfArea(feature);
    totalArea += area;
    return { ...feature, properties: { ...feature.properties, area } };
  });

  return result(measured, { area: totalArea });
}

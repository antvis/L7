import { area as turfArea } from '@turf/area';
import type { PolygonFeature } from '../types';
import { result } from '../utils';

/**
 * Measure polygon area in square meters and return the sum in `summary.area`.
 *
 * @example
 * await analyze({
 *   type: 'area',
 *   source: { data: districts },
 * });
 */
export function area(features: PolygonFeature[]) {
  let totalArea = 0;

  const measured = features.map((feature) => {
    const area = turfArea(feature);
    totalArea += area;
    return { ...feature, properties: { ...feature.properties, area } };
  });

  return result(measured, { area: totalArea });
}

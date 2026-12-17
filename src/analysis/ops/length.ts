import { length as turfLength } from '@turf/length';
import type { AnalysisFeature } from '../types';
import { result } from '../utils';

/**
 * Measure line length or polygon perimeter in meters, including interior rings.
 *
 * @example
 * await analyze({
 *   type: 'length',
 *   source: { data: roads },
 * });
 */
export function length(features: AnalysisFeature[]) {
  let totalLength = 0;

  const measured = features.map((feature) => {
    if (feature.geometry.type === 'Point') {
      throw new Error('[l7/analysis] Length requires a line or polygon');
    }

    const length = turfLength(feature, { units: 'meters' });
    totalLength += length;

    return { ...feature, properties: { ...feature.properties, length } };
  });

  return result(measured, { length: totalLength });
}

import { length as turfLength } from '@turf/length';
import type { AnalysisOptions } from '../types';
import { readFeatures, result } from '../utils';

/**
 * Measure line length or polygon perimeter in meters, including interior rings.
 *
 * @example
 * await length({
 *   source: { data: roads },
 * });
 */
export async function length({ source }: AnalysisOptions<'length'>) {
  const features = await readFeatures(source);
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

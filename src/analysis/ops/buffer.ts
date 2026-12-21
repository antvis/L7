import { buffer as turfBuffer } from '@turf/buffer';
import type { AnalysisOptions } from '../types';
import { geometryOf, readFeatures, result } from '../utils';

/**
 * Buffer points, lines, or polygons. A negative distance erodes polygons.
 *
 * @example
 * await buffer({
 *   source: { data: stations },
 *   distance: 500, // meters
 * });
 */
export async function buffer({ source, distance }: AnalysisOptions<'buffer'>) {
  const features = await readFeatures(source);
  if (!Number.isFinite(distance)) {
    throw new Error('[l7/analysis] distance must be finite');
  }

  const bufferedFeatures = features.flatMap((feature) => {
    const buffered = turfBuffer(feature, distance, { units: 'meters' });
    return buffered ? [{ ...feature, geometry: geometryOf(buffered.geometry) }] : [];
  });

  return result(bufferedFeatures);
}

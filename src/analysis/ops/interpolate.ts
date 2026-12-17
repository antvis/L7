import type { PointFeature } from '../types';
import { metersBetween, numericField, requirePositive, result } from '../utils';

/**
 * Estimate a field at target points using inverse distance weighting.
 *
 * @example
 * await analyze({
 *   type: 'interpolate',
 *   source: { data: stations },
 *   targets: { data: grid },
 *   field: 'temperature',
 * });
 */
export function interpolate(source: PointFeature[], targets: PointFeature[], field: string, power: number) {
  requirePositive(power, 'power');

  const samples = source.flatMap((feature) => {
    const value = numericField(feature, field);
    return value === undefined ? [] : [{ coordinates: feature.geometry.coordinates, value }];
  });

  const features = targets.map((target) => {
    let nearest = Infinity;
    let exactCount = 0;
    let exactSum = 0;
    const distances = samples.map(({ coordinates, value }) => {
      const distance = metersBetween(coordinates, target.geometry.coordinates);
      nearest = Math.min(nearest, distance);
      if (distance === 0) {
        exactCount++;
        exactSum += value;
      }
      return distance;
    });

    let estimate: number | null = null;
    if (exactCount) {
      estimate = exactSum / exactCount;
    } else if (samples.length) {
      let weighted = 0;
      let weights = 0;
      for (const [index, sample] of samples.entries()) {
        // Normalize to the nearest sample to keep every weight at or below one.
        const weight = (nearest / distances[index]) ** power;
        weights += weight;
        weighted += sample.value * weight;
      }
      estimate = weighted / weights;
    }

    return { ...target, properties: { ...target.properties, [field]: estimate } };
  });

  return result(features);
}

import type { AnalysisOptions } from '../types';
import { points, readPair, requirePositive, result, spherePointIndex } from '../utils';

/**
 * Estimate point density per square kilometer in a disk around each target.
 *
 * @example
 * await density({
 *   source: { data: stations },
 *   targets: { data: grid },
 *   radius: 500, // meters
 * });
 */
export async function density(options: AnalysisOptions<'density'>) {
  const [sourceFeatures, targetFeatures] = await readPair(options.source, options.targets);
  const source = points(sourceFeatures);
  const targets = points(targetFeatures);
  const { radius } = options;
  requirePositive(radius, 'radius');
  if (!targets.length) return result([]);

  const index = spherePointIndex(source);
  const earthRadiusKm = 6371.0088;
  const angle = Math.min(Math.PI, radius / (earthRadiusKm * 1000));
  const area = 4 * Math.PI * (earthRadiusKm * Math.sin(angle / 2)) ** 2;

  const features = targets.map((target) => {
    const count = index.nearbyIndices(target.geometry.coordinates, radius).length;
    return { ...target, properties: { ...target.properties, density: count / area } };
  });

  return result(features);
}

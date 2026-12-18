import { clustersDbscan } from '@turf/clusters-dbscan';
import type { AnalysisOptions } from '../types';
import { points, readFeatures, requirePositive, result } from '../utils';

/**
 * Label each point with its DBSCAN cluster; noise has a null cluster ID.
 *
 * @example
 * await cluster({
 *   source: { data: stations },
 *   distance: 500, // meters
 * });
 */
export async function cluster(options: AnalysisOptions<'cluster'>) {
  const source = points(await readFeatures(options.source));
  const { distance } = options;
  const minPoints = options.minPoints ?? 3;
  requirePositive(distance, 'distance');
  if (!Number.isInteger(minPoints) || minPoints < 1) {
    throw new Error('[l7/analysis] minPoints must be a positive integer');
  }
  if (!source.length) return result([], { clusters: 0 });

  const clustered = clustersDbscan(
    { type: 'FeatureCollection', features: source },
    distance,
    { units: 'meters', minPoints },
  );

  const ids = new Set<number>();
  const features = source.map((point, index) => {
    const { dbscan, cluster } = clustered.features[index].properties;
    const id = dbscan !== 'noise' && typeof cluster === 'number' ? cluster : null;
    if (id !== null) ids.add(id);

    return { ...point, properties: { ...point.properties, cluster: id, dbscan } };
  });

  return result(features, { clusters: ids.size });
}

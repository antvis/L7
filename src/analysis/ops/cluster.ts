import { clustersDbscan } from '@turf/clusters-dbscan';
import type { PointFeature } from '../types';
import { requirePositive, result } from '../utils';

/**
 * Label each point with its DBSCAN cluster; noise has a null cluster ID.
 *
 * @example
 * await analyze({
 *   type: 'cluster',
 *   source: { data: stations },
 *   distance: 500, // meters
 * });
 */
export function cluster(source: PointFeature[], distance: number, minPoints: number) {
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

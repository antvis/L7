import type { AnalysisOptions } from '../types';
import { points, readFeatures, requirePositive, result, spherePointIndex } from '../utils';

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

  const n = source.length;
  const index = spherePointIndex(source);
  const visited = new Uint8Array(n);
  const isCore = new Uint8Array(n);
  const clusterIds = new Int32Array(n).fill(-1);
  const queue: number[] = [];
  let clusterCount = 0;

  const enqueue = (indices: number[], clusterId: number): void => {
    for (let j = 0; j < indices.length; j++) {
      const candidate = indices[j];
      if (clusterIds[candidate] !== -1) continue;
      clusterIds[candidate] = clusterId;
      if (!visited[candidate]) queue.push(candidate);
    }
  };

  for (let i = 0; i < n; i++) {
    if (visited[i]) continue;
    visited[i] = 1;
    const neighbors = index.nearbyIndices(source[i].geometry.coordinates, distance);
    if (neighbors.length < minPoints) continue;

    const clusterId = clusterCount++;
    isCore[i] = 1;
    clusterIds[i] = clusterId;
    queue.length = 0;
    enqueue(neighbors, clusterId);

    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      visited[current] = 1;
      const nextNeighbors = index.nearbyIndices(source[current].geometry.coordinates, distance);
      if (nextNeighbors.length < minPoints) continue;

      isCore[current] = 1;
      enqueue(nextNeighbors, clusterId);
    }
  }

  const features = source.map((point, idx) => {
    const clusterId = clusterIds[idx];
    const id = clusterId >= 0 ? clusterId : null;
    const dbscan = id === null ? 'noise' : isCore[idx] ? 'core' : 'edge';

    return { ...point, properties: { ...point.properties, cluster: id, dbscan } };
  });

  return result(features, { clusters: clusterCount });
}

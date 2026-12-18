import {
  area,
  bin,
  buffer,
  clip,
  cluster,
  contains,
  contour,
  density,
  difference,
  dissolve,
  distance,
  filterWithin,
  interpolate,
  intersection,
  intersects,
  length,
  nearest,
  spatialJoin,
  summarizeNearby,
  summarizeWithin,
  union,
  within,
} from './ops';
import type { AnalysisResult, AnalysisSpec } from './types';

/** Run a spatial operation without a map. Input and output are GeoJSON. */
export async function analyze(spec: AnalysisSpec): Promise<AnalysisResult> {
  switch (spec.type) {
    case 'distance':
      return distance(spec);

    case 'length':
      return length(spec);

    case 'area':
      return area(spec);

    case 'buffer':
      return buffer(spec);

    case 'filter-within':
      return filterWithin(spec);

    case 'summarize-within':
      return summarizeWithin(spec);

    case 'summarize-nearby':
      return summarizeNearby(spec);

    case 'intersects':
      return intersects(spec);

    case 'contains':
      return contains(spec);

    case 'within':
      return within(spec);

    case 'spatial-join':
      return spatialJoin(spec);

    case 'nearest':
      return nearest(spec);

    case 'intersection':
      return intersection(spec);

    case 'clip':
      return clip(spec);

    case 'union':
      return union(spec);

    case 'difference':
      return difference(spec);

    case 'dissolve':
      return dissolve(spec);

    case 'bin':
      return bin(spec);

    case 'cluster':
      return cluster(spec);

    case 'density':
      return density(spec);

    case 'interpolate':
      return interpolate(spec);

    case 'contour':
      return contour(spec);

    default:
      throw new Error(`[l7/analysis] Unsupported operation: ${(spec as { type: string }).type}`);
  }
}

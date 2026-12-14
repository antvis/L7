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
import type { AnalysisInput, AnalysisResult, AnalysisSpec } from './types';
import { points, polygons, readFeatures } from './utils';

async function readPair(source: AnalysisInput, target: AnalysisInput) {
  return Promise.all([readFeatures(source), readFeatures(target)]);
}

/** Run a spatial operation without a map. Input and output are GeoJSON. */
export async function analyze(spec: AnalysisSpec): Promise<AnalysisResult> {
  switch (spec.type) {
    case 'distance':
      return distance(spec);

    case 'length':
      return length(await readFeatures(spec.source));

    case 'area':
      return area(polygons(await readFeatures(spec.source)));

    case 'buffer':
      return buffer(await readFeatures(spec.source), spec.distance);

    case 'filter-within': {
      const [source, target] = await readPair(spec.points, spec.polygons);
      return filterWithin(points(source), polygons(target), spec.includeBoundary ?? true);
    }

    case 'summarize-within': {
      const [source, target] = await readPair(spec.points, spec.polygons);
      return summarizeWithin(points(source), polygons(target), spec.aggregates, spec.includeBoundary ?? true);
    }

    case 'summarize-nearby': {
      const [source, around] = await readPair(spec.source, spec.around);
      return summarizeNearby(points(source), points(around), spec.distance, spec.aggregates);
    }

    case 'intersects':
    case 'contains':
    case 'within': {
      const [source, target] = await readPair(spec.source, spec.target);
      if (spec.type === 'intersects') return intersects(source, target);
      if (spec.type === 'contains') return contains(source, target);
      return within(source, target);
    }

    case 'spatial-join': {
      const [source, target] = await readPair(spec.source, spec.target);
      return spatialJoin(source, target, spec.predicate ?? 'intersects');
    }

    case 'nearest': {
      const [source, target] = await readPair(spec.source, spec.target);
      return nearest(points(source), points(target));
    }

    case 'intersection': {
      const [source, target] = await readPair(spec.source, spec.target);
      return intersection(polygons(source), polygons(target));
    }

    case 'clip': {
      const [source, mask] = await readPair(spec.source, spec.mask);
      return clip(source, polygons(mask));
    }

    case 'union':
      return union(polygons(await readFeatures(spec.source)));

    case 'difference': {
      const [source, target] = await readPair(spec.source, spec.target);
      return difference(polygons(source), polygons(target));
    }

    case 'dissolve':
      return dissolve(polygons(await readFeatures(spec.source)), spec.field);

    case 'bin':
      return bin(points(await readFeatures(spec.source)), spec.shape ?? 'square', spec.size, spec.aggregates ?? []);

    case 'cluster':
      return cluster(points(await readFeatures(spec.source)), spec.distance, spec.minPoints ?? 3);

    case 'density': {
      const [source, targets] = await readPair(spec.source, spec.targets);
      return density(points(source), points(targets), spec.radius);
    }

    case 'interpolate': {
      const [source, targets] = await readPair(spec.source, spec.targets);
      return interpolate(points(source), points(targets), spec.field, spec.power ?? 2);
    }

    case 'contour':
      return contour(points(await readFeatures(spec.source)), spec.field, spec.levels);

    default:
      throw new Error(`[l7/analysis] Unsupported operation: ${(spec as { type: string }).type}`);
  }
}

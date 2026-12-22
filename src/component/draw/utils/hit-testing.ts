import type { Feature, Position } from '../../../source';
import { geometryPaths, insidePolygon, pixelDistance, segmentDistance } from './geometry';

type Project = (coordinates: Position) => Position | null;

export function featureIntersectsBox(
  feature: Feature, bounds: readonly [number, number, number, number], project: Project,
): boolean {
  const [left, right, top, bottom] = bounds;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const path of geometryPaths(feature)) {
    for (const position of path) {
      const pixel = project(position);
      if (!pixel) continue;
      minX = Math.min(minX, pixel[0]);
      minY = Math.min(minY, pixel[1]);
      maxX = Math.max(maxX, pixel[0]);
      maxY = Math.max(maxY, pixel[1]);
    }
  }
  return maxX >= left && minX <= right && maxY >= top && minY <= bottom;
}

export function hitFeature(
  features: readonly Feature[], pixel: Position, tolerance: number, project: Project,
): Feature | undefined {
  for (let index = features.length - 1; index >= 0; index--) {
    const feature = features[index];
    const type = feature.geometry.type;
    if (type === 'Point' || type === 'MultiPoint') {
      for (const path of geometryPaths(feature)) {
        const point = project(path[0]);
        if (point && pixelDistance(pixel, point) <= tolerance) return feature;
      }
    } else if (type === 'LineString' || type === 'MultiLineString') {
      for (const coordinates of geometryPaths(feature)) {
        const points = coordinates.map((position) => project(position));
        for (let i = 1; i < points.length; i++) {
          const start = points[i - 1];
          const end = points[i];
          if (start && end && segmentDistance(pixel, start, end) <= tolerance) return feature;
        }
      }
    } else {
      const polygons = feature.geometry.type === 'Polygon'
        ? [feature.geometry.coordinates]
        : feature.geometry.type === 'MultiPolygon' ? feature.geometry.coordinates : [];
      for (const polygon of polygons) {
        const rings = polygon.map((coordinates) => coordinates.map((position) => project(position))
          .filter((position): position is Position => Boolean(position)));
        const [outer, ...holes] = rings;
        if (outer?.length >= 3 && insidePolygon(pixel, outer)
          && !holes.some((ring) => ring.length >= 3 && insidePolygon(pixel, ring))) return feature;
        for (const ring of rings) {
          for (let i = 1; i < ring.length; i++) {
            if (segmentDistance(pixel, ring[i - 1], ring[i]) <= tolerance) return feature;
          }
        }
      }
    }
  }
  return undefined;
}

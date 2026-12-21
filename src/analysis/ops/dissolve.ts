import type { AnalysisOptions, PolygonFeature } from '../types';
import { polygons, readFeatures, result } from '../utils';

/**
 * Merge the polygons in each group, keeping just the grouping attribute.
 *
 * @example
 * await dissolve({
 *   source: { data: districts },
 *   field: 'city', // omit to merge all polygons
 * });
 */
export async function dissolve(options: AnalysisOptions<'dissolve'>) {
  const source = polygons(await readFeatures(options.source));
  const { field } = options;
  const { mergedPolygons, polygonGeometry } = await import('../utils/overlay');
  const groups = new Map<unknown, PolygonFeature[]>();

  for (const feature of source) {
    const value = field === undefined ? null : feature.properties[field] ?? null;
    const group = groups.get(value);
    if (group) group.push(feature);
    else groups.set(value, [feature]);
  }

  const features: PolygonFeature[] = [];
  for (const [value, group] of groups) {
    const coordinates = mergedPolygons(group);
    if (!coordinates.length) continue;

    features.push({
      type: 'Feature',
      geometry: polygonGeometry(coordinates),
      properties: field === undefined ? {} : { [field]: value },
    });
  }

  return result(features);
}

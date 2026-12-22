import type { Feature, FeatureCollection } from '../../../source';

export function collection(features: Feature[] = []): FeatureCollection {
  return { type: 'FeatureCollection', features };
}

export function sameCollection(a: FeatureCollection, b: FeatureCollection): boolean {
  return a.features.length === b.features.length
    && a.features.every((feature, index) => feature === b.features[index]);
}

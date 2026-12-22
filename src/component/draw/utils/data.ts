import type { Feature, FeatureCollection, Position } from '../../../source';
import type { DrawDraft, DrawGeometryMode, DrawMode } from '../types';
import { samePosition } from './geometry';

export function collection(features: Feature[] = []): FeatureCollection {
  return { type: 'FeatureCollection', features };
}

export function sameCollection(a: FeatureCollection, b: FeatureCollection): boolean {
  return a.features.length === b.features.length
    && a.features.every((feature, index) => feature === b.features[index]);
}

export function getDraftCoordinates(draft: DrawDraft): Position[] {
  const coordinates = draft.coordinates.map((position) => [...position] as Position);
  if (draft.pointer && !samePosition(coordinates[coordinates.length - 1], draft.pointer)) coordinates.push([...draft.pointer]);
  return coordinates;
}

export function isGeometryMode(mode: DrawMode): mode is DrawGeometryMode {
  return ['point', 'line', 'polygon', 'rectangle', 'circle'].includes(mode);
}

export function isSelectionMode(mode: DrawMode): mode is 'edit' | 'select' {
  return mode === 'edit' || mode === 'select';
}

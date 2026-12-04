import { createArcCase } from './arc';
import { createBitmapCase } from './bitmap';
import { createClusterCase } from './cluster';
import { createCogCase } from './cog';
import { createColumnCase } from './column';
import { createGridCase } from './grid';
import { createHeatmapCase } from './heatmap';
import { createHexagonCase } from './hexagon';
import { createIconCase } from './icon';
import { createLineCase } from './line';
import { createMaskCase } from './mask';
import { createModelCase } from './model';
import { createPolygonCase } from './polygon';
import { createPointCloudCase } from './point-cloud';
import { createTerrainCase } from './terrain';
import { createTextCase } from './text';
import { createTripsCase } from './trips';
import type { VisualCase } from './types';

export const visualCaseNames = [
  'line',
  'polygon',
  'arc',
  'heatmap',
  'grid',
  'hexagon',
  'cluster',
  'bitmap',
  'icon',
  'text',
  'mask',
  'mask-outside',
  'mask-spotlight',
  'cog',
  'trips',
  'column',
  'terrain',
  'model',
  'point-cloud',
  'point-cloud-lod',
] as const;

export type VisualCaseName = (typeof visualCaseNames)[number];

const cases: Record<VisualCaseName, () => VisualCase> = {
  arc: createArcCase,
  bitmap: createBitmapCase,
  cluster: createClusterCase,
  cog: createCogCase,
  column: createColumnCase,
  grid: createGridCase,
  heatmap: createHeatmapCase,
  hexagon: createHexagonCase,
  icon: createIconCase,
  line: createLineCase,
  mask: createMaskCase,
  'mask-outside': () => createMaskCase('outside'),
  'mask-spotlight': () => createMaskCase('spotlight'),
  model: createModelCase,
  polygon: createPolygonCase,
  'point-cloud': createPointCloudCase,
  'point-cloud-lod': () => createPointCloudCase(true),
  terrain: createTerrainCase,
  text: createTextCase,
  trips: createTripsCase,
};

export function createVisualCase(name: VisualCaseName): VisualCase {
  return cases[name]();
}

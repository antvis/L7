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
import { createMaskOutsideCase } from './mask-outside';
import { createMaskSpotlightCase } from './mask-spotlight';
import { createModelCase } from './model';
import { createPolygonCase } from './polygon';
import { createTerrainCase } from './terrain';
import { createTextCase } from './text';
import { createTripsCase } from './trips';
import type { VisualCase } from './types';

const cases = {
  line: createLineCase,
  polygon: createPolygonCase,
  arc: createArcCase,
  heatmap: createHeatmapCase,
  grid: createGridCase,
  hexagon: createHexagonCase,
  cluster: createClusterCase,
  bitmap: createBitmapCase,
  icon: createIconCase,
  text: createTextCase,
  mask: createMaskCase,
  'mask-outside': createMaskOutsideCase,
  'mask-spotlight': createMaskSpotlightCase,
  cog: createCogCase,
  trips: createTripsCase,
  column: createColumnCase,
  terrain: createTerrainCase,
  model: createModelCase,
};

export type VisualCaseName = keyof typeof cases;
export const visualCaseNames = Object.keys(cases) as VisualCaseName[];

export function createVisualCase(name: VisualCaseName): VisualCase {
  return cases[name]();
}

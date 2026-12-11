import type { LayerType } from '@antv/l7';
import { createArcCase } from './arc';
import { createBitmapCase } from './bitmap';
import { createClusterCase } from './cluster';
import { createCogCase } from './cog';
import { createColumnCase } from './column';
import { createControlCase } from './control';
import { createReadOnlyControlCase } from './control-read-only';
import { createGlobeCase } from './globe';
import { createGridCase } from './grid';
import { createHeatmapCase } from './heatmap';
import { createHexagonCase } from './hexagon';
import { createIconCase } from './icon';
import { createLineCase } from './line';
import { createMaskCase } from './mask';
import { createMaskOutsideCase } from './mask-outside';
import { createMaskSpotlightCase } from './mask-spotlight';
import { createModelCase } from './model';
import { createMvtCase } from './mvt';
import { createPointCase } from './point';
import { createPointCloudCase } from './point-cloud';
import { createPolygonCase } from './polygon';
import { createPopupCase } from './popup';
import { createRasterTileCase } from './raster-tile';
import { createScaleCase } from './scale';
import { createTerrainCase } from './terrain';
import { createTextCase } from './text';
import { createTripsCase } from './trips';
import { createWindCase } from './wind';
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
  point: createPointCase,
  wind: createWindCase,
  'raster-tile': createRasterTileCase,
  mvt: createMvtCase,
  'point-cloud': createPointCloudCase,
  control: createControlCase,
  'control-read-only': createReadOnlyControlCase,
  popup: createPopupCase,
  scale: createScaleCase,
  globe: createGlobeCase,
} satisfies Record<LayerType, () => VisualCase> & Record<string, () => VisualCase>;

export type VisualCaseName = keyof typeof cases;
export const visualCaseNames = Object.keys(cases) as VisualCaseName[];

export function createVisualCase(name: VisualCaseName): VisualCase {
  return cases[name]();
}

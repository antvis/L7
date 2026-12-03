/** 图层共享纯函数 API：值映射、共享投影、几何读取、单元格聚合。 */

export type { RGBA, ColorValue, Accessor, ValueOrAccessor } from './attributes';
export {
  resolveAccessor,
  resolveColors,
  resolveColorsFrom,
  resolveFloats,
  resolveFloatsFrom,
} from './attributes';

export { PROJECT_GLSL, projectionUniforms } from './shader';

export { OVER_BLEND } from './blend';

export type { Point } from './geometry';
export { extractPositions, readPaths, readPolygons } from './geometry';

export type { CellStats, AggregatedCell } from './aggregate';
export {
  EARTH_WIDTH,
  toMercatorMeters,
  fromMercatorMeters,
  aggregateCells,
  buildCellVertices,
  pickCell,
} from './aggregate';

export { SPRITE_VERTEX, SPRITE_FRAGMENT } from './point-sprite';

export { loadImage } from './image';

export { buildImageQuad, QUAD_VERTEX, QUAD_FRAGMENT } from './quad';

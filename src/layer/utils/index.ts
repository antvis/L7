/** Shared pure-function layer APIs: value mapping, shared projection, geometry reading, cell aggregation. */

export type {
  RGBA,
  HexColor,
  ColorValue,
  AccessorDatum,
  Accessor,
  ScaleType,
  ScaleSpec,
  IdentityScaleSpec,
  ContinuousScaleSpec,
  QuantizeScaleSpec,
  ThresholdScaleSpec,
  OrdinalScaleSpec,
  ConstantChannel,
  FieldChannel,
  ChannelSpec,
  AccessorValue,
  SerializableAccessorValue,
} from './attributes';
export {
  resolveAccessor,
  resolveValuesFrom,
  resolveColors,
  resolveColorsFrom,
  resolveFloats,
  resolveFloatsFrom,
} from './attributes';

export { PROJECT_GLSL, projectionUniforms } from './shader';

export { OVER_BLEND } from './blend';

export type { Point } from './geometry';
export { extractPositions, readPaths, readPolygons } from './geometry';

export type { Bounds, CoordinateTree } from './bounds';
export { coordinateBounds } from './bounds';

export { densifyArc, densifyPath } from './geodesic';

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

export type { IconMapping, IconFrames } from './icon';
export { buildIconFrames } from './icon';

export { loadImage } from './image';

export type { CogImageData, CogRasterData, TerrainData } from './cog';
export { loadCogImage, loadCogRaster, loadCogTerrain } from './cog';
export { rasterValue, renderRaster, type RasterAnalysis } from './raster';

export { buildColumnVertices } from './column';
export type { PolygonMesh } from './polygon';
export { buildPolygonMesh, containsProjectedPolygon } from './polygon';
export type { TerrainMesh } from './terrain';
export { buildTerrainMesh } from './terrain';
export { toNumberArray } from './trips';
export type { DecodedMvtTile, MvtFeatureGroups, MvtFilter } from './mvt';
export { decodeMvtTile, selectMvtFeatures } from './mvt';

export type { ModelData, ModelPrimitiveData } from './model';

export type { PointCloudData, PointCloudAttributes, PointCloudChunk } from './point-cloud';
export {
  buildPointCloudAttributes,
  buildPointCloudChunks,
  loadPointCloud,
  offsetLngLat,
  selectPointCloudLod,
} from './point-cloud';

export type { QuadCoordinates, BitmapBounds } from './quad';
export { boundsToCoordinates, buildImageQuad, createImageQuadModel, createQuadTexture, createTexturedQuadModel, drawImageQuad, GEOGRAPHIC_IMAGE_FRAGMENT, GEOGRAPHIC_IMAGE_VERTEX, RASTER_TILE_VERTEX } from './quad';
export { ancestorTile, buildTileQuad, sourceTile, tileCenter, tileFromId, tileId, visibleRasterTiles, visibleTiles, type Tile } from './tile';

export {
  resolveLayerId,
  resolveVisible,
  resolveOpacity,
  resolvePickable,
} from './options';

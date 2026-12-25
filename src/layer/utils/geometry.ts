import { DataType } from 'apache-arrow';
import type { DataTable } from '../../source';
import type { LinePosition } from '../../source/geojson';
import { assert } from '../../utils/assert';

/** Minimal read surface over an Arrow row view */
type Row = { readonly length: number; get(i: number): unknown };
export type Point = [number, number];

function readPoint(p: unknown): Point | null {
  const v = p as { get(i: number): unknown } | null;
  if (!v) return null;
  return [v.get(0) as number, v.get(1) as number];
}

function readLinePosition(p: unknown): LinePosition | null {
  const row = p as Row | null;
  if (!row) return null;
  const x = row.get(0) as number;
  const y = row.get(1) as number;
  const z = row.length > 2 ? row.get(2) : null;
  return typeof z === 'number' ? [x, y, z] : [x, y];
}

/** List<FixedSizeList> row → coordinate path */
function readPathRow<T>(row: Row, read: (point: unknown) => T | null): T[] {
  const out: T[] = [];
  for (let j = 0; j < row.length; j++) {
    const point = read(row.get(j));
    if (point) out.push(point);
  }
  return out;
}

/** List<List<FS2>> row → list of paths (shared by multi-path / multi-ring) */
function readPathsRow<T>(row: Row, read: (point: unknown) => T | null): T[][] {
  const out: T[][] = [];
  for (let r = 0; r < row.length; r++) {
    const sub = row.get(r) as Row | null;
    if (!sub) continue;
    out.push(readPathRow(sub, read));
  }
  return out;
}

/** Reads the path list per feature: LineString → single path; MultiLineString → multiple paths. */
export function readPaths(data: DataTable): Point[][][] {
  return readPathFeatures(data, readPoint);
}

export function readLinePaths(data: DataTable): LinePosition[][][] {
  return readPathFeatures(data, readLinePosition);
}

function readPathFeatures<T>(data: DataTable, read: (point: unknown) => T | null): T[][][] {
  if (data.length === 0) return [];
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  assert(geometry, 'Layer data requires a geometry column');
  const childType = DataType.isList(geometry.type) ? geometry.type.children[0]?.type : undefined;
  assert(
    DataType.isFixedSizeList(childType) || DataType.isList(childType),
    'Expected LineString or MultiLineString geometry',
  );
  const isLineString = DataType.isFixedSizeList(childType);
  const out: T[][][] = [];
  for (let i = 0; i < data.length; i++) {
    const row = geometry.get(i) as Row | null;
    if (row) out.push(isLineString ? [readPathRow(row, read)] : readPathsRow(row, read));
    else out.push([]);
  }
  return out;
}

/** List<List<List<FS2>>> row → list of polygons (MultiPolygon row) */
function readPolygonsRow(row: Row): Point[][][] {
  const out: Point[][][] = [];
  for (let p = 0; p < row.length; p++) {
    const sub = row.get(p) as Row | null;
    if (!sub) continue;
    out.push(readPathsRow(sub, readPoint));
  }
  return out;
}

/** Reads the polygon list per feature: Polygon → single polygon; MultiPolygon → multiple polygons. */
export function readPolygons(data: DataTable): Point[][][][] {
  if (data.length === 0) return [];
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  assert(geometry, 'Layer data requires a geometry column');
  const childType = DataType.isList(geometry.type) ? geometry.type.children[0]?.type : undefined;
  assert(DataType.isList(childType), 'Expected Polygon or MultiPolygon geometry');
  const isPolygon = DataType.isFixedSizeList(childType.children[0]?.type);
  const out: Point[][][][] = [];
  for (let i = 0; i < data.length; i++) {
    const row = geometry.get(i) as Row | null;
    if (row) out.push(isPolygon ? [readPathsRow(row, readPoint)] : readPolygonsRow(row));
    else out.push([]);
  }
  return out;
}

/** Extracts planar coordinates from a GeoArrow Point column (Point only). */
export function extractPositions(data: DataTable): Float32Array {
  if (data.length === 0) return new Float32Array(0);
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  assert(
    geometry && DataType.isFixedSizeList(geometry.type) && (geometry.type.listSize === 2 || geometry.type.listSize === 3),
    'Expected Point geometry',
  );
  const out = new Float32Array(data.length * 2);
  const { listSize } = geometry.type;
  const coords = geometry.getChildAt(0)!;
  for (let index = 0; index < data.length; index++) {
    out[index * 2] = coords.get(index * listSize);
    out[index * 2 + 1] = coords.get(index * listSize + 1);
  }
  return out;
}

export function extractPointElevations(data: DataTable): Float32Array | undefined {
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  if (!geometry || !DataType.isFixedSizeList(geometry.type) || geometry.type.listSize !== 3) return undefined;
  const coords = geometry.getChildAt(0)!;
  return Float32Array.from({ length: data.length }, (_, index) => coords.get(index * 3 + 2) ?? 0);
}

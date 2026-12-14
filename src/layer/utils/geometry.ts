import { FixedSizeList, List } from 'apache-arrow';
import type { DataTable } from '../../source';
import type { LinePosition } from '../../source/geojson';

/** arrow 行视图的最小读取面 */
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

/** List<FixedSizeList> 行 → 坐标路径 */
function readPathRow<T>(row: Row, read: (point: unknown) => T | null): T[] {
  const out: T[] = [];
  for (let j = 0; j < row.length; j++) {
    const point = read(row.get(j));
    if (point) out.push(point);
  }
  return out;
}

/** List<List<FS2>> 行 → 路径列表（多路径 / 多环通用） */
function readPathsRow<T>(row: Row, read: (point: unknown) => T | null): T[][] {
  const out: T[][] = [];
  for (let r = 0; r < row.length; r++) {
    const sub = row.get(r) as Row | null;
    if (!sub) continue;
    out.push(readPathRow(sub, read));
  }
  return out;
}

/** 读取每要素的路径列表：LineString → 单路径；MultiLineString → 多路径。 */
export function readPaths(data: DataTable): Point[][][] {
  return readPathFeatures(data, readPoint);
}

export function readLinePaths(data: DataTable): LinePosition[][][] {
  return readPathFeatures(data, readLinePosition);
}

function readPathFeatures<T>(data: DataTable, read: (point: unknown) => T | null): T[][][] {
  if (data.length === 0) return [];
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  if (!geometry) throw new Error('[l7] 图层需要含几何列的数据');
  const childType = geometry.type.children[0].type;
  if (!(childType instanceof FixedSizeList) && !(childType instanceof List)) {
    throw new Error('[l7] line 图层需要 LineString / MultiLineString 几何');
  }
  const out: T[][][] = [];
  for (let i = 0; i < data.length; i++) {
    const row = geometry.get(i) as Row | null;
    if (row) out.push(childType instanceof FixedSizeList ? [readPathRow(row, read)] : readPathsRow(row, read));
    else out.push([]);
  }
  return out;
}

/** List<List<List<FS2>>> 行 → 多边形列表（MultiPolygon 行） */
function readPolygonsRow(row: Row): Point[][][] {
  const out: Point[][][] = [];
  for (let p = 0; p < row.length; p++) {
    const sub = row.get(p) as Row | null;
    if (!sub) continue;
    out.push(readPathsRow(sub, readPoint));
  }
  return out;
}

/** 读取每要素的多边形列表：Polygon → 单多边形；MultiPolygon → 多多边形。 */
export function readPolygons(data: DataTable): Point[][][][] {
  if (data.length === 0) return [];
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  if (!geometry) throw new Error('[l7] 图层需要含几何列的数据');
  const childType = geometry.type.children[0].type;
  if (!(childType instanceof List)) {
    throw new Error('[l7] fill 图层需要 Polygon / MultiPolygon 几何');
  }
  const isPolygon = childType.children[0].type instanceof FixedSizeList;
  const out: Point[][][][] = [];
  for (let i = 0; i < data.length; i++) {
    const row = geometry.get(i) as Row | null;
    if (row) out.push(isPolygon ? [readPathsRow(row, readPoint)] : readPolygonsRow(row));
    else out.push([]);
  }
  return out;
}

/** 从 GeoArrow Point 列提取平面坐标（仅支持 Point）。 */
export function extractPositions(data: DataTable): Float32Array {
  if (data.length === 0) return new Float32Array(0);
  const geometry = data.arrow.getChild(data.geometryColumn ?? 'geometry');
  if (!(geometry?.type instanceof FixedSizeList) || (geometry.type.listSize !== 2 && geometry.type.listSize !== 3)) {
    throw new Error('[l7] 点图层需要 Point 几何');
  }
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
  if (!(geometry?.type instanceof FixedSizeList) || geometry.type.listSize !== 3) return undefined;
  const coords = geometry.getChildAt(0)!;
  return Float32Array.from({ length: data.length }, (_, index) => coords.get(index * 3 + 2) ?? 0);
}

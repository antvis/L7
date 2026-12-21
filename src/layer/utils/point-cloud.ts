import { parseColor } from '../../utils/color';
import { assert } from '../../utils/assert';
import { getLoaderRegistry } from '../../loader';
import type { ColorValue } from './attributes';

/** Single-buffer point cloud data: positions are east/north/up meter coordinates near the anchor. */
export interface PointCloudData {
  positions: ArrayLike<number>;
  /** Per-point RGB or RGBA, channel range 0-255. */
  colors?: ArrayLike<number>;
}

export interface PointCloudAttributes {
  positions: Float32Array;
  colors: Float32Array;
  pointCount: number;
}

export interface PointCloudChunk {
  positions: Float32Array;
  colors: Float32Array;
  center: [number, number, number];
  counts: [number, number, number];
  indexes?: Uint32Array;
}

const CHUNK_SIZE_METERS = 200;

function reorderChunk(
  source: PointCloudAttributes,
  indexes: number[],
  keepIndexes: boolean,
): PointCloudChunk {
  const order = [
    ...indexes.filter((_, index) => index % 16 === 0),
    ...indexes.filter((_, index) => index % 4 === 0 && index % 16 !== 0),
    ...indexes.filter((_, index) => index % 4 !== 0),
  ];
  const positions = new Float32Array(order.length * 3);
  const colors = new Float32Array(order.length * 4);
  const center: [number, number, number] = [0, 0, 0];
  for (let target = 0; target < order.length; target++) {
    const sourceIndex = order[target];
    positions.set(source.positions.subarray(sourceIndex * 3, sourceIndex * 3 + 3), target * 3);
    colors.set(source.colors.subarray(sourceIndex * 4, sourceIndex * 4 + 4), target * 4);
    center[0] += source.positions[sourceIndex * 3];
    center[1] += source.positions[sourceIndex * 3 + 1];
    center[2] += source.positions[sourceIndex * 3 + 2];
  }
  if (order.length) {
    center[0] /= order.length;
    center[1] /= order.length;
    center[2] /= order.length;
  }
  return {
    positions,
    colors,
    center,
    counts: [Math.ceil(order.length / 16), Math.ceil(order.length / 4), order.length],
    ...(keepIndexes && { indexes: Uint32Array.from(order) }),
  };
}

export function buildPointCloudChunks(
  attributes: PointCloudAttributes,
  lod: boolean,
  keepIndexes = false,
): PointCloudChunk[] {
  if (!lod || attributes.pointCount === 0) {
    return [{
      positions: attributes.positions,
      colors: attributes.colors,
      center: [0, 0, 0],
      counts: [attributes.pointCount, attributes.pointCount, attributes.pointCount],
    }];
  }
  const groups = new Map<string, number[]>();
  for (let index = 0; index < attributes.pointCount; index++) {
    const x = attributes.positions[index * 3];
    const y = attributes.positions[index * 3 + 1];
    const key = `${Math.floor(x / CHUNK_SIZE_METERS)},${Math.floor(y / CHUNK_SIZE_METERS)}`;
    const indexes = groups.get(key);
    if (indexes) indexes.push(index);
    else groups.set(key, [index]);
  }
  return [...groups.values()].map((indexes) => reorderChunk(attributes, indexes, keepIndexes));
}

export function selectPointCloudLod(
  counts: PointCloudChunk['counts'],
  pixelsPerMeter: number,
  distanceRatio: number,
): number {
  if (pixelsPerMeter < 0.03 || distanceRatio > 0.45) return counts[0];
  if (pixelsPerMeter < 0.1 || distanceRatio > 0.22) return counts[1];
  return counts[2];
}

export function offsetLngLat(
  anchor: [number, number, number],
  offset: [number, number, number],
): [number, number] {
  const latitude = anchor[1] + offset[1] / 111_320;
  const longitude = anchor[0] + offset[0] / (111_320 * Math.cos(anchor[1] * Math.PI / 180));
  return [longitude, latitude];
}

interface PointCloudMesh {
  attributes: {
    POSITION?: { value: ArrayLike<number> };
    COLOR_0?: { value: ArrayLike<number> };
  };
}

type LoadPointCloud = (
  url: string,
  loaders: unknown[],
  options: { core: { worker: boolean; fetch: { signal?: AbortSignal } } },
) => Promise<PointCloudMesh>;

/** PLY / LAS / LAZ parsed by loaders.gl workers in the browser. */
export async function loadPointCloud(
  url: string,
  signal?: AbortSignal,
): Promise<PointCloudData> {
  const dependencies = getLoaderRegistry().pointCloud;
  assert(dependencies, 'Import "@antv/l7/loaders/point-cloud" before loading a point cloud URL');
  const load = dependencies.load as LoadPointCloud;
  const mesh = await load(url, [dependencies.PLYLoader, dependencies.LASLoader], {
    core: { worker: true, fetch: { signal } },
  });
  const positions = mesh.attributes.POSITION?.value;
  assert(positions, 'Point cloud file is missing the POSITION attribute');
  const bounds = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (let index = 0; index < positions.length; index += 3) {
    bounds[0] = Math.min(bounds[0], positions[index]);
    bounds[1] = Math.min(bounds[1], positions[index + 1]);
    bounds[2] = Math.min(bounds[2], positions[index + 2]);
    bounds[3] = Math.max(bounds[3], positions[index]);
    bounds[4] = Math.max(bounds[4], positions[index + 1]);
    bounds[5] = Math.max(bounds[5], positions[index + 2]);
  }
  const origin = [(bounds[0] + bounds[3]) / 2, (bounds[1] + bounds[4]) / 2, bounds[2]];
  const localPositions = new Float32Array(positions.length);
  for (let index = 0; index < positions.length; index += 3) {
    localPositions[index] = positions[index] - origin[0];
    localPositions[index + 1] = positions[index + 1] - origin[1];
    localPositions[index + 2] = positions[index + 2] - origin[2];
  }
  return {
    positions: localPositions,
    colors: mesh.attributes.COLOR_0?.value,
  };
}

export function buildPointCloudAttributes(
  data: PointCloudData,
  color: ColorValue,
  opacity: number,
): PointCloudAttributes {
  assert(data.positions.length % 3 === 0, 'point-cloud.positions length must be a multiple of 3');
  const pointCount = data.positions.length / 3;
  const positions = data.positions instanceof Float32Array
    ? data.positions
    : Float32Array.from(data.positions);
  const colors = new Float32Array(pointCount * 4);
  const fallback = parseColor(color);

  if (!data.colors) {
    for (let index = 0; index < pointCount; index++) {
      colors.set([fallback[0], fallback[1], fallback[2], fallback[3] * opacity], index * 4);
    }
    return { positions, colors, pointCount };
  }

  const channels = data.colors.length / pointCount;
  assert(channels === 3 || channels === 4, 'point-cloud.colors must contain RGB or RGBA values for each point');
  for (let index = 0; index < pointCount; index++) {
    const source = index * channels;
    const target = index * 4;
    colors[target] = data.colors[source] / 255;
    colors[target + 1] = data.colors[source + 1] / 255;
    colors[target + 2] = data.colors[source + 2] / 255;
    colors[target + 3] = (channels === 4 ? data.colors[source + 3] / 255 : 1) * opacity;
  }
  return { positions, colors, pointCount };
}

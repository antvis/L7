import { describe, expect, it } from 'vitest';
import type { Viewport } from '../../../../src/engine/camera';
import { buildPolygonMesh, containsProjectedRing } from '../../../../src/layer/utils/polygon';

const square: [number, number][] = [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]];

describe('buildPolygonMesh', () => {
  it('挤出多边形生成顶面与四面侧墙', () => {
    const mesh = buildPolygonMesh([[[square]]], [120], true);
    expect(mesh.positions).toHaveLength(30 * 4);
    expect(mesh.shades).toHaveLength(30);
    expect(Math.max(...mesh.positions.filter((_, index) => index % 4 === 2))).toBe(120);
    expect(mesh.positions.filter((_, index) => index % 4 === 3)).toEqual(new Float32Array(30).fill(5));
  });

  it('未闭合环正确挤出，负高程保持在地面', () => {
    const ring = square.slice(0, -1);
    const elevated = buildPolygonMesh([[[ring]]], [12], true);
    const belowGround = buildPolygonMesh([[[ring]]], [-1], true);
    expect(elevated.positions).toHaveLength(30 * 4);
    expect(belowGround.positions).toHaveLength(6 * 4);
    expect(belowGround.positions.filter((_, index) => index % 4 === 2)).toEqual(new Float32Array(6));
  });
});

describe('containsProjectedRing', () => {
  it('球面环拾取使用经纬度，退化环不命中', () => {
    const globe: Viewport = {
      projection: 'globe',
      width: 100,
      height: 100,
      dpr: 1,
      project: (lngLat) => [lngLat[0], lngLat[1]],
      unproject: (pixel) => [pixel[0], pixel[1]],
    };
    expect(containsProjectedRing(square, [5, 5], globe)).toBe(true);
    expect(containsProjectedRing([[0, 0], [1, 1]], [0, 0], globe)).toBe(false);
  });
});

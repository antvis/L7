import { describe, it, expect } from 'vitest';
import { pickNearest } from '../../../../src/layer/point/pick';
import type { Viewport } from '../../../../src/engine/camera';

// 单位视口：经纬度数值即像素值
const identityViewport: Viewport = {
  width: 100,
  height: 100,
  dpr: 1,
  project: (lngLat) => [lngLat[0], lngLat[1]],
  unproject: (pixel) => [pixel[0], pixel[1]],
};

describe('pickNearest', () => {
  const positions = new Float32Array([10, 10, 50, 50, 90, 90]);

  it('命中最近点', () => {
    expect(pickNearest(positions, [51, 52], identityViewport, 5)).toBe(1);
    expect(pickNearest(positions, [8, 9], identityViewport, 5)).toBe(0);
  });

  it('超出半径未命中', () => {
    expect(pickNearest(positions, [70, 70], identityViewport, 5)).toBeNull();
  });

  it('空数据未命中', () => {
    expect(pickNearest(new Float32Array(0), [0, 0], identityViewport, 5)).toBeNull();
  });

  it('逐要素尺寸参与半径', () => {
    const sizes = new Float32Array([2, 20]);
    expect(pickNearest(positions, [52, 48], identityViewport, sizes)).toBe(1);
    expect(pickNearest(positions, [15, 5], identityViewport, sizes)).toBeNull();
  });
});

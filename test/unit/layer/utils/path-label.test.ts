import { describe, expect, it } from 'vitest';
import type { Viewport } from '../../../../src/engine/camera';
import { projectLabelPath } from '../../../../src/layer/utils/path-label';

describe('projectLabelPath', () => {
  const viewport: Viewport = {
    width: 200,
    height: 200,
    dpr: 2,
    project: (lngLat) => [lngLat[0], lngLat[1]],
    unproject: (pixel) => [pixel[0], pixel[1]],
  };

  it('按 CSS 像素取最长可见路径，并将标注居中在裁剪后的线段上', () => {
    const label = projectLabelPath([
      [[0, 20], [120, 20]],
      [[-80, 40], [320, 40]],
      [[0, -2], [200, -2]],
    ], 40, viewport)!;

    expect(label.at(0)).toMatchObject({ x: expect.closeTo(30), y: 20 });
    expect(label.at(40)).toMatchObject({ x: expect.closeTo(70), y: 20 });
  });

  it('反向路径上的标注仍从左向右排布，并在跨线段时插值深度', () => {
    const label = projectLabelPath([[[160, 40], [80, 40], [80, 40], [20, 40]]], 50, {
      ...viewport, projectDepth: ([x]) => x / 200,
    })!;

    expect(label.at(0)).toMatchObject({ x: 20, y: 20, cos: 1 });
    expect(label.at(50)).toMatchObject({ x: 70, y: 20, cos: 1 });
    expect(label.at(50).depth).toBeCloseTo(0.7);
    expect(label.at(0).depth).toBeCloseTo(0.2);
  });

  it('视野背面的线段会断开路径，标注不能跨越两段短线', () => {
    expect(projectLabelPath([[[10, 40], [30, 40], [60, 40], [90, 40], [110, 40]]], 18, {
      ...viewport, projectDepth: ([x]) => x === 60 ? 2 : 0,
    })).toBeUndefined();
  });
});

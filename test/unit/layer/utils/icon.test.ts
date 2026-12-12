import { describe, expect, it } from 'vitest';
import { buildIconFrames } from '../../../../src/layer/utils/icon';

describe('buildIconFrames', () => {
  it('sprite atlas 解析逐要素 UV、宽高比和锚点', () => {
    const frames = buildIconFrames(
      ['pin', 'car'],
      {
        pin: { x: 0, y: 0, width: 32, height: 64, anchorX: 16, anchorY: 64 },
        car: { x: 32, y: 0, width: 64, height: 32 },
      },
      96,
      64,
    );
    expect(frames.uvRects[0]).toBe(0);
    expect(frames.uvRects[1]).toBe(0);
    expect(frames.uvRects[2]).toBeCloseTo(1 / 3);
    expect(frames.uvRects[3]).toBe(1);
    expect(Array.from(frames.layouts.slice(0, 3))).toEqual([0.5, 0.5, 1]);
    expect(Array.from(frames.layouts.slice(3, 6))).toEqual([2, 0.5, 0.5]);
  });
});

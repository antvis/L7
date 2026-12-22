import { describe, it, expect } from 'vitest';
import { buildColorizeFragment } from '../../../../src/layer/heatmap/ramp';

describe('buildColorizeFragment', () => {
  it('纯颜色数组等价于显式等距停靠点，并兼容 RGBA', () => {
    expect(buildColorizeFragment(['#000', [1, 0, 0, 1], '#fff'])).toBe(
      buildColorizeFragment([
        { position: 0, color: '#000' },
        { position: 0.5, color: [1, 0, 0, 1] },
        { position: 1, color: '#fff' },
      ]),
    );
  });

  it('支持透明渐入（#rrggbbaa）', () => {
    const source = buildColorizeFragment(['#0000ff00', '#ff0000']);
    expect(source).toContain('vec4(0.0000, 0.0000, 1.0000, 0.0000)');
  });

  it.each([-0.1, 1.1, NaN, Infinity])('拒绝超出范围的位置 %s', (position) => {
    expect(() => buildColorizeFragment([
      { position: 0, color: '#000' },
      { position, color: '#fff' },
    ])).toThrow(/colorRamp\[1\]\.position must be in \[0, 1\]/);
  });

  it.each([0.4, 0.5])('拒绝非递增的位置 %s', (position) => {
    expect(() => buildColorizeFragment([
      { position: 0.5, color: '#000' },
      { position, color: '#fff' },
    ])).toThrow(/colorRamp\[1\]\.position must be strictly increasing/);
  });

  it('拒绝混用颜色和停靠点', () => {
    // @ts-expect-error Simulate invalid JavaScript input.
    expect(() => buildColorizeFragment(['#000', { position: 1, color: '#fff' }]))
      .toThrow(/colorRamp\[1\] must not mix/);
  });
});

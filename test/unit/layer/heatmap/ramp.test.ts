import { describe, it, expect } from 'vitest';
import { buildColorizeFragment } from '../../../../src/layer/heatmap/ramp';

describe('buildColorizeFragment', () => {
  it('色带烘进 shader', () => {
    const source = buildColorizeFragment(['#000000', '#ffffff']);
    expect(source).toContain('RAMP_0');
    expect(source).toContain('RAMP_1');
    // 2 停靠点 → 归一化乘 (N-1) = 1
    expect(source).toContain('* 1.0');
  });

  it('支持透明渐入（#rrggbbaa）', () => {
    const source = buildColorizeFragment(['#0000ff00', '#ff0000']);
    expect(source).toContain('vec4(0.0000, 0.0000, 1.0000, 0.0000)');
  });
});

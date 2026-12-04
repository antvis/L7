import { describe, expect, it } from 'vitest';
import { CogLayer } from '../../../../src/layer/cog';

describe('CogLayer', () => {
  it('支持已解码的 RGBA 栅格', () => {
    const layer = new CogLayer({
      data: {
        bounds: [100, 20, 110, 30],
        width: 1,
        height: 1,
        pixels: new Uint8Array([255, 0, 0, 255]),
      },
    });
    expect(layer.id).toBe('cog-layer');
    expect(layer.pickable).toBe(false);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { ElevationScale } from '../../../../src/layer/utils/elevation-scale';

describe('ElevationScale', () => {
  it('carries the last drawn multiplier into a replacement with a different target and duration', () => {
    const now = vi.spyOn(performance, 'now').mockReturnValue(0);
    try {
      const current = new ElevationScale({ transitions: { elevationScale: { from: 0, duration: 1000 } } });
      expect(current.sample()).toBe(0);
      now.mockReturnValue(500);
      expect(current.sample()).toBe(0.5);

      const replacement = new ElevationScale({
        elevationScale: 2, transitions: { elevationScale: { duration: 200 } },
      });
      replacement.inherit(current);
      expect(replacement.sample()).toBe(0.5);
      now.mockReturnValue(600);
      replacement.setTarget(2);
      expect(replacement.sample()).toBe(1.25);
      now.mockReturnValue(700);
      const invalidate = vi.fn();
      expect(replacement.sample(invalidate)).toBe(2);
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      now.mockRestore();
    }
  });
});

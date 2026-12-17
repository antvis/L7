import { describe, expect, it } from 'vitest';
import { toNumberArray } from '../../../../src/layer/utils/trips';

describe('toNumberArray', () => {
  it('accepts arrays and indexed Arrow-style values in order', () => {
    const times = [0, 12, 30];
    expect(toNumberArray(times)).toEqual(times);
    expect(toNumberArray({ length: times.length, get: (index: number) => times[index] })).toEqual(times);
    expect(toNumberArray(undefined)).toEqual([]);
  });

  it.each([NaN, Infinity, '12'])('rejects invalid timestamps (%s)', (timestamp) => {
    expect(() => toNumberArray([0, timestamp])).toThrow();
  });
});

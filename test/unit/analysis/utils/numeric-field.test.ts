import { describe, expect, it } from 'vitest';
import type { AnalysisFeature } from '../../../../src/analysis/types';
import { numericField } from '../../../../src/analysis/utils';

function feature(properties: Record<string, unknown>): AnalysisFeature {
  return {
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [0, 0] },
    properties,
  };
}

describe('numericField', () => {
  it('ignores inherited numeric properties', () => {
    const inherited = Object.create({ temperature: 25 }) as Record<string, unknown>;

    expect(numericField(feature(inherited), 'temperature')).toBeUndefined();
    expect(numericField(feature({}), 'constructor')).toBeUndefined();
  });

  it('reads finite own numeric properties including null-prototype objects', () => {
    const nullProto = Object.assign(Object.create(null) as Record<string, unknown>, { temperature: 18.5 });

    expect(numericField(feature({ temperature: 12 }), 'temperature')).toBe(12);
    expect(numericField(feature(nullProto), 'temperature')).toBe(18.5);
    expect(numericField(feature({ temperature: Number.NaN }), 'temperature')).toBeUndefined();
    expect(numericField(feature({ temperature: '12' }), 'temperature')).toBeUndefined();
  });
});

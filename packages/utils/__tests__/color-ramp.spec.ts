import { generateLinearRamp } from '../src/color';

describe('generateLinearRamp', () => {
  const colorRamp = {
    type: 'linear' as const,
    colors: ['#ff0000', '#00ff00', '#0000ff'],
    positions: [0, 5000, 10000],
  };

  function stopOffsets(domain: [number, number]) {
    const spy = jest.spyOn(CanvasGradient.prototype, 'addColorStop');
    try {
      generateLinearRamp(colorRamp, domain);
      return spy.mock.calls.map(([offset]) => offset);
    } finally {
      spy.mockRestore();
    }
  }

  it('maps ramp positions inside the domain to stop offsets', () => {
    expect(stopOffsets([0, 10000])).toEqual([0, 0.5, 1]);
  });

  it('clamps ramp positions above the domain max instead of throwing', () => {
    expect(() => generateLinearRamp(colorRamp, [0, 8000])).not.toThrow();
    expect(stopOffsets([0, 8000])).toEqual([0, 0.625, 1]);
  });

  it('clamps ramp positions below the domain min', () => {
    expect(stopOffsets([2000, 10000])).toEqual([0, 0.375, 1]);
  });
});

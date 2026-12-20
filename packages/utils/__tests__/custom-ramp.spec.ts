import { generateCustomRamp, generateQuantizeRamp } from '../src/color';

// [fillStyle, x, width] of every fillRect call made while drawing a ramp
function rampFills(draw: () => void) {
  const fills: [string, number, number][] = [];
  const spy = jest
    .spyOn(CanvasRenderingContext2D.prototype, 'fillRect')
    .mockImplementation(function (this: CanvasRenderingContext2D, x, _y, width) {
      fills.push([this.fillStyle as string, x, width]);
    });
  try {
    draw();
    return fills;
  } finally {
    spy.mockRestore();
  }
}

describe('generateCustomRamp', () => {
  const colorRamp = {
    type: 'custom' as const,
    colors: ['#ff0000', '#00ff00', '#0000ff'],
    positions: [0, 10, 20, 30],
  };

  it('fills all 256 pixels, including the last one for the domain max', () => {
    expect(rampFills(() => generateCustomRamp(colorRamp, [0, 30]))).toEqual([
      ['#ff0000', 0, 85],
      ['#00ff00', 85, 86],
      ['#0000ff', 171, 85],
    ]);
  });

  it('clips positions outside the domain', () => {
    expect(rampFills(() => generateCustomRamp(colorRamp, [10, 20]))).toEqual([['#00ff00', 0, 256]]);
  });
});

describe('generateQuantizeRamp', () => {
  it('splits the 256 pixels into whole-pixel bands', () => {
    const colorRamp = {
      type: 'quantize' as const,
      colors: ['#ff0000', '#00ff00', '#0000ff'],
      positions: [0, 0.5, 1],
    };
    expect(rampFills(() => generateQuantizeRamp(colorRamp))).toEqual([
      ['#ff0000', 0, 85],
      ['#00ff00', 85, 86],
      ['#0000ff', 171, 85],
    ]);
  });
});

import { parseColor } from '../src/color-parser';

describe('parseColor', () => {
  it('clamps percentage rgb channels to 0..255', () => {
    expect(parseColor('rgb(150%, 0%, 0%)')).toEqual({ r: 255, g: 0, b: 0, opacity: 1 });
  });

  it('clamps negative rgb channels instead of rejecting them', () => {
    expect(parseColor('rgb(-1, 0, 0)')).toEqual({ r: 0, g: 0, b: 0, opacity: 1 });
    expect(parseColor('rgb(-10%, 50%, 300)')).toEqual({ r: 0, g: 128, b: 255, opacity: 1 });
  });

  it('clamps alpha to 0..1', () => {
    expect(parseColor('rgba(0, 0, 0, 1.5)')?.opacity).toBe(1);
    expect(parseColor('rgba(255, 0, 0, 200%)')?.opacity).toBe(1);
    expect(parseColor('rgba(0, 0, 0, -0.5)')?.opacity).toBe(0);
    expect(parseColor('hsla(0, 100%, 50%, 1.5)')?.opacity).toBe(1);
  });

  it('clamps hsl saturation and lightness to 0%..100%', () => {
    expect(parseColor('hsl(0, 150%, 50%)')).toEqual({ r: 255, g: 0, b: 0, opacity: 1 });
    expect(parseColor('hsl(0, 100%, 150%)')).toEqual({ r: 255, g: 255, b: 255, opacity: 1 });
  });

  it('wraps negative hues', () => {
    expect(parseColor('hsl(-120, 100%, 50%)')).toEqual(parseColor('hsl(240, 100%, 50%)'));
  });

  it('keeps in-range colors unchanged', () => {
    expect(parseColor('rgb(255, 128, 0)')).toEqual({ r: 255, g: 128, b: 0, opacity: 1 });
    expect(parseColor('rgba(100%, 0%, 0%, 50%)')).toEqual({ r: 255, g: 0, b: 0, opacity: 0.5 });
    expect(parseColor('hsl(120, 100%, 25%)')).toEqual({ r: 0, g: 128, b: 0, opacity: 1 });
    expect(parseColor('rgba(10, 20, 30, .5)')).toEqual({ r: 10, g: 20, b: 30, opacity: 0.5 });
  });
});

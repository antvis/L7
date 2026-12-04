import { describe, it, expect } from 'vitest';
import { parseColor } from '../../../src/utils/color';

describe('parseColor', () => {
  it('解析 #rgb 短格式', () => {
    expect(parseColor('#f00')).toEqual([1, 0, 0, 1]);
  });

  it('解析 #rrggbb', () => {
    expect(parseColor('#d93421')).toEqual([217 / 255, 52 / 255, 33 / 255, 1]);
  });

  it('解析 #rrggbbaa 带透明度', () => {
    expect(parseColor('#d9342180')).toEqual([217 / 255, 52 / 255, 33 / 255, 128 / 255]);
  });

  it('RGBA 元组原样返回', () => {
    const input: [number, number, number, number] = [0.5, 0.5, 0.5, 1];
    const parsed = parseColor(input);
    expect(parsed).toEqual(input);
    expect(parsed).not.toBe(input);
  });

  it('非法格式抛错', () => {
    expect(() => parseColor('red')).toThrow();
    expect(() => parseColor('#12345')).toThrow();
    expect(() => parseColor('#zzzzzz')).toThrow();
    expect(() => parseColor([255, 0, 0, 1])).toThrow();
  });
});

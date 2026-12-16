import { describe, expect, it } from 'vitest';
import {
  addMetersToLngLat,
  advectWind,
  buildWindField,
  sampleWind,
} from '../../../../src/layer/wind/utils';

const positions = new Float32Array([
  100, 20,
  102, 20,
  100, 22,
  102, 22,
]);

describe('wind field utils', () => {
  it('按真实经纬网格做双线性采样', () => {
    const field = buildWindField(
      positions,
      new Float32Array([0, 2, 2, 4]),
      new Float32Array([4, 2, 2, 0]),
    );
    expect(sampleWind(field, 101, 21)).toEqual([2, 2]);
  });

  it('米制东西位移会按纬度修正经度变化', () => {
    const equator = addMetersToLngLat(0, 0, 1000, 0);
    const highLatitude = addMetersToLngLat(0, 60, 1000, 0);
    expect(highLatitude[0]).toBeCloseTo(equator[0] * 2, 5);
  });

  it('RK2 在半步位置重新采样后推进粒子', () => {
    const field = buildWindField(
      positions,
      new Float32Array([10, 10, 10, 10]),
      new Float32Array([0, 0, 0, 0]),
    );
    const next = advectWind(field, 101, 21, 10, 1)!;
    expect(next[0]).toBeGreaterThan(101);
    expect(next[1]).toBeCloseTo(21, 8);
  });

  it('缺失网格值不参与插值', () => {
    const field = buildWindField(
      new Float32Array([
        100, 20,
        102, 20,
        104, 20,
        100, 22,
        102, 22,
        104, 22,
      ]),
      new Float32Array([Number.NaN, 1, 1, 1, 1, 1]),
      new Float32Array([1, 1, 1, 1, 1, 1]),
    );
    expect(sampleWind(field, 101, 21)).toBeNull();
  });

  it('没有完整插值单元时明确报错', () => {
    expect(() =>
      buildWindField(
        new Float32Array([100, 20, 102, 22]),
        new Float32Array([1, 1]),
        new Float32Array([1, 1]),
      ),
    ).toThrow('one complete 2x2 grid cell');
  });
});

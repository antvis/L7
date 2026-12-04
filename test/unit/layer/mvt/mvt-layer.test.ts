import { describe, expect, it } from 'vitest';
import { MvtLayer } from '../../../../src/layer/mvt';
import { decodeMvtTile } from '../../../../src/layer/utils/mvt';

describe('MvtLayer', () => {
  it('使用 XYZ PBF 模板', () => {
    const layer = new MvtLayer({ data: 'https://tiles/{z}/{x}/{y}.pbf' });
    expect(layer.id).toBe('mvt-layer');
    expect(layer.visible).toBe(true);
  });

  it('空 PBF 解码为空分组', () => {
    expect(decodeMvtTile(new Uint8Array(), { z: 0, x: 0, y: 0 })).toEqual({
      points: [],
      lines: [],
      polygons: [],
    });
  });
});

import { describe, it, expect } from 'vitest';
import { tdtStyle } from '../../../src/basemap/tdt';

describe('tdtStyle', () => {
  it('矢量底图 + 注记两个 raster source，tk 注入 URL', () => {
    const style = tdtStyle('my-token');
    expect(style.version).toBe(8);
    expect(Object.keys(style.sources)).toEqual(['tdt-vec', 'tdt-cva']);

    const vec = style.sources['tdt-vec'];
    expect(vec.type).toBe('raster');
    expect(vec.tileSize).toBe(256);
    expect(vec.tiles).toHaveLength(8); // t0-t7 子域
    expect(vec.tiles[0]).toBe(
      'https://t0.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=my-token',
    );
    expect(style.sources['tdt-cva'].tiles[0]).toContain('T=cva_w');
  });

  it('layers 引用对应 source', () => {
    const style = tdtStyle('tk');
    expect(style.layers.map((l) => [l.id, l.source])).toEqual([
      ['tdt-vec', 'tdt-vec'],
      ['tdt-cva', 'tdt-cva'],
    ]);
  });

  it.each([
    ['image', 'img_w', 'cia_w'],
    ['terrain', 'ter_w', 'cta_w'],
  ] as const)('%s 底图使用对应底图和注记服务', (type, base, label) => {
    const style = tdtStyle('tk', type);

    expect(Object.keys(style.sources)).toEqual([
      `tdt-${base.replace('_w', '')}`,
      `tdt-${label.replace('_w', '')}`,
    ]);
    expect(Object.values(style.sources)[0].tiles[0]).toContain(`T=${base}`);
    expect(Object.values(style.sources)[1].tiles[0]).toContain(`T=${label}`);
  });
});

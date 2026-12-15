import type { Device } from '@luma.gl/core';
import { describe, expect, it, vi } from 'vitest';
import { FeatureStyles } from '../../../../src/layer/utils/feature-styles';
import { tableFromGeoJSON } from '../../../../src/source/geojson';

describe('FeatureStyles', () => {
  it('仅写入覆盖颜色的缓冲范围，清除时恢复默认颜色', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [1, 1] } },
      ],
    });
    const write = vi.fn((values: Float32Array, start: number) => ({ values: Array.from(values), start }));
    const createBuffer = vi.fn(() => ({ write }));
    const device = { createBuffer } as unknown as Device;
    const styles = new FeatureStyles(data, undefined, new Float32Array([1, 0, 0, 0.5, 0, 1, 0, 0.5]), 0.5);
    styles.build(device, new Uint32Array([0, 2, 3]));
    styles.set(new Map([[1, { fill: '#0000ff', visible: false }]]), 'fill');
    styles.set(new Map([[1, null]]), 'fill');
    expect(createBuffer).toHaveBeenCalledTimes(1);
    expect(write.mock.results.map(({ value }) => value)).toEqual([
      { values: [0, 0, 1, -1], start: 32 },
      { values: [0, 1, 0, 0.5], start: 32 },
    ]);
  });

  it('悬停和选中颜色独立于应用状态，隐藏仍生效，清除后恢复应用颜色', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ id: 'district', geometry: { type: 'Point', coordinates: [0, 0] } }],
    });
    const write = vi.fn((values: Float32Array) => Array.from(values));
    const device = { createBuffer: () => ({ write }) } as unknown as Device;
    const styles = new FeatureStyles(data, undefined, new Float32Array([1, 0, 0, 1]), 1);
    styles.build(device, new Uint32Array([0, 1]));
    styles.set(new Map([['district', { fill: '#00ff00' }]]), 'fill');
    styles.set(new Map([['district', { fill: '#0000ff' }]]), 'fill', true);
    expect(write.mock.results.at(-1)?.value).toEqual([0, 0, 1, 1]);

    styles.set(new Map([['district', { fill: '#ff00ff', visible: false }]]), 'fill');
    expect(write.mock.results.at(-1)?.value).toEqual([0, 0, 1, -1]);
    expect(styles.visibleAt(0)).toBe(false);
    styles.set(new Map([['district', null]]), 'fill', true);
    expect(write.mock.results.at(-1)?.value).toEqual([1, 0, 1, -1]);
    expect(styles.visibleAt(0)).toBe(false);
    styles.set(new Map([['district', { fill: '#ff00ff' }]]), 'fill');
    expect(write.mock.results.at(-1)?.value).toEqual([1, 0, 1, 1]);
  });
});

import { describe, it, expect } from 'vitest';
import { mapAnnotations } from '../../../site/demos/utils';

describe('mapAnnotations', () => {
  it('将逐字坐标合为一条省名标注，并为省名、省会和海域设置避让优先级', () => {
    const { lines, placeLabels } = mapAnnotations([
      {
        geometry: { type: 'LineString', coordinates: [[119, 28], [120, 29], [122, 30]] },
        properties: { QUHUADAIMA: '3300005', Name: '浙江省' },
      },
      {
        geometry: { type: 'LineString', coordinates: [[122, 29], [124, 31]] },
        properties: { QUHUADAIMA: 'hai3', Name: '东海' },
      },
    ], [
      {
        geometry: { type: 'Point', coordinates: [120.2, 30.3] },
        properties: { Name: '杭州' },
      },
    ]);

    expect(lines).toEqual([]);
    expect(placeLabels).toMatchObject([
      {
        geometry: { type: 'Point', coordinates: [120, 29] },
        properties: { label: '浙江', priority: 2 },
      },
      {
        geometry: { type: 'Point', coordinates: [123, 30] },
        properties: { label: '东海', priority: 0 },
      },
      {
        geometry: { type: 'Point', coordinates: [120.2, 30.3] },
        properties: { label: '杭州', priority: 1, anchor: [0.5, 1], offset: [0, -3] },
      },
    ]);
  });

  it('同名时保留中心点标注及其自定义锚点和偏移', () => {
    const { placeLabels } = mapAnnotations([
      {
        geometry: { type: 'LineString', coordinates: [[115, 39], [116, 40], [117, 41]] },
        properties: { QUHUADAIMA: '1100006', Name: '北京市' },
      },
    ], [
      {
        geometry: { type: 'Point', coordinates: [116.4, 39.9] },
        properties: { Name: '北京', Location: 9, Alignment: 1 },
      },
    ]);

    expect(placeLabels).toMatchObject([
      {
        geometry: { type: 'Point', coordinates: [116.4, 39.9] },
        properties: { label: '北京', priority: 1, anchor: [0, 0], offset: [3, 3] },
      },
    ]);
  });

  it('保留没有逐字坐标的行政边界', () => {
    const { lines, placeLabels } = mapAnnotations([
      {
        geometry: { type: 'LineString', coordinates: [[119, 28], [120, 29]] },
        properties: { QUHUADAIMA: '330000', Name: '浙江省' },
      },
    ], []);

    expect(lines).toEqual([
      {
        geometry: { type: 'LineString', coordinates: [[119, 28], [120, 29]] },
        properties: { color: '#737a80', width: 1 },
      },
    ]);
    expect(placeLabels).toEqual([]);
  });
});

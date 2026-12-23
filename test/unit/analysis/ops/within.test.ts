import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, multiLine, multiPolygon, point, rectangle } from '../fixtures';

describe('within', () => {
  it('rejects a parcel covering a district hole even when its boundary is inside', async () => {
    const district = rectangle(0, 0, 10, 10);
    district.geometry.coordinates.push(rectangle(4, 4, 6, 6).geometry.coordinates[0].reverse());
    const parcel = rectangle(1, 1, 9, 9);
    const parcelWithHole = rectangle(1, 1, 9, 9);
    parcelWithHole.geometry.coordinates.push(rectangle(3, 3, 7, 7).geometry.coordinates[0].reverse());

    const { data } = await analyze({
      type: 'within',
      source: input(parcel, parcelWithHole, multiPolygon(parcel, rectangle(11, 11, 12, 12))),
      target: input(multiPolygon(district, rectangle(10, 10, 13, 13))),
    });

    expect(data.features.map(({ properties }) => properties.within)).toEqual([false, true, false]);
  });

  it('excludes boundary points from a polygon', async () => {
    const { data } = await analyze({
      type: 'within',
      source: input(point(0.5, 0.5), point(0, 0.5), point(3, 3)),
      target: input(rectangle(0, 0, 1, 1)),
    });

    expect(data.features.map(({ properties }) => properties.within)).toEqual([true, false, false]);
  });

  it('requires points to be on the interior of a line and rejects polygon-in-line matches', async () => {
    const parcel = rectangle(0, 0, 1, 1);
    const { data } = await analyze({
      type: 'within',
      source: input(point(0.5, 0), point(0, 0), parcel, multiPolygon(parcel)),
      target: input(line([0, 0], [1, 0])),
    });

    expect(data.features.map(({ properties }) => properties.within)).toEqual([true, false, false, false]);
  });

  it('requires every part of a multiline to fit within the target', async () => {
    const west = line([0.25, 0], [0.75, 0]);
    const east = line([2.25, 0], [2.75, 0]);
    const beyond = line([4.25, 0], [4.75, 0]);
    const { data } = await analyze({
      type: 'within',
      source: input(multiLine(west, east), multiLine(west, beyond)),
      target: input(multiLine(line([0, 0], [1, 0]), line([2, 0], [3, 0]))),
    });

    expect(data.features.map(({ properties }) => properties.within)).toEqual([true, false]);
  });
});

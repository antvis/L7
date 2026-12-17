import { describe, expect, it } from 'vitest';
import { analyze } from '../../../../src/analysis';
import { input, line, multiLine, point } from '../fixtures';

describe('length', () => {
  it('adds line lengths in meters across multipart geometry and ignores altitude', async () => {
    const source = input(
      multiLine(line([0, 0, 20], [1, 0, 30]), line([2, 0], [3, 0])),
      line([4, 0], [5, 0], [6, 0]),
    );
    const { data, summary } = await analyze({ type: 'length', source });

    expect(summary.length).toBeCloseTo(444780.32, 2);
    expect(data.features[0].properties.length).toBeCloseTo(222390.16, 2);
    expect(data.features[1].properties.length).toBeCloseTo(222390.16, 2);
  });

  it('rejects point geometry', async () => {
    await expect(analyze({ type: 'length', source: input(point(0, 0)) }))
      .rejects.toThrow('Length requires a line or polygon');
  });
});

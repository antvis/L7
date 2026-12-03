import { describe, it, expect } from 'vitest';
import { packShelf } from '../../../src/layer/text/atlas';

describe('packShelf', () => {
  it('同一行内依次排布，超宽换行', () => {
    const { positions, atlasHeight } = packShelf(
      [
        { width: 30, height: 30 },
        { width: 30, height: 30 },
        { width: 30, height: 20 },
      ],
      70,
    );
    // 两个 30 宽字形同行（60 ≤ 70），第三个 60+30 > 70 换行
    expect(positions[0]).toEqual([0, 0]);
    expect(positions[1]).toEqual([30, 0]);
    expect(positions[2]).toEqual([0, 30]);
    expect(atlasHeight).toBe(50);
  });

  it('超出图集宽度的单项独占一行', () => {
    const { positions, atlasHeight } = packShelf([{ width: 200, height: 40 }], 100);
    expect(positions[0]).toEqual([0, 0]);
    expect(atlasHeight).toBe(40);
  });
});

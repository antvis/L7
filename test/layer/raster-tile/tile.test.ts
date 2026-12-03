import { describe, it, expect } from 'vitest';
import { tileCorners, visibleTiles } from '../../../src/layer/raster-tile/tile';
import type { WebMercatorViewport } from '../../../src/engine';

// zoom 0 视口假体：unproject 四角固定，覆盖全球
const worldViewport = {
  zoom: 0,
  width: 1000,
  height: 1000,
  unproject: () => [0, 0],
} as unknown as WebMercatorViewport;

describe('tileCorners', () => {
  it('0/0/0 覆盖全球', () => {
    const [tl, tr, br] = tileCorners(0, 0, 0);
    expect(tl[0]).toBeCloseTo(-180, 6);
    expect(tr[0]).toBeCloseTo(180, 6);
    expect(tl[1]).toBeCloseTo(85.0511, 4);
    expect(br[1]).toBeCloseTo(-85.0511, 4);
  });

  it('1/1/0 为东半球的北半', () => {
    const [tl, , br, bl] = tileCorners(1, 1, 0);
    expect(tl[0]).toBe(0);
    expect(tl[1]).toBeCloseTo(85.0511, 3); // 北顶点纬度即墨卡托上限
    expect(bl[0]).toBe(0);
    expect(br[0]).toBe(180);
  });
});

describe('visibleTiles', () => {
  it('zoom 0 全球视口恰好 1 张瓦片', () => {
    const tiles = visibleTiles(worldViewport);
    expect(tiles).toEqual([{ z: 0, x: 0, y: 0 }]);
  });

  it('层级受 maxZoom 约束', () => {
    const vp = { ...worldViewport, zoom: 25 } as unknown as WebMercatorViewport;
    expect(visibleTiles(vp, 20)[0].z).toBe(20);
  });
});

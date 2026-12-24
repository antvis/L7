import { describe, it, expect } from 'vitest';
import { buildTileQuad, sourceTile, tileCorners, visibleRasterTiles, visibleTiles } from '../../../../src/layer/utils/tile';
import { GlobeViewport, type WebMercatorViewport } from '../../../../src/engine';
import { WebMercatorViewport as Viewport } from '../../../../src/engine/web-mercator';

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

  it('跨日期变更线时包含两侧的瓦片列', () => {
    const viewport = new Viewport(
      { longitude: 179, latitude: 0, zoom: 2, bearing: 0, pitch: 0 },
      1024,
      512,
    );
    const columns = new Set(visibleTiles(viewport).map((tile) => tile.x));
    expect(columns.has(0)).toBe(true);
    expect(columns.has(3)).toBe(true);
  });

  it('低缩放下栅格瓦片保留连续的世界列，XYZ 请求复用标准列号', () => {
    const viewport = new Viewport(
      { longitude: 104, latitude: 35, zoom: 2, bearing: 0, pitch: 0 },
      1760,
      950,
    );
    const tiles = visibleRasterTiles(viewport, 20);
    expect(tiles).toContainEqual({ z: 2, x: 4, y: 1 });
    expect(tileCorners(2, 4, 1)[0][0]).toBe(180);
    expect(sourceTile({ z: 2, x: 4, y: 1 })).toEqual({ z: 2, x: 0, y: 1 });
    expect(sourceTile({ z: 2, x: -1, y: 1 })).toEqual({ z: 2, x: 3, y: 1 });
  });

  it('降低瓦片层级并裁去单世界视图之外的列以满足预算', () => {
    const viewport = new Viewport(
      { longitude: 179, latitude: 0, zoom: 4, bearing: 0, pitch: 0 }, 1000, 700, 1, false,
    );
    const tiles = visibleTiles(viewport, 22, true, 12, 1);
    expect(tiles.length).toBeGreaterThan(0);
    expect(tiles.length).toBeLessThanOrEqual(12);
    expect(tiles[0].z).toBeLessThan(5);
    expect(tiles.every(({ x, z }) => x >= 0 && x < 2 ** z)).toBe(true);
  });

  it('在零级缩放限制世界副本数量并保留中心列', () => {
    const viewport = new Viewport(
      { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 2500, 600,
    );
    expect(visibleTiles(viewport, 22, true, 3)).toEqual([
      { z: 0, x: -1, y: 0 }, { z: 0, x: 0, y: 0 }, { z: 0, x: 1, y: 0 },
    ]);
  });

  it('球面高缩放时保留跨日期变更线的可见瓦片，并跳过背面', () => {
    const viewport = new GlobeViewport(
      { longitude: 179, latitude: 0, zoom: 8, bearing: 25, pitch: 0 }, 1024, 768, 1,
    );
    const tiles = visibleTiles(viewport, 22, true);
    expect(tiles).toContainEqual({ z: 8, x: 255, y: 127 });
    expect(tiles).toContainEqual({ z: 8, x: 0, y: 127 });
    expect(tiles.length).toBeLessThan(40);
    expect(tiles.every(({ x }) => x >= 0 && x < 256)).toBe(true);
  });

  it('bounds the terrain tile count at high pitch and zoom', () => {
    const viewport = new Viewport({ longitude: 7, latitude: 46, zoom: 18, pitch: 75, bearing: 40 }, 1600, 1000);
    const tiles = visibleTiles(viewport, 18, true, 48);
    expect(tiles.length).toBeGreaterThan(0);
    expect(tiles.length).toBeLessThanOrEqual(48);
  });

  it('球面瓦片的半高 UV 沿墨卡托行分布', () => {
    const tile = { z: 2, x: 1, y: 0 };
    const plane = buildTileQuad(tile, false);
    const globe = buildTileQuad(tile, true);
    expect(plane.positions.length).toBe(12);
    const middle = globe.uvs.findIndex((uv, index) => index % 2 === 1 && uv === 0.5);
    expect(globe.positions[middle]).toBeCloseTo(79.17133464, 4);
  });
});

describe('visibleRasterTiles', () => {
  it('includes the visible ground above the center when the upper corners cross the horizon', () => {
    const viewport = new Viewport(
      { longitude: 116.3971, latitude: 39.918, zoom: 15, bearing: 22, pitch: 85 },
      1280, 720,
    );
    const tiles = visibleRasterTiles(viewport, 18);
    const [longitude, latitude] = viewport.unproject([640, 310]);
    expect(tiles.length).toBeLessThanOrEqual(256);
    expect(tiles[0].z).toBeLessThan(viewport.zoom);
    expect(tiles.some(({ z, x, y }) => {
      const [[west, north], , [east, south]] = tileCorners(z, x, y);
      return longitude >= west && longitude <= east && latitude >= south && latitude <= north;
    })).toBe(true);
  });

  it('球面按设备像素选择影像层级，并保留矢量瓦片的相机层级', () => {
    const camera = { longitude: -100, latitude: 40, zoom: 0.1, bearing: 0, pitch: 0 };
    const viewport = new GlobeViewport(camera, 800, 480, 1);
    const highDpi = new GlobeViewport(camera, 1600, 960, 2);
    const levels = (tiles: ReturnType<typeof visibleTiles>) => [...new Set(tiles.map(({ z }) => z))];

    expect(levels(visibleRasterTiles(viewport, 20))).toEqual([3]);
    expect(levels(visibleRasterTiles(highDpi, 20))).toEqual([4]);
    expect(levels(visibleRasterTiles(highDpi, 1))).toEqual([1]);
    expect(levels(visibleTiles(viewport, 20))).toEqual([0]);
  });
});

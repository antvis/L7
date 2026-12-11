import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { TerrainLayer } from '../../../../src/layer/terrain';
import { buildTerrainMesh } from '../../../../src/layer/utils/terrain';
import { buildTerrainTileMesh, sampleTerrarium, selectTerrainTiles, terrainHeight } from '../../../../src/layer/utils/terrain-tile';
import { tileId, visibleTiles } from '../../../../src/layer/utils/tile';
import { WebMercatorViewport } from '../../../../src/engine';

const data = {
  bounds: [100, 20, 102, 22] as [number, number, number, number],
  width: 2,
  height: 2,
  elevations: [0, 10, 20, 30],
};

describe('TerrainLayer', () => {
  it('2x2 DEM 生成两个三角形', () => {
    const { positions, uvs } = buildTerrainMesh(data);
    expect(positions).toHaveLength(18);
    expect(uvs).toHaveLength(12);
    expect(Array.from(uvs.slice(0, 6))).toEqual([0, 0, 1, 0, 1, 1]);
  });

  it('构建和绘制预解码 DEM 与贴地影像，销毁后停止绘制', async () => {
    const device = new NullDevice({});
    const view = new WebMercatorViewport({ longitude: 101, latitude: 21, zoom: 6, bearing: 0, pitch: 30 }, 400, 300);
    const layer = new TerrainLayer({
      data,
      elevationScale: 2,
      image: { width: 1, height: 1, pixels: [255, 0, 0, 255] },
    });
    const pass = device.beginRenderPass({});
    const texture = vi.spyOn(device, 'createTexture');
    const draw = vi.spyOn(Model.prototype, 'draw');
    try {
      expect(layer.id).toBe('terrain-layer');
      expect(layer.pickable).toBe(false);
      expect(layer.pick()).toBeNull();
      layer.draw(pass, view);
      expect(draw).not.toHaveBeenCalled();
      await layer.build({ device, viewport: view, invalidate: vi.fn() });
      expect(texture).toHaveBeenCalledWith(expect.objectContaining({ data: new Uint8Array([255, 0, 0, 255]) }));
      layer.draw(pass, view);
      expect(draw).toHaveBeenCalledOnce();
      expect(draw.mock.contexts[0].props).toMatchObject({
        uniforms: { u_elevation_scale: 2, u_has_image: 1 },
      });
      layer.destroy();
      layer.draw(pass, view);
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      draw.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});

describe('terrain tiles', () => {
  it('decodes Terrarium meters and aligns the mesh midpoint with the imagery row', () => {
    const elevations = sampleTerrarium({
      width: 2,
      height: 2,
      colorSpace: 'srgb',
      data: new Uint8ClampedArray([
        127, 255, 128, 255, 128, 1, 0, 255,
        128, 2, 0, 255, 128, 3, 0, 255,
      ]),
    });
    expect(elevations[0]).toBe(-0.5);
    expect(elevations.at(-1)).toBe(3);
    const mesh = buildTerrainTileMesh({ z: 2, x: 1, y: 0 }, elevations);
    const center = 17 * 35 + 17;
    expect(Array.from(mesh.uvs.slice(center * 2, center * 2 + 2))).toEqual([0.5, 0.5]);
    expect(Array.from(mesh.positions.slice(center * 3, center * 3 + 2))).toEqual([64, -64]);
    expect(mesh.positions[center * 3 + 2]).toBe(1.375);
    expect(terrainHeight(elevations, 0.5, 0.5)).toBe(1.375);
    expect(mesh.positions[2]).toBeLessThan(elevations[0]);
  });

  it('keeps a parent until all its visible children are loaded, including across wrapped worlds', () => {
    const targets = [{ z: 2, x: -2, y: 0 }, { z: 2, x: -1, y: 0 }, { z: 2, x: 0, y: 0 }];
    const loaded = new Set(['1/-1/0', '2/-2/0', '2/0/0']);
    const selected = () => selectTerrainTiles(targets, (id) => loaded.has(id)).map(tileId);
    expect(selected()).toEqual(['1/-1/0', '2/0/0']);
    loaded.add('2/-1/0');
    expect(selected()).toEqual(['2/-2/0', '2/-1/0', '2/0/0']);
  });

  it('bounds the terrain tile count at high pitch and zoom', () => {
    const viewport = new WebMercatorViewport({ longitude: 7, latitude: 46, zoom: 18, pitch: 75, bearing: 40 }, 1600, 1000);
    const tiles = visibleTiles(viewport, 18, true, 48);
    expect(tiles.length).toBeGreaterThan(0);
    expect(tiles.length).toBeLessThanOrEqual(48);
  });
});

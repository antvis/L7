import { describe, expect, it, vi } from 'vitest';
import { DrawRenderer } from '../../../../src/component/draw/renderer';

function createRenderer() {
  const map = {
    addLayer: vi.fn(),
    getLayer: vi.fn(),
    updateLayer: vi.fn(),
    removeLayer: vi.fn(),
    unproject: vi.fn(),
  };
  const renderer = new DrawRenderer(
    map,
    () => ({ id: 'editor', type: 'draw' }),
    () => ({ features: [], selected: new Set(), mode: 'select' }),
    vi.fn(),
  );
  return { renderer, map };
}

describe('DrawRenderer', () => {
  it('adds and removes the five internal layers in order', async () => {
    const { renderer, map } = createRenderer();
    await renderer.initialize();
    const layers = [
      ['editor-polygon', 10_000],
      ['editor-line', 10_001],
      ['editor-point', 10_002],
      ['editor-handles', 10_003],
      ['editor-measurements', 10_004],
    ];
    expect(map.addLayer.mock.calls).toEqual(layers.map(([id, zIndex]) => [expect.objectContaining({ id, zIndex })]));

    renderer.destroy();
    expect(map.removeLayer.mock.calls).toEqual(layers.map(([id]) => [id]));
  });

  it('removes only layers it added before an initialization failure', async () => {
    const { renderer, map } = createRenderer();
    map.addLayer.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Duplicate layer'));
    await expect(renderer.initialize()).rejects.toThrow('Duplicate layer');
    renderer.destroy();
    expect(map.removeLayer.mock.calls).toEqual([['editor-polygon']]);
  });
});

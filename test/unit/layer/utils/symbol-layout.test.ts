import { describe, expect, it } from 'vitest';
import { GlobeViewport } from '../../../../src/engine/globe-viewport';
import { CartesianViewport } from '../../../../src/engine/cartesian-viewport';
import type { Viewport } from '../../../../src/engine/camera';
import { pickSymbol, placeSymbols, wrapText, type SymbolBounds } from '../../../../src/layer/utils/symbol-layout';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('pickSymbol', () => {
  it('uses the rotated and offset bounds in CSS pixels at DPR 2', () => {
    const viewport = new CartesianViewport(camera, 800, 600, 2);
    const positions = new Float32Array([0, 0]);
    const bounds: SymbolBounds[] = [[-8, -2, 8, 2]];
    const transforms = new Float32Array([10, -5, 0, 1]);
    const [x, y] = viewport.project([0, 0]);

    expect(pickSymbol(positions, bounds, [x + 20, y + 2], viewport, transforms)).toBe(0);
    expect(pickSymbol(positions, bounds, [x + 32, y - 10], viewport, transforms)).toBeNull();
  });

  it('skips the back of the globe and picks the nearest visible symbol', () => {
    const viewport = new GlobeViewport(camera, 800, 600, 1);
    const positions = new Float32Array([180, 0, 4, 0, 1, 0]);
    const bounds: SymbolBounds = [-24, -24, 24, 24];
    const center = viewport.project([0, 0]);

    expect(pickSymbol(positions, [bounds], center, viewport)).toBeNull();
    expect(pickSymbol(positions, [bounds, bounds, bounds], center, viewport)).toBe(2);
  });
});

describe('placeSymbols', () => {
  it('避让按优先顺序放置，重叠失败的符号无法拾取', () => {
    const positions = new Float32Array([32, 32, 48, 32, 90, 32]);
    const bounds: SymbolBounds[] = [[-5, -6, 4, 6], [-14, -6, 5, 6], [-5, -6, 5, 6]];
    const viewport: Viewport = {
      width: 1000,
      height: 1000,
      dpr: 2,
      project: (lngLat) => [lngLat[0], lngLat[1]],
      unproject: (pixel) => [pixel[0], pixel[1]],
    };
    const placed = placeSymbols(positions, bounds, [1, 0, 2], viewport);
    expect(placed[0]).toBeUndefined();
    expect(placed[1]).toBe(bounds[1]);
    expect(placed[2]).toBe(bounds[2]);
    expect(pickSymbol(positions, placed, [24, 32], viewport)).toBe(1);
    const reversed = placeSymbols(positions, bounds, [0, 1, 2], viewport);
    expect(reversed[1]).toBeUndefined();
    expect(pickSymbol(positions, reversed, [48, 32], viewport)).toBeNull();
  });
});

describe('wrapText', () => {
  it('保留手动换行，先按词折行，再按字形拆分超长词', () => {
    expect(wrapText('   a bb c\r\n\nabcdef     z', 4, () => 1)).toEqual(['a bb', 'c', '', 'abcd', 'ef', 'z']);
    expect(wrapText('a bb c\r\nabcdef', Infinity, () => 1)).toEqual(['a bb c', 'abcdef']);
  });
});

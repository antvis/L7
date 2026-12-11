import { describe, expect, it } from 'vitest';
import { GlobeViewport } from '../../../../src/engine/globe-viewport';
import { SimpleViewport } from '../../../../src/engine/simple-viewport';
import { pickSymbol, type SymbolBounds } from '../../../../src/layer/utils/symbol-layout';

const camera = { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 };

describe('pickSymbol', () => {
  it('uses the rotated and offset bounds in CSS pixels at DPR 2', () => {
    const viewport = new SimpleViewport(camera, 800, 600, 2);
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

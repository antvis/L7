import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import { setupBrowserTests } from './utils';

describe('time-based and 3D picking', () => {
  const runtime = setupBrowserTests();

  test('only picks the visible trajectory tail', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'none', center: [0, 0], zoom: 0, backgroundColor: '#ffffff' });
    const result = await map.evaluate(async (map) => {
      await map.addLayer({
        type: 'trips', id: 'trip', currentTime: 30, trailDuration: 5,
        stroke: '#ff0000', strokeWidth: 6, pickable: true,
        data: { type: 'FeatureCollection', features: [{
          geometry: { type: 'LineString', coordinates: [[-90, 0], [0, 0], [90, 0]] },
          properties: { timestamps: [0, 50, 100] },
        }] },
      });
      const image = await map.exportImage();
      return {
        points: [-41, 45].map((longitude) => {
          const pixel = map.project([longitude, 0])!;
          return { pixel, picked: map.pick(pixel)?.layer.id ?? null };
        }),
        bytes: [...new Uint8Array(await image.arrayBuffer())],
      };
    });
    const png = PNG.sync.read(Buffer.from(result.bytes));
    const samples = result.points.map(({ pixel: [x, y], picked }) => {
      const offset = (Math.round(y) * png.width + Math.round(x)) * 4;
      return { green: png.data[offset + 1], picked };
    });
    expect(samples[0].green).toBeLessThan(255);
    expect(samples[0].picked).toBe('trip');
    expect(samples[1]).toEqual({ green: 255, picked: null });
  }, 30_000);

  test('picks projected model bounds and the original index of a drawn cloud point', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'cartesian', metersPerUnit: 2 });
    const modulePath = fileURLToPath(new URL('../../src/loader/model.ts', import.meta.url));
    await runtime.page.addScriptTag({ type: 'module', url: `/@fs${encodeURI(modulePath)}` });
    const result = await map.evaluate(async (map) => {
      await map.addLayer({
        type: 'model', id: 'model', coordinates: [0, 0], pickable: true,
        rotation: [-90, 0, 0],
        data: { primitives: [{ positions: [-20, -20, 0, 20, -20, 0, 0, 20, 0] }] },
      });
      await map.exportImage();
      const center = map.project([0, 0])!;
      const model = map.pick(center)?.layer.id ?? null;
      const outside = map.pick(map.project([50, 0])!);
      map.removeLayer('model');
      await map.addLayer({
        type: 'point-cloud', id: 'points', coordinates: [0, 0],
        data: { positions: [30, 0, 0, 0, 0, 0] }, pointDiameter: 12, lod: true, pickable: true,
      });
      await map.exportImage();
      return {
        model, outside,
        point: map.pick(center)?.featureIndex,
        east: map.pick(map.project([15, 0])!)?.featureIndex,
      };
    });
    expect(result).toEqual({ model: 'model', outside: null, point: 1, east: 0 });
  }, 30_000);
});

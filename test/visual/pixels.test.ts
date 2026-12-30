import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { describe, expect, test } from 'vitest';
import type { Geometry, LayerSpec } from '../../src';
import { CartesianViewport, GlobeViewport, WebMercatorViewport } from '../../src/engine';
import type { VisualCaseName } from './fixture/cases';
import { isMagenta, setupBrowserTests } from './utils';

describe.sequential('rendered pixels', () => {
  const runtime = setupBrowserTests();

  test('refreshes cluster labels and strokes when points expand', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        const cluster = await map.addLayer({
          id: 'clusters', type: 'cluster', maxClusterZoom: 1, pickable: true, radius: 10, fill: '#0000ff',
          stroke: ({ properties }) => properties.isCluster ? '#ff0000' : '#00ff00',
          strokeWidth: { field: 'pointCount', scale: { type: 'threshold', domain: [2], range: [4, 10] }, fallback: 2 },
          data: {
            type: 'FeatureCollection',
            features: [-0.1, 0.1].map((longitude) => ({
              geometry: { type: 'Point' as const, coordinates: [longitude, 0] as [number, number] },
            })),
          },
        });
        await map.addLayer({
          id: 'counts', type: 'text', data: cluster.getClusters(0), pickable: false,
          text: ({ properties }) => String(properties.pointCount), fontWeight: 'bold', fontSize: 11, fill: '#ff00ff',
        });
        let labelZoom = 0;
        map.subscribeView(({ camera }) => {
          const zoom = Math.floor(camera.zoom);
          if (zoom === labelZoom) return;
          labelZoom = zoom;
          void map.setData('counts', cluster.getClusters(zoom));
        });
      });
      const capture = async () => PNG.sync.read(await page.locator('canvas').screenshot());
      const colorAt = (image: PNG, x: number, y: number) => {
        const offset = (y * image.width + x) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      const hasCountLabel = (image: PNG) => {
        for (let y = 145; y <= 155; y++) {
          for (let x = 195; x <= 205; x++) {
            const [r, g, b] = colorAt(image, x, y);
            if (r > 100 && g < 40 && b > 100) return true;
          }
        }
        return false;
      };
      const clustered = await capture();
      expect(hasCountLabel(clustered)).toBe(true);
      expect(colorAt(clustered, 213, 150)).toEqual([255, 0, 0]);
      expect(await map.evaluate((map) => map.pick([213, 150])?.properties?.pointCount)).toBe(2);

      await map.evaluate(async (map) => {
        map.setZoom(2);
        await map.exportImage();
      });
      const expanded = await capture();
      expect(hasCountLabel(expanded)).toBe(false);
      expect(colorAt(expanded, 210, 150)).toEqual([0, 255, 0]);
      expect(await map.evaluate((map) => map.pick([210, 150])?.properties?.isCluster)).toBe(false);
    } finally {
      await page.close();
    }
  }, 30_000);

  test.each([1, 2])('draws depth-tested column edges in CSS pixels at DPR %i', async (dpr) => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await runtime.openMap(page, { type: 'cartesian', center: [0, 0], zoom: 0, pitch: 45 });
      await map.evaluate(async (map) => {
        for (const shape of ['square', 'cylinder'] as const) {
          await map.addLayer({
            id: shape, type: 'column', shape, radius: 30, elevation: 48, elevationScale: 1.5,
            fill: '#0000ff', stroke: { field: 'edge' }, strokeWidth: { field: 'width' },
            data: {
              type: 'FeatureCollection',
              features: [{
                geometry: { type: 'Point', coordinates: [shape === 'square' ? -70 : 70, 0] },
                properties: { edge: '#ff0000', width: 6 },
              }],
            },
          });
        }
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      const viewport = new CartesianViewport(
        { longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 45 }, image.width, image.height, dpr,
      );
      const colorAt = ([x, y]: number[], dx = 0) => {
        const offset = (Math.floor(y) * image.width + Math.floor(x + dx * dpr)) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      const vertical = viewport.project([-40, -30], 36);
      expect(colorAt(vertical)).toEqual([255, 0, 0]);
      const [nearRed, nearGreen] = colorAt(vertical, 2);
      const [farRed, farGreen] = colorAt(vertical, 4);
      expect(nearRed - nearGreen).toBeGreaterThan(220);
      expect(farRed - farGreen).toBeLessThan(30);
      expect(colorAt(viewport.project([-70, 0], 72))).toEqual([0, 0, 255]);
      expect(colorAt(viewport.project([70, 30], 72))).toEqual([255, 0, 0]);
      expect(colorAt(viewport.project([70, 0], 72))).toEqual([0, 0, 255]);
      // The far base rim falls behind the column's front wall at this pitch.
      expect(colorAt(viewport.project([-70, 30], 0))[0]).toBe(0);
    } finally {
      await page.close();
    }
  }, 30_000);

  test('draws a global COG on both sides of the antimeridian', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [180, 0], zoom: 2 });
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'world-image',
          type: 'cog',
          data: {
            bounds: [-180, -90, 180, 90], width: 2, height: 1,
            pixels: new Uint8Array([255, 0, 0, 255, 0, 255, 0, 255]),
          },
        });
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      const pixel = (x: number) => {
        const start = (Math.floor(image.height / 2) * image.width + x) * 4;
        return [...image.data.subarray(start, start + 4)];
      };
      expect(pixel(image.width / 2 - 50)).toEqual([0, 255, 0, 255]);
      expect(pixel(image.width / 2 + 50)).toEqual([255, 0, 0, 255]);
    } finally {
      await page.close();
    }
  }, 30_000);

  test('aligns the north and south rows of a geographic COG in Mercator', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [110, 40], zoom: 2 });
      const samples = await map.evaluate(async (map) => {
        const pixels = new Uint8Array(4 * 64);
        for (let row = 0; row < 64; row++) pixels.set(row < 32 ? [255, 0, 0, 255] : [0, 255, 0, 255], row * 4);
        await map.addLayer({
          id: 'latitude-grid', type: 'cog', data: { bounds: [100, 10, 120, 70], width: 1, height: 64, pixels },
        });
        return [44, 36].map((latitude) => map.project([110, latitude])!);
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      const pixels = samples.map(([x, y]) => {
        const start = (Math.floor(y) * image.width + Math.floor(x)) * 4;
        return [...image.data.subarray(start, start + 4)];
      });
      expect(pixels).toEqual([[255, 0, 0, 255], [0, 255, 0, 255]]);
    } finally {
      await page.close();
    }
  });

  test('gradients radial strokes by 3D distance and clips beams on the far side', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'globe', center: [0, 0], zoom: 0 });
      const canvas = page.locator('canvas');
      const baseline = PNG.sync.read(await canvas.screenshot());
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'beams', type: 'line', stroke: '#f00', strokeEnd: { field: 'end' },
          strokeWidth: 6, strokeLinecap: 'round', glow: { radius: 4 },
          data: { type: 'FeatureCollection', features: [50, -130].map((longitude, index) => ({
            id: index, properties: { end: '#0ff' },
            geometry: { type: 'LineString' as const, coordinates: [
              [longitude, 0, 0], [longitude, 0, 200_000], [longitude, 0, 2_000_000],
            ] as [number, number, number][] },
          })) },
        });
      });
      const viewport = new GlobeViewport({ longitude: 0, latitude: 0, zoom: 0, bearing: 0, pitch: 0 }, 400, 300);
      const samples = [300_000, 1_700_000].map((height) => viewport.project([50, 0], height));
      const pixel = (image: PNG, [x, y]: number[]) => {
        const offset = (Math.floor(y) * image.width + Math.floor(x)) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      const rendered = PNG.sync.read(await canvas.screenshot());
      const [base, tip] = samples.map((point) => pixel(rendered, point));
      expect(base[0]).toBeGreaterThan(base[1]);
      expect(tip[1]).toBeGreaterThan(tip[0]);
      const far = [rendered.width - samples[1][0], samples[1][1]];
      expect(pixel(rendered, far)).toEqual(pixel(baseline, far));
      await map.evaluate((map) => map.setFeatureStates('beams', new globalThis.Map([[0, { stroke: '#0f0' }]])));
      const highlighted = PNG.sync.read(await canvas.screenshot());
      for (const point of samples) expect(pixel(highlighted, point)).toEqual([0, 255, 0]);
    } finally {
      await page.close();
    }
  });

  test('fills a polar polygon once where the Mercator latitude limit flattens its edge', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [0, -82], zoom: 0, backgroundColor: '#000000' });
      const pixels = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'polar', type: 'polygon', fill: '#ff00ff', opacity: 0.5,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Polygon', coordinates: [[
            [-180, -90], [-180, -80], [-160, -75], [-30, -66], [30, -85], [180, -75], [180, -90], [-180, -90],
          ]] } }] },
        });
        await map.exportImage();
        return ([[-40, -80], [-40, -83], [30, -75]] as [number, number][]).map((point) => map.project(point)!);
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      const [interior, polar, exterior] = pixels.map(([x, y]) => image.data[(Math.round(y) * image.width + Math.round(x)) * 4]);
      expect(interior).toBeCloseTo(128, -1);
      expect(polar).toBe(interior);
      expect(exterior).toBe(0);
    } finally {
      await page.close();
    }
  });

  test('draws label backgrounds and includes their padding in collision and picking', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'cartesian', center: [0, 0], zoom: 0 });
      const hits = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'badges', type: 'text', text: { field: 'label' }, fontSize: 18,
          fill: '#fff', collision: true, pickable: true, collisionPriority: { field: 'priority' },
          background: { color: '#2038ab', padding: [16, 9], borderRadius: 5, borderWidth: 2, borderColor: '#0ff' },
          data: { type: 'FeatureCollection', features: [0, 25].map((x, index) => ({
            geometry: { type: 'Point' as const, coordinates: [x, 0] as [number, number] },
            properties: { label: 'I', priority: 1 - index },
          })) },
        });
        return [map.pick([213, 150])?.featureIndex, map.pick([225, 150])];
      });
      expect(hits).toEqual([0, null]);
      const rendered = PNG.sync.read(await page.locator('canvas').screenshot());
      const offset = (150 * rendered.width + 213) * 4;
      expect([...rendered.data.subarray(offset, offset + 3)]).toEqual([32, 56, 171]);
    } finally {
      await page.close();
    }
  });

  test('renders a globe atmosphere outside the limb and removes it in Mercator', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, {
        type: 'globe', center: [0, 0], zoom: 0,
        atmosphere: { color: '#76b8ff', thickness: 0.1, opacity: 0.8 },
      });
      const readMap = async () => {
        const bytes = await map.evaluate(async (map) => [...new Uint8Array(await (await map.exportImage()).arrayBuffer())]);
        const image = PNG.sync.read(Buffer.from(bytes));
        return (x: number): number[] => {
          const offset = (Math.floor(image.height / 2) * image.width + Math.floor(image.width / 2) + x) * 4;
          return [...image.data.subarray(offset, offset + 4)];
        };
      };
      const globe = await readMap();
      expect(globe(0)[3]).toBe(255);
      expect(globe(137)[2]).toBeGreaterThan(globe(137)[0]);
      expect(globe(137)[3]).toBeGreaterThan(globe(144)[3]);
      expect(globe(144)[3]).toBeGreaterThan(0);
      expect(globe(150)[3]).toBe(0);

      await map.evaluate((map) => map.setCamera({ globeOffset: [20, 0] }));
      const shifted = await readMap();
      expect(shifted(157)).toEqual(globe(137));

      await map.evaluate((map) => map.setCamera({ globeOffset: [20.5, 0] }));
      const blended = await readMap();
      expect(blended(155)[3]).toBeLessThan(blended(154)[3]);
      expect(blended(155)[3]).toBeGreaterThan(blended(156)[3]);

      await map.evaluate((map) => map.flyTo({ projection: 'mercator', duration: 100 }));
      const flat = await readMap();
      expect(flat(157)[3]).toBe(0);
    } finally {
      await page.close();
    }
  });

  test.each(['point', 'line', 'arc'] as const)('fades %s glow outside the pickable shape in 2D and Globe', async (type) => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [0, 0], zoom: 2 });
      await map.evaluate(async (map, type) => {
        const geometry: Geometry = type === 'point'
          ? { type: 'Point', coordinates: [0, 0] }
          : { type: 'LineString', coordinates: [[-14, 0], [14, 0]] };
        const options = {
          id: 'glowing', pickable: true,
          data: { type: 'FeatureCollection' as const, features: [{ geometry, properties: { glowRadius: 14 } }] },
        };
        await map.addLayer(type === 'point'
          ? { ...options, type, radius: 6, fill: '#fff', stroke: '#0f0', strokeWidth: 2 }
          : { ...options, type, strokeWidth: 8, stroke: '#fff', strokeLinecap: 'round' });
      }, type);

      for (const projection of ['mercator', 'globe'] as const) {
        const center = await map.evaluate(async (map, projection) => {
          map.setProjection(projection);
          await map.updateLayer('glowing', { glow: undefined });
          return map.project([0, 0])!;
        }, projection);
        const canvas = page.locator('canvas');
        const baseline = PNG.sync.read(await canvas.screenshot());
        const hits = await map.evaluate(async (map, center) => {
          await map.updateLayer('glowing', { glow: { radius: { field: 'glowRadius' }, color: '#ff00ff', opacity: 1 } });
          return [map.pick(center)?.layer.id, map.pick([center[0], center[1] + 10])];
        }, center);
        const rendered = PNG.sync.read(await canvas.screenshot());
        const pixel = (image: PNG, dy: number) => {
          const offset = 4 * ((Math.floor(center[1]) + dy) * image.width + Math.floor(center[0]));
          return [...image.data.subarray(offset, offset + 3)];
        };
        const magentaChange = (dy: number) => {
          const [red, green] = pixel(rendered, dy);
          const [baselineRed, baselineGreen] = pixel(baseline, dy);
          return red - green - (baselineRed - baselineGreen);
        };
        expect(pixel(rendered, 0)).toEqual(pixel(baseline, 0));
        const strokePixel = type === 'point' ? 4 : 2;
        expect(pixel(rendered, strokePixel)).toEqual(pixel(baseline, strokePixel));
        expect(magentaChange(10)).toBeGreaterThan(magentaChange(15));
        expect(magentaChange(15)).toBeGreaterThan(0);
        expect(pixel(rendered, 22)).toEqual(pixel(baseline, 22));
        expect(hits).toEqual(['glowing', null]);
      }
    } finally {
      await page.close();
    }
  });

  test('draws and picks a dateline polygon with a hole on the correct globe hemisphere', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'globe', center: [180, 0], zoom: 1 });
      const sample = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'dateline', type: 'polygon', fill: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Polygon', coordinates: [
            [[175, -8], [-175, -8], [-175, 8], [175, 8], [175, -8]],
            [[-178, -2], [178, -2], [178, 2], [-178, 2], [-178, -2]],
          ] } }] },
        });
        const fill = map.project([176, 0])!;
        const hole = map.project([180, 0])!;
        return { fill, hole, fillHit: map.pick(fill)?.layer.id, holeHit: map.pick(hole) };
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      expect(isMagenta(image, sample.fill)).toBe(true);
      expect(isMagenta(image, sample.hole)).toBe(false);
      expect(sample.fillHit).toBe('dateline');
      expect(sample.holeHit).toBeNull();
      expect(await map.evaluate((map) => {
        map.setCenter([0, 0]);
        return map.pick([200, 150]);
      })).toBeNull();
      expect(isMagenta(PNG.sync.read(await page.locator('canvas').screenshot()), [200, 150])).toBe(false);
    } finally {
      await page.close();
    }
  });

  test.each(['polygon', 'column'] as const)('picks visible %s roofs and walls in Globe and Mercator', async (type) => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [12, 1], zoom: 4, pitch: 50 });
      await map.evaluate(async (map, type) => {
        const geometry: Geometry = type === 'column' ? { type: 'Point', coordinates: [12, 1] } : {
          type: 'Polygon', coordinates: [[[10, -1], [14, -1], [14, 3], [10, 3], [10, -1]]],
        };
        const options = { id: 'building', elevation: 400_000, fill: '#ff00ff' as const, pickable: true,
          data: { type: 'FeatureCollection' as const, features: [{ geometry }] } };
        await map.addLayer(type === 'column' ? { ...options, type, radius: 195_000 } : { ...options, type });
      }, type);
      for (const projection of ['mercator', 'globe'] as const) {
        await map.evaluate((map, projection) => {
          map.setProjection(projection);
          if (projection === 'globe') map.setCamera({ longitude: 0, latitude: 0, zoom: 1.7, pitch: 0 });
        }, projection);
        const png = PNG.sync.read(await page.locator('canvas').screenshot());
        const roof: [number, number][] = [];
        const wall: [number, number][] = [];
        for (let y = 4; y < png.height; y += 4) {
          for (let x = 4; x < png.width; x += 4) {
            const offset = (y * png.width + x) * 4;
            const [r, g, b] = png.data.subarray(offset, offset + 3);
            if (r !== b || g !== 0) continue;
            if (r === 255) roof.push([x + 0.5, y + 0.5]);
            if (r >= 115 && r < 220) wall.push([x + 0.5, y + 0.5]);
          }
        }
        expect(roof.length).toBeGreaterThan(3);
        expect(wall.length).toBeGreaterThan(3);
        expect(await map.evaluate((map, pixels) => pixels.filter((pixel) => map.pick(pixel)?.layer.id !== 'building'),
          [...roof, ...wall])).toEqual([]);
      }
    } finally {
      await page.close();
    }
  });

  test('draws and picks GeoJSON XYZ points and lines in Globe and Mercator', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 30 };
      const elevation = 900_000;
      const map = await runtime.openMap(page, { type: 'globe', center: [0, 0], zoom: camera.zoom, pitch: camera.pitch });
      await map.evaluate(async (map, z) => {
        await map.addLayer({
          id: 'xyz-point', type: 'point', radius: 5, fill: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [-9, 5, z] } }] },
        });
        await map.addLayer({
          id: 'xyz-line', type: 'line', stroke: '#ff00ff', strokeWidth: 4, pickable: true,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString',
            coordinates: [[8, 3, z], [9, 4, z], [10, 5, z]] } }] },
        });
      }, elevation);
      for (const projection of ['globe', 'mercator'] as const) {
        const viewport = projection === 'globe' ? new GlobeViewport(camera, 400, 300, 1)
          : new WebMercatorViewport(camera, 400, 300);
        const raised = [viewport.project([-9, 5], elevation), viewport.project([9, 4], elevation)];
        const ground = [viewport.project([-9, 5]), viewport.project([9, 4])];
        expect(await map.evaluate((map, { projection, raised, ground }) => {
          map.setProjection(projection);
          return [...raised, ...ground].map((pixel) => map.pick(pixel)?.layer.id ?? null);
        }, { projection, raised, ground })).toEqual(['xyz-point', 'xyz-line', null, null]);
        const image = PNG.sync.read(await page.locator('canvas').screenshot());
        expect(raised.every((pixel) => isMagenta(image, pixel))).toBe(true);
      }
    } finally {
      await page.close();
    }
  });

  test('uses depth to pick overlapping columns and extruded polygons', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'globe', center: [0, 0], zoom: 3 });
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'taller', type: 'polygon', fill: '#ff00ff', elevation: 50_000, pickable: true,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Polygon', coordinates: [
            [[-3, -3], [3, -3], [3, 3], [-3, 3], [-3, -3]],
          ] } }] },
        });
        await map.addLayer({
          id: 'shorter', type: 'column', fill: '#00ff00', elevation: 15_000, radius: 150_000, pickable: true,
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        });
      });
      for (const projection of ['globe', 'mercator'] as const) {
        expect(await map.evaluate((map, projection) => {
          map.setProjection(projection);
          return map.pick([200, 150])?.layer.id;
        }, projection)).toBe('taller');
        expect(isMagenta(PNG.sync.read(await page.locator('canvas').screenshot()), [200, 150])).toBe(true);
      }
    } finally {
      await page.close();
    }
  });

  test.each([
    { name: 'opaque', backgroundColor: '#20242b', screen: [32, 36, 43, 255], exported: [32, 36, 43, 255] },
    { name: 'translucent', backgroundColor: '#20406080', screen: [143, 159, 175, 255], exported: [32, 64, 96, 128] },
    { name: 'unset', backgroundColor: undefined, screen: [255, 255, 255, 255], exported: [0, 0, 0, 0] },
  ] as const)('renders and exports the $name none view background', async ({ backgroundColor, screen, exported }) => {
    const map = await runtime.openMap(runtime.page, { type: 'none', backgroundColor });
    try {
      const bytes = await map.evaluate(async (map) => {
        map.getContainer().style.backgroundColor = '#fff';
        await map.addLayer({
          id: 'point', type: 'point', radius: 10, fill: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        });
        const image = await map.exportImage();
        return Array.from(new Uint8Array(await image.arrayBuffer()));
      });
      const pixelAt = (image: PNG, x: number, y: number) => {
        const offset = (y * image.width + x) * 4;
        return [...image.data.subarray(offset, offset + 4)];
      };
      const screenshot = PNG.sync.read(await runtime.page.locator('#map').screenshot());
      const png = PNG.sync.read(Buffer.from(bytes));
      expect(pixelAt(screenshot, 4, 4)).toEqual(screen);
      expect(pixelAt(png, 4, 4)).toEqual(exported);
      expect(pixelAt(png, 200, 150)).toEqual([255, 0, 0, 255]);
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);

  test('picks actual symbol layouts and hides colliding icon and text pairs together', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'none' });
      const image = new PNG({ width: 60, height: 20 });
      image.data.fill(255);
      const atlas = `data:image/png;base64,${PNG.sync.write(image).toString('base64')}`;
      const result = await map.evaluate(async (map, iconAtlas) => {
        const point = (x: number, y: number, id = '') => ({
          id, geometry: { type: 'Point' as const, coordinates: map.unproject([x, y])! },
        });
        const collection = (features: ReturnType<typeof point>[]) => ({ type: 'FeatureCollection' as const, features });
        const icon = {
          type: 'icon' as const, iconUrl: iconAtlas, height: 20, pickable: true,
          iconMapping: { pin: { x: 0, y: 0, width: 60, height: 20, anchorX: 0, anchorY: 10 } },
        };
        await map.addLayer({ ...icon, id: 'wide-icon', data: collection([point(80, 60)]) });
        await map.addLayer({ id: 'long-label', type: 'text', data: collection([point(210, 70)]),
          text: 'LONG LABEL', fontSize: 20, pickable: true });
        await map.addLayer({ id: 'multiline-label', type: 'text', data: collection([point(210, 140)]),
          text: 'ABCD\nEFGH', fontSize: 20, pickable: true });
        await map.addLayer({ id: 'wrapped-label', type: 'text', data: collection([point(325, 78)]),
          text: 'ABCD EFGH', fontSize: 20, wrapWidth: 65, pickable: true });
        await map.addLayer({ id: 'candidates', type: 'text', data: collection([point(260, 155, 'first'), point(256, 151, 'second')]),
          text: 'NAME', anchor: [0, 0], anchorCandidates: [[1, 1]], fontSize: 20, pickable: true,
          fill: (_, index) => index ? '#ff0000' : '#333333' });
        const places = collection([point(95, 207, 'high'), point(105, 207, 'low')]);
        const getPriority = (_: unknown, index: number) => 1 - index;
        await map.addLayer({ ...icon, id: 'pins', data: places, collisionGroup: 'places', collisionPriority: getPriority });
        await map.addLayer({ id: 'names', type: 'text', data: places, collisionGroup: 'places',
          text: 'NAME', anchor: [0, 0], offset: [1, 15], fontSize: 18, pickable: true, collisionPriority: getPriority });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const hit = (x: number, y: number) => map.pick([x, y]);
        return {
          icon: hit(110, 60)?.layer.id, empty: hit(72, 60),
          label: hit(245, 70)?.layer.id,
          firstLine: hit(210, 128)?.layer.id, secondLine: hit(210, 152)?.layer.id,
          wrapFirst: hit(325, 66)?.layer.id, wrapSecond: hit(325, 90)?.layer.id,
          firstCandidate: hit(275, 163)?.featureId, secondCandidate: hit(240, 143)?.featureId,
          groupIcon: hit(140, 207)?.featureId, groupText: hit(110, 230)?.featureId,
          hiddenIconExtent: hit(160, 207), hiddenTextExtent: hit(153, 230),
        };
      }, atlas);
      expect(result).toEqual({
        icon: 'wide-icon', empty: null, label: 'long-label',
        firstLine: 'multiline-label', secondLine: 'multiline-label',
        wrapFirst: 'wrapped-label', wrapSecond: 'wrapped-label', firstCandidate: 'first', secondCandidate: 'second',
        groupIcon: 'high', groupText: 'high', hiddenIconExtent: null, hiddenTextExtent: null,
      });
      const rendered = PNG.sync.read(await probe.locator('canvas').screenshot());
      let alternativePixels = 0;
      for (let y = 130; y < 151; y++) {
        for (let x = 215; x < 256; x++) {
          const index = (y * rendered.width + x) * 4;
          if (rendered.data[index] === 255 && rendered.data[index + 1] < 64) alternativePixels++;
        }
      }
      expect(alternativePixels).toBeGreaterThan(30);
    } finally {
      await probe.close();
    }
  });

  test('renders and picks line caps, joins and curved path labels', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'none' });
      const hits = await map.evaluate(async (map) => {
        const data = (points: [number, number][]) => ({ type: 'FeatureCollection' as const, features: [{
          id: 'route', geometry: { type: 'MultiLineString' as const, coordinates: [points.map((point) => map.unproject(point)!)] },
        }] });
        await map.addLayer({ id: 'square', type: 'line', strokeLinecap: 'square', strokeLinejoin: 'bevel', strokeWidth: 20,
          stroke: '#ff0000', pickable: true, data: data([[50, 100], [110, 100], [110, 40]]) });
        await map.addLayer({ id: 'round', type: 'line', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 20,
          stroke: '#ff0000', pickable: true, data: data([[50, 200], [110, 200], [110, 140]]) });
        await map.addLayer({ id: 'route-label', type: 'text', placement: 'line', collision: true, text: 'CURVED STREET',
          fontSize: 20, fill: '#008000', pickable: true, data: data([[365, 180], [275, 175], [185, 230]]) });
        await map.addLayer({ id: 'short-label', type: 'text', placement: 'line', text: 'TOO LONG',
          fontSize: 24, fill: '#ff00ff', pickable: true, data: data([[290, 80], [300, 80]]) });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
        const hit = (x: number, y: number) => map.pick([x, y])?.layer.id ?? null;
        let labels = 0;
        for (let y = 145; y < 223; y += 2) {
          for (let x = 205; x < 345; x += 2) if (hit(x, y) === 'route-label') labels++;
        }
        return { styled: [[42, 92], [116, 103], [117, 107], [42, 199], [42, 192], [116, 206], [295, 80]]
          .map(([x, y]) => hit(x, y)), labels };
      });
      expect(hits.styled).toEqual(['square', 'square', null, 'round', null, 'round', null]);
      expect(hits.labels).toBeGreaterThan(100);
      const image = PNG.sync.read(await probe.locator('canvas').screenshot());
      const pixel = (x: number, y: number) => [...image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 3)];
      const red = [255, 0, 0];
      expect(pixel(42, 92)).toEqual(red);
      expect(pixel(115, 103)).toEqual(red);
      expect(pixel(117, 107)).toEqual(pixel(20, 20));
      expect(pixel(42, 199)).toEqual(red);
      expect(pixel(42, 192)).toEqual(pixel(20, 20));
      expect(pixel(116, 206)).toEqual(red);
      let green = 0;
      for (let y = 145; y < 223; y++) {
        for (let x = 205; x < 345; x++) if (pixel(x, y).join(',') === '0,128,0') green++;
      }
      expect(green).toBeGreaterThan(150);
    } finally {
      await probe.close();
    }
  });

  test('renders point shapes, polygon outline and per-feature dash styles', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'none' });
      const pattern = new PNG({ width: 4, height: 1 });
      pattern.data.set([255, 0, 0, 255, 255, 0, 0, 255, 0, 0, 255, 255, 0, 0, 255, 255]);
      const fillPattern = `data:image/png;base64,${PNG.sync.write(pattern).toString('base64')}`;
      await map.evaluate(async (map, fillPattern) => {
        const point = (x: number, y: number) => map.unproject([x, y])!;
        await map.addLayer({ id: 'shapes', type: 'point', shape: 'square', radius: 14, fill: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: point(60, 60) } }] } });
        await map.addLayer({ id: 'diamond', type: 'point', shape: 'diamond', radius: 14, fill: '#ff0000',
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: point(110, 60) } }] } });
        await map.addLayer({ id: 'outline', type: 'polygon', fill: '#0000ff', stroke: '#00ff00', strokeWidth: 6,
          data: { type: 'FeatureCollection', features: [{ id: 'area', geometry: { type: 'Polygon', coordinates: [
            [point(145, 40), point(225, 40), point(225, 110), point(145, 110), point(145, 40)],
          ] } }] } });
        await map.addLayer({ id: 'pattern', type: 'polygon', fillPatternUrl: fillPattern, fillPatternSize: [40, 12],
          data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Polygon', coordinates: [
            [point(240, 40), point(360, 40), point(360, 110), point(240, 110), point(240, 40)],
          ] } }] } });
        await map.addLayer({ id: 'mixed-dash', type: 'line', stroke: '#ff00ff', strokeWidth: 6,
          strokeDasharray: (_, index) => index ? null : [8, 12], pickable: true,
          data: { type: 'FeatureCollection', features: [130, 155].map((y) => ({
            geometry: { type: 'LineString' as const, coordinates: [point(70, y), point(230, y)] },
          })) } });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      }, fillPattern);
      const snapshot = async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        return (x: number, y: number) => Array.from(image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 4));
      };
      const pixel = await snapshot();
      expect(pixel(71, 71)).toEqual([255, 0, 0, 255]);
      expect(pixel(121, 71)).toEqual(pixel(20, 20));
      expect(pixel(110, 60)).toEqual([255, 0, 0, 255]);
      expect(pixel(184, 40)).toEqual([0, 255, 0, 255]);
      expect(pixel(184, 70)).toEqual([0, 0, 255, 255]);
      expect(pixel(74, 130)).toEqual([255, 0, 255, 255]);
      expect(pixel(82, 130)).toEqual(pixel(20, 20));
      expect(pixel(82, 155)).toEqual([255, 0, 255, 255]);
      expect(pixel(250, 70)).toEqual([255, 0, 0, 255]);
      expect(pixel(270, 70)).toEqual([0, 0, 255, 255]);
      expect(pixel(290, 70)).toEqual(pixel(250, 70));
      await map.evaluate(async (map) => {
        map.setFeatureStates('outline', new Map([['area', { visible: false }]]));
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
      expect((await snapshot())(184, 40)).toEqual(pixel(20, 20));
    } finally {
      await probe.close();
    }
  });

  test('picks the visibly topmost feature for overlapping points, lines and polygons', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'cartesian', center: [0, 0], zoom: 0 });
    try {
      const hits = await map.evaluate(async (map) => {
        const data = (bottom: Geometry, top: Geometry) => ({
          type: 'FeatureCollection' as const,
          features: [
            { id: 'bottom', geometry: bottom },
            { id: 'top', geometry: top },
          ],
        });
        const color = (_: unknown, index: number) => index === 0 ? '#ff0000' : '#0000ff';
        const polygon: Geometry = {
          type: 'Polygon', coordinates: [[[-80, -12], [-40, -12], [-40, 12], [-80, 12], [-80, -12]]],
        };
        const line: Geometry = { type: 'LineString', coordinates: [[-20, 0], [20, 0]] };
        await map.addLayer({ id: 'polygons', type: 'polygon', data: data(polygon, polygon), fill: color, pickable: true });
        await map.addLayer({ id: 'lines', type: 'line', data: data(line, line), stroke: color, strokeWidth: 8, pickable: true });
        await map.addLayer({
          id: 'points', type: 'point', fill: color, radius: 12, pickable: true,
          data: data({ type: 'Point', coordinates: [60, 0] }, { type: 'Point', coordinates: [65, 0] }),
        });
        const coordinates: [number, number][] = [[-60, 0], [0, 0], [60, 0]];
        return coordinates.map((coordinate) => {
          const pixel = map.project(coordinate)!;
          return { pixel, id: map.pick(pixel)?.featureId };
        });
      });
      const png = PNG.sync.read(await runtime.page.locator('canvas').screenshot());
      for (const { pixel: [x, y], id } of hits) {
        const offset = (Math.round(y) * png.width + Math.round(x)) * 4;
        expect([...png.data.subarray(offset, offset + 3)]).toEqual([0, 0, 255]);
        expect(id).toBe('top');
      }
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  });

  test('updates feature styles and resolves text collisions in the runtime map', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'cartesian', center: [0, 0], zoom: 0 });
      const points = await map.evaluate(async (map) => {
        const ring: [number, number][] = [[-50, -10], [-10, -10], [-10, 10], [-50, 10], [-50, -10]];
        const path: [number, number][] = [[10, 20], [60, 20]];
        await map.addLayer({ id: 'areas', type: 'polygon', data: { type: 'FeatureCollection', features: [] }, fill: '#ff0000', stroke: '#000000', strokeWidth: 5, pickable: true });
        await map.setData('areas', { type: 'FeatureCollection', features: [
          { id: 'box', geometry: { type: 'Polygon', coordinates: [ring] } },
        ] });
        await map.addLayer({ id: 'lines', type: 'line', data: { type: 'FeatureCollection', features: [
          { id: 'a', geometry: { type: 'LineString', coordinates: path } },
          { id: 'a', geometry: { type: 'MultiLineString', coordinates: [[[10, 30], [60, 30]]] } },
        ] }, strokeWidth: 5, stroke: '#0000ff', pickable: true });
        await map.addLayer({ id: 'labels', type: 'text', collision: true, collisionPriority: { field: 'priority' }, text: { field: 'label' },
          fontSize: 24, pickable: true, data: { type: 'FeatureCollection', features: [
            { geometry: { type: 'Point', coordinates: [0, -50] }, properties: { priority: 1, label: 'LOW' } },
            { geometry: { type: 'Point', coordinates: [0, -50] }, properties: { priority: 2, label: 'HIGH' } },
          ] },
        });
        await map.addLayer({
          id: 'points', type: 'point', radius: 8, fill: '#0000ff', featureId: { field: 'code' }, pickable: true,
          data: { type: 'FeatureCollection', features: [
            { geometry: { type: 'Point', coordinates: [30, -20] }, properties: { code: 'station' } },
          ] },
        });
        return { point: map.project([30, -20])!, outline: map.project([-30, 10])!, polygon: map.project([-30, 0])!, line: map.project([35, 20])!, secondLine: map.project([35, 30])!, text: map.project([0, -50])! };
      });
      const canvas = probe.locator('canvas');
      const snapshot = async () => PNG.sync.read(await canvas.screenshot());
      const color = (image: PNG, [x, y]: [number, number]) => {
        const offset = (Math.round(y) * image.width + Math.round(x)) * 4;
        return Array.from(image.data.subarray(offset, offset + 3));
      };
      const original = await snapshot();
      expect(color(original, points.outline)).toEqual([0, 0, 0]);
      expect(color(original, points.point)).toEqual([0, 0, 255]);
      expect(color(original, points.polygon)).toEqual([255, 0, 0]);
      expect(color(original, points.line)).toEqual([0, 0, 255]);
      expect(color(original, points.secondLine)).toEqual([0, 0, 255]);
      expect(await map.evaluate((map, p) => map.pick(p)?.properties?.label, points.text)).toBe('HIGH');

      const sameLayers = await map.evaluate((map) => {
        const area = map.getLayer('areas');
        const line = map.getLayer('lines');
        map.setFeatureStates('areas', new Map([['box', { fill: '#00ff00', stroke: '#ffff00' }]]));
        map.setFeatureStates('lines', new Map([['a', { visible: false }]]));
        map.setFeatureStates('points', new Map([['station', { fill: '#ff0000' }]]));
        return map.getLayer('areas') === area && map.getLayer('lines') === line;
      });
      const changed = await snapshot();
      expect(sameLayers).toBe(true);
      expect(color(changed, points.outline)).toEqual([255, 255, 0]);
      expect(color(changed, points.point)).toEqual([255, 0, 0]);
      expect(color(changed, points.polygon)).toEqual([0, 255, 0]);
      expect(color(changed, points.line)).toEqual(color(changed, [10, 10]));
      expect(color(changed, points.secondLine)).toEqual(color(changed, [10, 10]));
      expect(await map.evaluate((map, p) => map.pick(p), points.line)).toBeNull();
      expect(await map.evaluate((map, p) => map.pick(p)?.featureId, points.polygon)).toBe('box');

      await map.evaluate((map) => map.setFeatureStates('lines', new Map([['a', { stroke: '#ff00ff' }]])));
      const recolored = await snapshot();
      expect(color(recolored, points.line)).toEqual([255, 0, 255]);
      expect(color(recolored, points.secondLine)).toEqual([255, 0, 255]);

      await map.evaluate((map) => {
        map.setFeatureStates('areas', new Map([['box', null]]));
        map.setFeatureStates('lines', new Map([['a', null]]));
        map.setFeatureStates('points', new Map([['station', { visible: false }]]));
      });
      const restored = await snapshot();
      expect(color(restored, points.outline)).toEqual([0, 0, 0]);
      expect(color(restored, points.point)).toEqual(color(restored, [10, 10]));
      expect(await map.evaluate((map, p) => map.pick(p), points.point)).toBeNull();
      expect(color(restored, points.polygon)).toEqual([255, 0, 0]);
      expect(color(restored, points.line)).toEqual([0, 0, 255]);
      expect(await map.evaluate((map, p) => map.pick(p)?.featureId, points.line)).toBe('a');
    } finally {
      await probe.close();
    }
  });

  test('keeps long strokes at full width on either side of a one-pixel segment', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'cartesian', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'route', type: 'line', stroke: '#ff00ff', strokeWidth: 8, strokeLinecap: 'round',
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'LineString', coordinates: [[-1, 80], [-1, 0], [0, 0], [0, -80]] },
          }] },
        });
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      for (const [x, y] of [[199, 130], [200, 170], [200, 210]]) {
        expect(isMagenta(image, [x - 4, y])).toBe(true);
        expect(isMagenta(image, [x + 3, y])).toBe(true);
        expect(isMagenta(image, [x + 4, y])).toBe(false);
      }
    } finally {
      await page.close();
    }
  });

  test.each([1, 2])('renders continuous line dashes and joined corners at DPR %i', async (dpr) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await runtime.openMap(probe, { type: 'cartesian', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        const line = (coordinates: [number, number][]) => ({
          type: 'FeatureCollection' as const,
          features: [{ geometry: { type: 'LineString' as const, coordinates } }],
        });
        await map.addLayer({
          id: 'dash', type: 'line', data: line([[-60, 0], [-23, 0], [-23, -36]]),
          strokeWidth: 1.5, stroke: '#ff0000', strokeDasharray: [5, 5], pickable: true,
        });
        await map.addLayer({
          id: 'solid', type: 'line', data: line([[20, 50], [60, 50], [60, 20]]),
          strokeWidth: 20, stroke: '#00ff00', opacity: 0.5, pickable: true,
        });
      });
      const canvas = probe.locator('canvas');
      const screenshot = async () => PNG.sync.read(await canvas.screenshot({ scale: 'css' }));
      const colorAt = (image: PNG, x: number, y: number) =>
        [...image.data.subarray((y * image.width + x) * 4, (y * image.width + x) * 4 + 4)];
      const hit = (x: number, y: number) => map.evaluate(
        (map, pixel) => map.pick(pixel)?.layer.id ?? null, [x, y] as [number, number],
      );

      const original = await screenshot();
      const background = colorAt(original, 10, 10);
      expect(colorAt(original, 177, 151)[1]).toBeGreaterThan(230);
      expect(colorAt(original, 177, 155)[1]).toBeLessThan(200);
      expect(colorAt(original, 268, 91)).toEqual(colorAt(original, 240, 100));
      expect(colorAt(original, 268, 91)[0]).toBeLessThan(200);
      expect(colorAt(original, 216, 100)).toEqual(background);
      expect(await hit(177, 151)).toBeNull();
      expect(await hit(177, 155)).toBe('dash');
      expect(await hit(268, 91)).toBe('solid');

      await map.evaluate(async (map) => {
        map.setZoom(1);
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      });
      const zoomed = await screenshot();
      expect(colorAt(zoomed, 154, 153)[1]).toBeGreaterThan(230);
      expect(colorAt(zoomed, 154, 157)[1]).toBeLessThan(200);
      expect(await hit(154, 153)).toBeNull();
      expect(await hit(154, 157)).toBe('dash');
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each([
    'layer-line-basic', 'layer-polygon-basic', 'layer-s2-basic', 'layer-arc-basic', 'layer-heatmap-basic', 'layer-grid-basic',
    'layer-hexagon-basic', 'layer-cluster-basic', 'layer-bitmap-basic', 'layer-icon-basic', 'layer-text-basic',
    'layer-mask-basic', 'layer-mask-outside', 'layer-mask-spotlight', 'layer-cog-basic', 'layer-trips-basic',
  ] satisfies VisualCaseName[])(
    'renders the %s case through a standalone projection round trip', async (name) => {
      const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 600 } });
      try {
        const map = await runtime.openMap(probe);
        const fixture = await probe.evaluateHandle<ReturnType<typeof import('./fixture/cases').createVisualCase>>(
          `import('/cases/index.ts').then(({ createVisualCase }) => createVisualCase(${JSON.stringify(name)}))`,
        );
        await map.evaluate((map, { camera }) => map.setCamera({
          longitude: camera.center[0], latitude: camera.center[1], zoom: camera.zoom,
          bearing: camera.bearing ?? 0, pitch: camera.pitch ?? 0,
        }), fixture);
        const canvas = probe.locator('canvas');
        const capture = async () => PNG.sync.read(await canvas.screenshot()).data;
        const projections = ['mercator', 'globe', 'mercator'] as const;
        const backgrounds: Buffer[] = [];
        for (const projection of projections.slice(0, 2)) {
          await map.evaluate((map, projection) => map.setProjection(projection), projection);
          backgrounds.push(await capture());
        }
        await map.evaluate(async (map, fixture) => {
          for (const layer of fixture.layers) await map.addLayer(layer);
          await fixture.afterAdd?.(map);
        }, fixture);
        for (const [index, projection] of projections.entries()) {
          await map.evaluate((map, projection) => map.setProjection(projection), projection);
          const background = backgrounds[index % 2];
          const actual = await capture();
          let changed = 0;
          for (let i = 0; i < actual.length; i += 4) {
            if (Math.abs(actual[i] - background[i]) +
                Math.abs(actual[i + 1] - background[i + 1]) +
                Math.abs(actual[i + 2] - background[i + 2]) > 20) changed++;
          }
          expect(changed, `${name} at ${projection}`).toBeGreaterThan(20);
        }
      } finally {
        await probe.close();
      }
    }, 30_000,
  );

  test.each([1, 2])('renders and picks styled points and labels at DPR %i', async (dpr) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await runtime.openMap(probe);
      const image = new PNG({ width: 30, height: 10 });
      image.data.fill(255);
      const iconUrl = `data:image/png;base64,${PNG.sync.write(image).toString('base64')}`;
      const result = await map.evaluate(async (map, iconUrl) => {
        const coordinates: [number, number] = [0, 0];
        map.setCenter(coordinates);
        const data = {
          type: 'FeatureCollection' as const,
          features: [{
            geometry: { type: 'Point' as const, coordinates },
            properties: { width: 10, rotation: 90 },
          }],
        };
        const layers: LayerSpec[] = [
          {
            id: 'point', type: 'point', data, radius: 10, fill: '#ff0000',
            strokeWidth: { field: 'width' }, stroke: '#00ff00', pickable: true,
          },
          {
            id: 'icon', type: 'icon', data, iconUrl, height: 10, tint: '#0000ff',
            anchor: [0, 0], offset: [-35, -35], rotation: { field: 'rotation' }, pickable: true,
          },
          {
            id: 'text', type: 'text', data, text: 'H', fontSize: 24, fill: '#ff00ff',
            anchor: [0, 0], offset: [25, -15], pickable: true,
          },
        ];
        const restored: LayerSpec[] = JSON.parse(JSON.stringify(layers));
        for (const layer of restored) await map.addLayer(layer);
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        const [x, y] = map.project(coordinates)!;
        const pick = (dx: number, dy: number) =>
          map.pick([x + dx, y + dy])?.layer.id ?? null;
        return { x, y, picks: [pick(14, 0), pick(16, 0), pick(-40, -14), pick(32, -8), pick(-14, -30)] };
      }, iconUrl);
      expect(result.picks).toEqual(['point', null, 'icon', 'text', null]);

      const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot({ scale: 'css' }));
      const rgb = (dx: number, dy: number) => {
        const offset = ((Math.round(result.y) + dy) * screenshot.width + Math.round(result.x) + dx) * 4;
        return Array.from(screenshot.data.subarray(offset, offset + 3));
      };
      expect(rgb(0, 0)).toEqual([255, 0, 0]);
      expect(rgb(14, 0)).toEqual([0, 255, 0]);
      expect(rgb(-40, -14)).toEqual([0, 0, 255]);
      const textPixels = Array.from({ length: 20 }, (_, y) =>
        Array.from({ length: 20 }, (_, x) => rgb(x + 25, y - 15)),
      ).flat();
      expect(textPixels.some(([red, green, blue]) => red > 200 && green < 25 && blue > 200)).toBe(true);
      const updated = await map.evaluate(async (map, { x, y }) => {
        await map.updateLayer('icon', { offset: [-65, -35] });
        const pick = (dx: number) =>
          map.pick([x + dx, y - 14])?.layer.id ?? null;
        const results = [pick(-40), pick(-70)];
        map.destroy();
        return results;
      }, result);
      expect(updated).toEqual([null, 'icon']);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['url', 'loader'] as const)('switches globe and Mercator with the same %s tiles', async (mode) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe);
      const image = new PNG({ width: 16, height: 16 });
      for (let index = 0; index < image.data.length; index += 4) {
        image.data.set([27, 137, 70, 255], index);
      }
      const requests: string[] = [];
      await probe.route('**/tiles/0/0/0.*', (route) => {
        const url = new URL(route.request().url());
        requests.push(url.pathname);
        if (url.pathname.endsWith('.png')) {
          return route.fulfill({ contentType: 'image/png', body: PNG.sync.write(image) });
        }
        return route.fulfill({
          contentType: 'application/x-protobuf',
          path: fileURLToPath(new URL('./fixture/world.pbf', import.meta.url)),
        });
      });
      const camera = await map.evaluate(async (map, mode) => {
        map.setCamera({ longitude: 2.37, latitude: 48.86, zoom: -0.05, bearing: 17 });
        await map.addLayer({
          id: 'raster', type: 'raster-tile', maxTileZoom: 0,
          data: mode === 'url' ? '/tiles/{z}/{x}/{y}.png' : async ({ z, x, y }, signal) => {
            const response = await fetch(`/tiles/${z}/${x}/${y}.png`, { signal });
            return createImageBitmap(await response.blob());
          },
        });
        await map.addLayer({
          id: 'vector', type: 'mvt',
          data: {
            maxTileZoom: 0,
            promoteId: 'name',
            tiles: mode === 'url' ? '/tiles/{z}/{x}/{y}.pbf' : async ({ z, x, y }, signal) => {
              const response = await fetch(`/tiles/${z}/${x}/${y}.pbf`, { signal });
              return new Uint8Array(await response.arrayBuffer());
            },
          },
          sourceLayer: ['cities', 'rivers', 'lakes'], point: { radius: 3 },
          line: { strokeWidth: 3, stroke: '#ff00ff' }, polygon: { fill: '#ffff00' }, pickable: true,
          hover: { fill: '#00ffff' },
          selection: { fill: '#ff8000' },
        });
        return map.getCamera();
      }, mode);
      const features = () => map.evaluate((map) => {
        const samples: { coordinates: [number, number]; center: [number, number] }[] = [
          { coordinates: [2.373, 48.8647], center: [2.37, 48.86] },
          { coordinates: [51.943359375, 55.677584411089526], center: [51.94, 55.68] },
          { coordinates: [108.6, 53.6], center: [108.6, 53.6] },
        ];
        const names = samples.map(({ coordinates, center }) => {
          map.setCamera({ longitude: center[0], latitude: center[1], zoom: 2.5 });
          const pixel = map.project(coordinates);
          return pixel && map.pick(pixel)?.properties?.name;
        });
        map.setCamera({ longitude: 2.37, latitude: 48.86, zoom: -0.05 });
        return names;
      });
      await expect.poll(features).toEqual(['Paris', 'Kama', 'Baikal']);
      const layers = await map.evaluateHandle((map) => ['raster', 'vector'].map((id) => map.getLayer(id)));
      const canvas = probe.locator('canvas');
      const city = () => map.evaluate((map) => map.project([2.373, 48.8647])!);
      const cityColor = async () => {
        const [x, y] = await city();
        const image = PNG.sync.read(await canvas.screenshot());
        const offset = (Math.round(y) * image.width + Math.round(x)) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      const [x, y] = await city();
      const bounds = (await canvas.boundingBox())!;
      await probe.mouse.move(bounds.x + x, bounds.y + y);
      await expect.poll(cityColor).toEqual([0, 255, 255]);
      await probe.mouse.click(bounds.x + x, bounds.y + y);
      await probe.mouse.move(bounds.x + 2, bounds.y + 2);

      for (const projection of ['globe', 'mercator'] as const) {
        const state = await map.evaluate((map, { projection, layers }) => {
          map.setProjection(projection);
          return {
            projection: map.getProjection(),
            camera: map.getCamera(),
            sameLayers: ['raster', 'vector'].every((id, index) => map.getLayer(id) === layers[index]),
            antipode: map.project([-177.63, -48.86]),
          };
        }, { projection, layers });
        expect(state.projection).toBe(projection);
        expect(state.camera).toEqual(camera);
        expect(state.sameLayers).toBe(true);
        if (projection === 'globe') expect(state.antipode).toBeNull();
        else expect(state.antipode).not.toBeNull();
        await expect.poll(features).toEqual(['Paris', 'Kama', 'Baikal']);
        await expect.poll(cityColor).toEqual([255, 128, 0]);
        await expect.poll(async () => {
          const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot());
          return [180, 190, 200, 210, 220].some((x) => {
            const offset = (165 * screenshot.width + x) * 4;
            return screenshot.data[offset] === 27 && screenshot.data[offset + 1] === 137 && screenshot.data[offset + 2] === 70;
          });
        }).toBe(true);
      }
      expect(requests.sort()).toEqual(['/tiles/0/0/0.pbf', '/tiles/0/0/0.png']);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('draws and picks relative arcs in Globe and Mercator with the same layer', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const start: [number, number] = [-16, 27];
      const end: [number, number] = [16, 27];
      const radians = Math.PI / 180;
      const raisedHeight = 6_370_972 * Math.asin(Math.cos(27 * radians) * Math.sin(16 * radians));
      const camera = { longitude: 0, latitude: 15, zoom: 0, bearing: 0, pitch: 20 };
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 15], zoom: 0, pitch: 20 });
      const layer = await map.evaluateHandle(async (map, { start, end }) => map.addLayer({
        id: 'raised', type: 'arc', stroke: '#ff00ff', strokeWidth: 6, pickable: true, arcHeight: 1,
        data: { type: 'FeatureCollection', features: [{ geometry: { type: 'LineString', coordinates: [start, end] } }] },
      }), { start, end });
      const midpoint: [number, number] = [0, Math.atan(Math.tan(27 * radians) / Math.cos(16 * radians)) / radians];

      for (const projection of ['globe', 'mercator'] as const) {
        const viewport = projection === 'globe' ? new GlobeViewport(camera, 400, 300, 1)
          : new WebMercatorViewport(camera, 400, 300);
        const raised = viewport.project(midpoint, raisedHeight);
        const ground = viewport.project(midpoint);
        const result = await map.evaluate((map, { projection, raised, ground, layer }) => {
          map.setProjection(projection);
          return [map.getLayer('raised') === layer, map.pick(raised)?.layer.id, map.pick(ground)?.layer.id ?? null];
        }, { projection, raised, ground, layer });

        expect(result).toEqual([true, 'raised', null]);
        const png = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (Math.floor(raised[1]) * png.width + Math.floor(raised[0])) * 4;
        expect(Array.from(png.data.subarray(offset, offset + 4))).toEqual([255, 0, 255, 255]);
      }
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders a long relative arc above the globe center without clipping its midpoint', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'long-arc', type: 'arc', arcHeight: 1, stroke: '#ff00ff', strokeWidth: 6,
          data: { type: 'FeatureCollection', features: [
            { geometry: { type: 'LineString', coordinates: [[-80, 0], [80, 0]] } },
          ] },
        });
      });
      const png = PNG.sync.read(await probe.locator('canvas').screenshot());
      const center = (150 * png.width + 200) * 4;
      expect(Array.from(png.data.subarray(center, center + 4))).toEqual([255, 0, 255, 255]);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders geodetic raster tile ancestors at both poles without a bitmap', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 65], zoom: 0.6 });
      const requests = await map.evaluateHandle(async (map) => {
        const requests: string[] = [];
        await map.addLayer({
          id: 'geodetic', type: 'raster-tile', tileScheme: 'geodetic', maxTileZoom: 1,
          data: async ({ z, x, y }) => {
            requests.push(`${z}/${x}/${y}`);
            if (z !== 0) return null;
            const image = new OffscreenCanvas(16, 16);
            const context = image.getContext('2d')!;
            context.fillStyle = x === 0 ? '#0000ff' : '#ff0000';
            context.fillRect(0, 0, 16, 4);
            context.fillStyle = '#00ff00';
            context.fillRect(0, 4, 16, 12);
            return image.transferToImageBitmap();
          },
        });
        return requests;
      });
      const colors = async (points: [number, number][]) => {
        const pixels = await map.evaluate((map, points) => points.map((point) => map.project(point)!), points);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        return pixels.map(([x, y]) => {
          const offset = (Math.floor(y) * image.width + Math.floor(x)) * 4;
          return [...image.data.subarray(offset, offset + 4)];
        });
      };
      await expect.poll(() => colors([[-60, 88], [60, 88], [40, 56], [40, 32]])).toEqual([
        [0, 0, 255, 255], [255, 0, 0, 255], [255, 0, 0, 255], [0, 255, 0, 255],
      ]);
      await map.evaluate((map) => map.setCenter([0, -65]));
      await expect.poll(() => colors([[60, -88]])).toEqual([[0, 255, 0, 255]]);
      expect(await requests.jsonValue()).toEqual(expect.arrayContaining(['0/0/0', '0/1/0', '1/3/0']));
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('requests and draws geodetic raster tiles in a Cartesian view', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'cartesian', center: [0, 0], zoom: 2 });
      const requests = await map.evaluateHandle(async (map) => {
        const requests: string[] = [];
        await map.addLayer({
          id: 'geodetic', type: 'raster-tile', tileScheme: 'geodetic',
          data: async ({ z, x, y }) => {
            requests.push(`${z}/${x}/${y}`);
            if (z !== 3) return null;
            const pixels = new Uint8Array(x < 8 ? [0, 0, 255, 255] : [255, 0, 0, 255]);
            return { width: 1, height: 1, pixels };
          },
        });
        return requests;
      });
      const points = await map.evaluate((map) => [map.project([-12, 12])!, map.project([12, -12])!]);
      await expect.poll(async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        return points.map(([x, y]) => {
          const offset = (Math.floor(y) * image.width + Math.floor(x)) * 4;
          return [...image.data.subarray(offset, offset + 4)];
        });
      }).toEqual([[0, 0, 255, 255], [255, 0, 0, 255]]);
      expect(await requests.jsonValue()).toEqual(expect.arrayContaining(['3/7/3', '3/8/4']));
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('switches the Moon demo between tiled globe and flat views', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 400, height: 300 }, deviceScaleFactor: 1 });
    try {
      const source = await readFile(new URL('../../site/demos/scene-moon.js', import.meta.url), 'utf8');
      const script = source.replace('@antv/l7', runtime.moduleUrl)
        .replace('const map = new Map', 'const map = window.moonDemo = new Map');
      const demoUrl = `${runtime.baseUrl}/runtime-moon-demo`;
      await probe.route(demoUrl, (route) => route.fulfill({
        contentType: 'text/html',
        body: `<style>body{margin:0;background:#0b0b0d}#map{height:100vh}</style><div id="map"></div><script type="module">${script}</script>`,
      }));
      const tile = new PNG({ width: 1, height: 1 });
      tile.data.set([22, 180, 105, 255]);
      const image = PNG.sync.write(tile);
      const requests: string[] = [];
      await probe.route('https://moon-tiles.hust.cc/8k/**', (route) => {
        requests.push(new URL(route.request().url()).pathname);
        return route.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: image });
      });
      await probe.goto(demoUrl);
      const flat = probe.getByRole('button', { name: 'Switch to flat view' });
      const globe = probe.getByRole('button', { name: 'Switch to globe view' });
      const view = () => probe.evaluate(() => {
        const { moonDemo } = window as Window & { moonDemo?: import('../../src').Map };
        if (!moonDemo) throw new Error('Moon demo has not initialized');
        return { projection: moonDemo.getProjection(), camera: moonDemo.getCamera() };
      });
      const color = async (x: number, y: number) => {
        const png = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (y * png.width + x) * 4;
        return [...png.data.subarray(offset, offset + 4)];
      };
      await flat.waitFor();
      await expect.poll(() => color(200, 150)).toEqual([22, 180, 105, 255]);
      expect(await color(50, 85)).toEqual([11, 11, 13, 255]);
      await probe.getByRole('button', { name: 'Zoom in' }).click();
      const initialGlobe = await view();
      expect(initialGlobe.projection).toBe('globe');

      await flat.press('Enter');
      await globe.waitFor();
      expect((await view()).projection).toBe('cartesian');
      expect(await globe.evaluate((button) => document.activeElement === button)).toBe(true);
      await expect.poll(() => color(50, 85)).toEqual([22, 180, 105, 255]);
      expect(requests).toEqual(expect.arrayContaining(['/8k/0/0/0.jpg', '/8k/0/1/0.jpg']));

      await globe.click();
      await flat.waitFor();
      expect(await view()).toEqual(initialGlobe);
      expect(await probe.locator('canvas').count()).toBe(1);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('caches missing raster tiles, draws ancestor imagery and aborts removed layers', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 1 });
      const state = await map.evaluateHandle(async (map) => {
        const requests: string[] = [];
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 4;
        const context = canvas.getContext('2d')!;
        context.fillStyle = '#1b8946';
        context.fillRect(0, 0, 4, 4);
        await map.addLayer({
          id: 'fallback', type: 'raster-tile', maxTileZoom: 1,
          data: async ({ z, x, y }) => {
            requests.push(`${z}/${x}/${y}`);
            return z === 0 ? createImageBitmap(canvas) : null;
          },
        });
        let pending: AbortSignal | undefined;
        await map.addLayer({
          id: 'pending', type: 'mvt',
          data: {
            maxTileZoom: 0,
            tiles: (_, signal) => {
              pending = signal;
              return new Promise((_, reject) => {
                signal.addEventListener('abort', () => reject(signal.reason), { once: true });
              });
            },
          },
        });
        return { requests, get pending() { return pending; } };
      });
      await expect.poll(async () => {
        const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (150 * screenshot.width + 200) * 4;
        return Array.from(screenshot.data.subarray(offset, offset + 4));
      }).toEqual([27, 137, 70, 255]);
      await expect.poll(() => state.evaluate(({ pending }) => pending?.aborted)).toBe(false);
      await map.evaluate(async (map) => {
        map.removeLayer('pending');
        map.setProjection('globe');
        map.setProjection('mercator');
        await map.exportImage();
      });
      expect(await state.evaluate(({ pending }) => pending?.aborted)).toBe(true);
      const requests = await state.evaluate(({ requests }) => requests);
      expect(requests).toContain('0/0/0');
      expect(requests.some((id) => id.startsWith('1/'))).toBe(true);
      expect(requests).toHaveLength(new Set(requests).size);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('flyTo preloads raster tiles while the camera stays on the globe', async () => {
    const map = await runtime.openMap(runtime.page, { type: 'globe', center: [0, 0], zoom: 0 });
    const flight = { projection: 'mercator', longitude: 120, latitude: 30, zoom: 6, duration: 250 } as const;
    const requests = await map.evaluateHandle(async (map, flight) => {
      const requests: number[] = [];
      await map.addLayer({
        id: 'satellite', type: 'raster-tile', minTileZoom: 1, maxTileZoom: 6,
        data: async ({ z }) => {
          requests.push(z);
          return null;
        },
      });
      await map.flyTo({ ...flight, preloadOnly: true });
      return requests;
    }, flight);
    await expect.poll(() => requests.evaluate((zooms) => zooms.includes(6))).toBe(true);
    expect(await map.evaluate((map) => [map.getProjection(), map.getCenter(), map.getZoom()])).toEqual(['globe', [0, 0], 0]);
    expect(await map.evaluate((map, flight) => map.flyTo(flight), flight)).toBe(true);
    expect(await map.evaluate((map) => [map.getProjection(), map.getCenter(), map.getZoom()])).toEqual(['mercator', [120, 30], 6]);
    await map.evaluate(async (map) => {
      await map.exportImage();
      map.destroy();
    });
  }, 30_000);

  test('flies from satellite globe terrain to Mercator with point, line and polygon overlays', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [6, 45], zoom: 0 });
      const tile = (rgba: number[]) => {
        const image = new PNG({ width: 1, height: 1 });
        image.data.set(rgba);
        return PNG.sync.write(image);
      };
      const requests: string[] = [];
      await probe.route('**/flight-tiles/**/*.png', (route) => {
        const path = new URL(route.request().url()).pathname;
        requests.push(path);
        return route.fulfill({ contentType: 'image/png', body: tile(
          path.includes('/dem/') ? [131, 232, 0, 255] : [25, 125, 50, 255],
        ) });
      });
      const elevation = await map.evaluateHandle(async (map) => {
        const terrain = await map.addLayer({
          id: 'terrain', type: 'terrain-tile', data: '/flight-tiles/dem/{z}/{x}/{y}.png',
          image: '/flight-tiles/image/{z}/{x}/{y}.png', maxTileZoom: 0, depthWrite: false,
        });
        const add = (id: string, type: 'point' | 'line' | 'polygon', geometry: Geometry) => map.addLayer({
          id, type, data: { type: 'FeatureCollection', features: [{ geometry }] },
          fill: type === 'point' ? '#ff00ff' : '#ffff00', radius: 5, stroke: '#00ffff',
          strokeWidth: type === 'line' ? 4 : 0, pickable: true,
        });
        await add('park', 'polygon', { type: 'Polygon', coordinates: [[[4, 45], [5.6, 45], [5.6, 46.8], [4, 46.8], [4, 45]]] });
        await add('route', 'line', { type: 'LineString', coordinates: [[6.8, 44], [6.8, 46]] });
        await add('city', 'point', { type: 'Point', coordinates: [6, 45] });
        return { sample: () => terrain.queryElevation([6, 45]), scale: (value: number) => terrain.setElevationScale(value) };
      });
      await expect.poll(() => elevation.evaluate((terrain) => terrain.sample())).toBeCloseTo(1000);
      const inspect = async () => {
        const state = await map.evaluate(async (map) => {
          const coordinates: [number, number][] = [[6, 45], [6.8, 45], [4.8, 46], [6, 44]];
          const pixels = coordinates.map((point) => map.project(point)!);
          const roundtrip = map.unproject(pixels[1]);
          const image = await map.exportImage();
          return {
            pixels, roundtrip,
            picks: pixels.slice(0, 3).map((pixel) => map.pick(pixel)?.layer.id),
            bytes: [...new Uint8Array(await image.arrayBuffer())],
          };
        });
        const image = PNG.sync.read(Buffer.from(state.bytes));
        const samples = state.pixels.map(([x, y]) => {
          const offset = (Math.floor(y) * image.width + Math.floor(x)) * 4;
          return [...image.data.subarray(offset, offset + 4)];
        });
        return { ...state, samples };
      };
      const limb = async () => {
        const bytes = await map.evaluate(async (map) => [...new Uint8Array(await (await map.exportImage()).arrayBuffer())]);
        const image = PNG.sync.read(Buffer.from(bytes));
        return image.data[(150 * image.width + 342) * 4 + 3];
      };
      expect(await limb()).toBe(0);
      await elevation.evaluate((terrain) => terrain.scale(600));
      expect(await limb()).toBe(255);
      await elevation.evaluate((terrain) => terrain.scale(1));
      const overview = await inspect();
      expect(overview.samples[0]).toEqual([255, 0, 255, 255]);
      const step = await map.evaluateHandle((map) => {
        const request = window.requestAnimationFrame;
        const cancel = window.cancelAnimationFrame;
        let nextId = 0;
        const pending = new Map<number, FrameRequestCallback>();
        const flush = (timestamp: number) => {
          for (const [id, callback] of [...pending.entries()]) {
            if (!pending.delete(id)) continue;
            callback(timestamp);
          }
        };
        window.requestAnimationFrame = (callback) => {
          const id = ++nextId;
          pending.set(id, callback);
          return id;
        };
        window.cancelAnimationFrame = (id) => { pending.delete(id); };
        const start = performance.now();
        const finished = map.flyTo({ projection: 'mercator', longitude: 6.1, zoom: 5, duration: 10_000 });
        return {
          advance(progress: number) { flush(start + 10_000 * progress); },
          async finish() {
            try {
              flush(performance.now() + 10_001);
            } finally {
              window.requestAnimationFrame = request;
              window.cancelAnimationFrame = cancel;
            }
            return finished;
          },
        };
      });
      for (const progress of [0.8, 0.9, 0.99]) {
        await step.evaluate((clock, time) => clock.advance(time), progress);
        const frame = await inspect();
        expect(frame.samples.slice(0, 3)).toEqual([[255, 0, 255, 255], [0, 255, 255, 255], [255, 255, 0, 255]]);
        expect(frame.samples[3][1]).toBeGreaterThan(65);
        expect(frame.picks).toEqual(['city', 'route', 'park']);
        expect(frame.roundtrip?.[0]).toBeCloseTo(6.8, 3);
        expect(frame.roundtrip?.[1]).toBeCloseTo(45, 3);
      }
      const beforeEnd = await inspect();
      expect(await step.evaluate((clock) => clock.finish())).toBe(true);
      expect(await map.evaluate((map) => [map.getProjection(), map.getZoom(), map.getCenter()])).toEqual(['mercator', 5, [6.1, 45]]);
      const city = await inspect();
      expect(city.samples.slice(0, 3)).toEqual(beforeEnd.samples.slice(0, 3));
      expect(Math.abs(city.pixels[1][0] - beforeEnd.pixels[1][0])).toBeLessThan(1);
      expect(await elevation.evaluate((terrain) => terrain.sample())).toBeCloseTo(1000);
      expect(requests.sort()).toEqual(['/flight-tiles/dem/0/0/0.png', '/flight-tiles/image/0/0/0.png']);
      const canceled = await map.evaluate(async (map) => {
        const flight = map.flyTo({ projection: 'globe', zoom: 0 });
        map.setZoom(4);
        return [await flight, map.getZoom()];
      });
      expect(canceled).toEqual([false, 4]);
      const returned = await map.evaluate(async (map) => {
        const completed = await map.flyTo({ projection: 'globe', latitude: 45, longitude: 6, zoom: 0, duration: 300 });
        return [completed, map.getProjection(), map.getZoom()];
      });
      expect(returned).toEqual([true, 'globe', 0]);
      expect((await inspect()).samples[0]).toEqual(overview.samples[0]);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['line', 'trips'] as const)('follows the globe surface for sparse %s paths when switching projection', async (type) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 50], zoom: 0 });
      await map.evaluate(async (map, type) => {
        await map.addLayer({
          id: 'parallel', type, stroke: '#ff00ff', strokeWidth: 5, pickable: true,
          ...(type === 'trips' ? { currentTime: 50, trailDuration: 40 } : {}),
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'LineString', coordinates: [[-70, 50], [70, 50]] },
            properties: { timestamps: [0, 100] },
          }] },
        });
      }, type);
      for (const projection of ['globe', 'mercator', 'globe'] as const) {
        const { surface, chord, hit, chordHit } = await map.evaluate(async (map, projection) => {
          map.setProjection(projection);
          await map.exportImage();
          const surface = map.project([0, 50])!;
          const start = map.project([-70, 50])!;
          const end = map.project([70, 50])!;
          const chord: [number, number] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
          return { surface, chord, hit: map.pick(surface)?.layer.id, chordHit: map.pick(chord)?.layer.id };
        }, projection);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(isMagenta(image, surface)).toBe(true);
        expect(hit).toBe('parallel');
        expect(isMagenta(image, chord)).toBe(projection === 'mercator');
        expect(chordHit).toBe(projection === 'mercator' ? 'parallel' : undefined);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['grid', 'hexagon'] as const)('keeps a Mercator %s cell intact across the longitude wrap', async (type) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [5, 5], zoom: -0.5 });
      await map.evaluate(async (map, type) => {
        const options = {
          id: 'cell', fill: '#ff00ff' as const, pickable: true,
          data: { type: 'FeatureCollection' as const, features: [{
            geometry: { type: 'Point' as const, coordinates: [-175, 5] as [number, number] },
          }] },
        };
        await map.addLayer(type === 'grid' ? { ...options, type, cellSizeMeters: 1_000_000 }
          : { ...options, type, radius: 500_000 });
      }, type);
      const inspect = async (longitudes: number[]) => {
        const samples = await map.evaluate(async (map, longitudes) => {
          await map.exportImage();
          return longitudes.map((longitude) => {
            const pixel = map.project([longitude, 5])!;
            return { pixel, hit: map.pick(pixel)?.layer.id ?? null };
          });
        }, longitudes);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        return samples.map(({ pixel, hit }) => ({ drawn: isMagenta(image, pixel), hit }));
      };
      const nearEdge = type === 'grid' ? -176 : -174;
      expect(await inspect([5, nearEdge])).toEqual([{ drawn: false, hit: null }, { drawn: true, hit: 'cell' }]);
      await map.evaluate((map) => map.setCenter([-175, 5]));
      expect(await inspect([-175])).toEqual([{ drawn: true, hit: 'cell' }]);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders a large globe grid cell within its geographic boundary', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [45, 60], zoom: 0 });
      const pixels = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'grid', type: 'grid', cellSizeMeters: 40075016.686 / 4, fill: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [45, 50] },
          }] },
        });
        return ([65, 70]).map((latitude) => {
          const pixel = map.project([45, latitude])!;
          return { pixel, hit: map.pick(pixel)?.properties?.count ?? null };
        });
      });
      const image = PNG.sync.read(await probe.locator('canvas').screenshot());
      const samples = pixels.map(({ pixel, hit }) => ({ drawn: isMagenta(image, pixel), hit }));
      expect(samples).toEqual([{ drawn: true, hit: 1 }, { drawn: false, hit: null }]);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('picks the part of a globe grid cell across the antimeridian', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [180, 0], zoom: 1 });
      const { pixel, hit } = await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'grid', type: 'grid', cellSizeMeters: 40075016.686 * 80 / 360,
          fill: '#ff00ff', pickable: true,
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [172, 8] },
          }] },
        });
        const pixel = map.project([-172, 8])!;
        return { pixel, hit: map.pick(pixel)?.properties?.count };
      });
      expect(isMagenta(PNG.sync.read(await probe.locator('canvas').screenshot()), pixel)).toBe(true);
      expect(hit).toBe(1);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('interpolates uneven heatmap stops and extends the endpoint colors', async () => {
    const page = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    try {
      const map = await runtime.openMap(page, { type: 'none', center: [0, 0], zoom: 2 });
      const centers = await map.evaluate(async (map) => {
        const longitudes = [-24, -8, 8, 24];
        await map.addLayer({
          id: 'heat-stops', type: 'heatmap', radius: 24, intensity: 1, weight: { field: 'weight' },
          colorRamp: [
            { position: 0.1, color: '#f00' },
            { position: 0.25, color: '#0f0' },
            { position: 0.65, color: '#00f' },
          ],
          data: { type: 'FeatureCollection', features: longitudes.map((x, i) => ({
            geometry: { type: 'Point' as const, coordinates: [x, 0] as [number, number] },
            properties: { weight: [0.05, 0.25, 0.43, 1][i] },
          })) },
        });
        return longitudes.map((x) => map.project([x, 0])!);
      });
      const image = PNG.sync.read(await page.locator('canvas').screenshot());
      const [low, stop, blended, high] = centers.map(([x, y]) => {
        const offset = (Math.floor(y) * image.width + Math.floor(x)) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      });
      expect(low).toEqual([255, 0, 0]);
      expect(stop[1]).toBeGreaterThan(230);
      expect(blended[0]).toBe(0);
      expect(blended[1]).toBeGreaterThan(80);
      expect(blended[2]).toBeGreaterThan(80);
      expect(high).toEqual([0, 0, 255]);
    } finally {
      await page.close();
    }
  }, 30_000);

  test.each([[0, 0], [30, -18]] as const)('clips surface heat density on a globe offset by [%i, %i]', async (x, y) => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0], zoom: 0, globeOffset: [x, y] });
      const canvas = probe.locator('canvas');
      const capture = async () => PNG.sync.read(await canvas.screenshot());
      const baseline = await capture();
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'limb-heat', type: 'heatmap', radius: 30, intensity: 1,
          colorRamp: ['#ff00ff', '#ff00ff'],
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Point', coordinates: [80, 0] },
          }] },
        });
      });
      const image = await capture();
      const outside = ((150 + y) * image.width + 345 + x) * 4;
      expect(isMagenta(image, [330 + x, 150 + y])).toBe(true);
      expect(image.data.subarray(outside, outside + 4)).toEqual(baseline.data.subarray(outside, outside + 4));
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('clips and picks points through a globe mask with a hole across projection changes', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      const coordinates: [number, number][] = [[-12, 0], [0, 0], [28, 0]];
      await map.evaluate(async (map, coordinates) => {
        await map.addLayer({
          id: 'masked', type: 'point', fill: '#ff00ff', radius: 5, pickable: true,
          data: { type: 'FeatureCollection', features: coordinates.map((coordinates) => ({
            geometry: { type: 'Point' as const, coordinates },
          })) },
        });
        await map.addLayer({
          id: 'clip', type: 'mask', targetLayerIds: ['masked'],
          data: { type: 'FeatureCollection', features: [{
            geometry: { type: 'Polygon', coordinates: [
              [[-22, -15], [22, -15], [22, 15], [-22, 15], [-22, -15]],
              [[-5, -5], [-5, 5], [5, 5], [5, -5], [-5, -5]],
            ] },
          }] },
        });
      }, coordinates);
      for (const projection of ['globe', 'mercator', 'globe'] as const) {
        const samples = await map.evaluate((map, { coordinates, projection }) => {
          map.setProjection(projection);
          return coordinates.map((coordinates) => {
            const pixel = map.project(coordinates)!;
            return { pixel, hit: map.pick(pixel)?.featureIndex ?? null };
          });
        }, { coordinates, projection });
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(samples.map(({ pixel, hit }) => ({ drawn: isMagenta(image, pixel), hit })))
          .toEqual([{ drawn: true, hit: 0 }, { drawn: false, hit: null }, { drawn: false, hit: null }]);
      }
      for (const clipMode of ['inside', 'outside'] as const) {
        const { pixel, hit } = await map.evaluate(async (map, clipMode) => {
          await map.updateLayer('clip', { clipMode, data: { type: 'FeatureCollection', features: [] } });
          const pixel = map.project([-12, 0])!;
          return { pixel, hit: map.pick(pixel)?.featureIndex ?? null };
        }, clipMode);
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        expect(isMagenta(image, pixel)).toBe(clipMode === 'outside');
        expect(hit).toBe(clipMode === 'outside' ? 0 : null);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('renders wind on the visible globe hemisphere and in Mercator', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0], zoom: 0 });
      const canvas = probe.locator('canvas');
      const countParticles = async () => {
        const { data } = PNG.sync.read(await canvas.screenshot());
        let colored = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i] > data[i + 1] + 30 && data[i + 2] > data[i + 1] + 30) colored++;
        }
        return colored;
      };
      await map.evaluate(async (map) => {
        await map.addLayer({
          id: 'wind', type: 'wind', stroke: '#ff00ff', strokeWidth: 4, particleCount: 240,
          data: { type: 'FeatureCollection', features: [-18, 18].flatMap((longitude) =>
            [-18, 18].map((latitude) => ({
              geometry: { type: 'Point' as const, coordinates: [longitude, latitude] as [number, number] },
              properties: { u: 5, v: 1 },
            }))) },
        });
      });
      await expect.poll(countParticles).toBeGreaterThan(100);
      await map.evaluate((map) => map.setCenter([180, 0]));
      expect(await countParticles()).toBe(0);
      await map.evaluate((map) => {
        map.setCenter([0, 0]);
        map.setProjection('mercator');
      });
      await expect.poll(countParticles).toBeGreaterThan(100);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('shows the correct parent raster region while detailed globe tiles load', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    let releaseTiles!: () => void;
    const tileGate = new Promise<void>((resolve) => { releaseTiles = resolve; });
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [60, 30], zoom: 0 });
      const parent = new PNG({ width: 16, height: 16 });
      const detail = new PNG({ width: 16, height: 16 });
      for (let index = 0; index < parent.data.length; index += 4) {
        const topRight = index / 4 % 16 >= 8 && index / 4 < 128;
        parent.data.set(topRight ? [20, 180, 60, 255] : [160, 30, 30, 255], index);
        detail.data.set([25, 75, 205, 255], index);
      }
      const preview = PNG.sync.write(parent);
      const detailed = PNG.sync.write(detail);
      await probe.route('**/progressive/**/*.png', async (route) => {
        const coarse = new URL(route.request().url()).pathname === '/progressive/0/0/0.png';
        if (!coarse) await tileGate;
        await route.fulfill({ contentType: 'image/png', body: coarse ? preview : detailed });
      });
      await map.evaluate((map) => map.addLayer({
        id: 'progressive', type: 'raster-tile', data: '/progressive/{z}/{x}/{y}.png', maxTileZoom: 2,
      }).then(() => undefined));
      const centerColor = async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (150 * image.width + 200) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      await expect.poll(centerColor).toEqual([20, 180, 60]);
      releaseTiles();
      await expect.poll(centerColor).toEqual([25, 75, 205]);
    } finally {
      releaseTiles();
      await probe.close();
    }
  }, 30_000);

  test('keeps terrain coverage when jumping between zoom levels while tiles load', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1 });
    let releaseTiles!: () => void;
    let gate = new Promise<void>((resolve) => { releaseTiles = resolve; });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [7, 46], zoom: 8 });
      const tileImage = (rgba: number[]) => {
        const image = new PNG({ width: 1, height: 1 });
        image.data.set(rgba);
        return PNG.sync.write(image);
      };
      const dem = tileImage([128, 0, 0, 255]);
      const overview = tileImage([20, 200, 20, 255]);
      const intermediate = tileImage([200, 90, 25, 255]);
      const detail = tileImage([30, 45, 225, 255]);
      await probe.route('**/terrain-progressive/**/*.png', async (route) => {
        const { pathname } = new URL(route.request().url());
        const isDem = pathname.includes('/dem/');
        const level = Number(pathname.split('/').at(-3));
        if (level > 0) await gate;
        const image = level === 0 ? overview : level <= 9 ? intermediate : detail;
        await route.fulfill({ contentType: 'image/png', body: isDem ? dem : image });
      });
      await map.evaluate((map) => map.addLayer({
        id: 'terrain', type: 'terrain-tile', data: '/terrain-progressive/dem/{z}/{x}/{y}.png',
        image: '/terrain-progressive/imagery/{z}/{x}/{y}.png',
      }).then(() => undefined));
      const centerColor = async () => {
        const image = PNG.sync.read(await probe.locator('canvas').screenshot());
        const offset = (150 * image.width + 200) * 4;
        return [...image.data.subarray(offset, offset + 3)];
      };
      await expect.poll(centerColor).toEqual([18, 183, 18]);
      releaseTiles();
      await expect.poll(centerColor).toEqual([183, 82, 23]);

      gate = new Promise<void>((resolve) => { releaseTiles = resolve; });
      await map.evaluate((map) => map.setZoom(3));
      // The prefetched coarse level is already loaded, so the zoom-out keeps
      // closer cached terrain instead of falling back to the global overview.
      await expect.poll(centerColor).toEqual([183, 82, 23]);
      await map.evaluate((map) => map.setZoom(12));
      await expect.poll(centerColor).toEqual([183, 82, 23]);
      releaseTiles();
      await expect.poll(centerColor).toEqual([27, 41, 206]);
    } finally {
      releaseTiles();
      await probe.close();
    }
  }, 30_000);

  test('switches the terrain demo around the current view after panning and zooming', async () => {
    const probe = await runtime.browser.newPage({ viewport: { width: 800, height: 500 }, deviceScaleFactor: 1 });
    try {
      const source = await readFile(new URL('../../site/demos/terrain-relief-texture.js', import.meta.url), 'utf8');
      const localImport = `import { Map } from ${JSON.stringify(runtime.moduleUrl)};`;
      const script = source.replace(/^import \{ Map \} from '[^']+';/m, localImport)
        .replace('const map = new Map', 'const map = window.terrainDemo = new Map');
      const demoUrl = `${runtime.baseUrl}/runtime-terrain-demo`;
      await probe.route(demoUrl, (route) => route.fulfill({
        contentType: 'text/html',
        body: `<div id="map" style="width:100%;height:100vh"></div><script type="module">${script}</script>`,
      }));
      const tile = new PNG({ width: 1, height: 1 });
      tile.data.set([143, 160, 0, 255]);
      const dem = PNG.sync.write(tile);
      tile.data.set([22, 180, 105, 255]);
      const imagery = PNG.sync.write(tile);
      await probe.route(/terrarium|tiles1\.geovisearth\.com\/base\/v1\/img\//, (route) => route.fulfill({
        contentType: 'image/png',
        headers: { 'access-control-allow-origin': '*' },
        body: route.request().url().includes('terrarium') ? dem : imagery,
      }));
      await probe.goto(demoUrl);
      const top = probe.getByRole('button', { name: 'Top-down view' });
      await top.waitFor();
      const map = await probe.evaluateHandle<import('../../src').Map>('window.terrainDemo');
      const camera = () => map.evaluate((map) => map.getCamera());
      const original = await camera();
      await probe.mouse.move(390, 240);
      await probe.mouse.down();
      await probe.mouse.move(460, 275, { steps: 5 });
      await probe.mouse.up();
      await probe.mouse.wheel(0, -200);
      await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(original.zoom);
      await map.evaluate((map) => map.setCamera({ bearing: 24, pitch: 42 }));
      const current = await camera();
      expect(current.longitude).not.toBe(original.longitude);
      const colors = async () => {
        const png = PNG.sync.read(await probe.locator('canvas').screenshot());
        return [[10, 5], [png.width / 2, png.height / 2], [png.width - 10, png.height - 10]].map(([x, y]) => {
          const offset = (Math.floor(y) * png.width + Math.floor(x)) * 4;
          return [...png.data.subarray(offset, offset + 3)];
        });
      };
      await top.click();
      await expect.poll(camera).toEqual({ ...current, pitch: 0 });
      await expect.poll(colors).toEqual(Array(3).fill([22, 180, 105]));
      await probe.mouse.move(390, 240);
      await probe.mouse.down();
      await probe.mouse.move(340, 275, { steps: 5 });
      await probe.mouse.up();
      await probe.mouse.wheel(0, -200);
      await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(current.zoom);
      const flat = await camera();
      expect(flat.longitude).not.toBe(current.longitude);
      await probe.getByRole('button', { name: 'Oblique view' }).click();
      await expect.poll(camera).toEqual({ ...flat, pitch: current.pitch });
      await expect.poll(colors).toEqual(Array(3).fill([20, 165, 96]));
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('anchors desktop zoom and separates standalone map drags from control clicks', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [7, 46], zoom: 10, pitch: 40 });
      const { left, top } = await map.evaluate((map) => {
        const container = map.getContainer();
        const button = document.createElement('button');
        button.textContent = 'Playback';
        container.append(button);
        const { left, top } = container.getBoundingClientRect();
        return { left, top };
      });
      const camera = () => map.evaluate((map) => map.getCamera());
      const anchor: [number, number] = [280, 80];
      const coordinate = await map.evaluate((map, pixel) => map.unproject(pixel)!, anchor);
      await probe.mouse.move(left + anchor[0], top + anchor[1]);
      await probe.mouse.wheel(0, -200);
      await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(10);
      const wheelZoom = (await camera()).zoom;
      await probe.mouse.dblclick(left + anchor[0], top + anchor[1]);
      await expect.poll(async () => (await camera()).zoom).toBeCloseTo(wheelZoom + 1);
      const actual = await map.evaluate((map, point) => map.project(point)!, coordinate);
      expect(actual[0]).toBeCloseTo(anchor[0]);
      expect(actual[1]).toBeCloseTo(anchor[1]);

      const clicked = await map.evaluateHandle((map) => {
        const result = { clicks: 0 };
        map.getContainer().addEventListener('click', () => { result.clicks++; });
        return result;
      });
      await probe.mouse.move(left + 150, top + 160);
      await probe.mouse.down({ button: 'right' });
      await probe.mouse.move(left + 195, top + 125, { steps: 5 });
      await probe.mouse.up({ button: 'right' });
      await expect.poll(async () => (await camera()).pitch).toBeGreaterThan(40);
      expect((await camera()).bearing).toBeGreaterThan(0);

      await probe.mouse.move(left + 160, top + 160);
      await probe.mouse.down();
      await probe.mouse.move(left + 205, top + 160, { steps: 5 });
      await probe.mouse.up();
      expect((await clicked.jsonValue()).clicks).toBe(0);
      const before = await camera();
      await probe.getByRole('button', { name: 'Playback' }).click();
      expect((await clicked.jsonValue()).clicks).toBe(1);
      expect(await camera()).toEqual(before);

      await map.evaluate((map) => map.setCamera({ pitch: 85 }));
      const tilted = await camera();
      await probe.mouse.move(left + 280, top + 4);
      await probe.mouse.wheel(0, -200);
      await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(tilted.zoom);
      expect((await camera()).longitude).toBe(tilted.longitude);
      expect((await camera()).latitude).toBe(tilted.latitude);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('supports cooperative wheel zoom and disables individual or all standalone gestures', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, {
        type: 'none', zoom: 9, cooperativeGestures: true, dragRotate: false, doubleClickZoom: false,
      });
      const camera = () => map.evaluate((map) => map.getCamera());
      await probe.evaluate(() => { document.body.style.height = '200vh'; });
      await probe.mouse.move(200, 150);
      await probe.mouse.wheel(0, 100);
      await expect.poll(() => probe.evaluate(() => scrollY)).toBeGreaterThan(0);
      expect((await camera()).zoom).toBe(9);
      await probe.evaluate(() => scrollTo(0, 0));
      await probe.keyboard.down('Control');
      await probe.mouse.wheel(0, -100);
      await probe.keyboard.up('Control');
      await expect.poll(async () => (await camera()).zoom).toBeCloseTo(9.2);
      await probe.mouse.dblclick(200, 150);
      expect((await camera()).zoom).toBeCloseTo(9.2);
      await probe.mouse.down({ button: 'right' });
      await probe.mouse.move(230, 110);
      await probe.mouse.up({ button: 'right' });
      expect((await camera()).bearing).toBe(0);
      expect((await camera()).pitch).toBe(0);

      const fixed = await runtime.openMap(probe, { type: 'none', zoom: 6, interactive: false });
      await probe.mouse.dblclick(200, 150);
      expect(await fixed.evaluate((map) => map.getZoom())).toBe(6);
      expect(await fixed.evaluate((map) => map.getContainer().style.touchAction)).toBe('');
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('observes rendered view changes and suspends standalone gestures until all releases', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 3 });
      const state = await map.evaluateHandle((map) => {
        const views: unknown[] = [];
        const unsubscribe = map.subscribeView(({ camera, projection, width, height, dpr }) => {
          views.push({ zoom: camera.zoom, projection, width, height, dpr, pixel: map.project([0, 0]) });
        });
        return { views, unsubscribe };
      });
      const views = () => state.evaluate(({ views }) => views);
      expect(await views()).toEqual([
        { zoom: 3, projection: 'mercator', width: 400, height: 300, dpr: 2, pixel: [200, 150] },
      ]);
      await probe.mouse.move(200, 150);
      await probe.mouse.down();
      const locks = await map.evaluateHandle((map) => [map.suspendGestures(), map.suspendGestures()]);
      await probe.mouse.move(260, 150);
      await probe.mouse.up();
      await locks.evaluate(([release]) => { release(); release(); });
      await probe.mouse.dblclick(200, 150);
      expect(await map.evaluate((map) => map.getCamera())).toMatchObject({ zoom: 3, longitude: 0, latitude: 0 });

      await map.evaluate(async (map) => {
        map.setCamera({ zoom: 4 });
        map.setProjection('globe');
        await map.exportImage();
        map.getContainer().style.width = '380px';
      });
      await expect.poll(async () => (await views()).length).toBe(4);
      expect((await views())[3]).toEqual({
        zoom: 4, projection: 'globe', width: 380, height: 300, dpr: 2, pixel: [190, 150],
      });
      await state.evaluate(({ unsubscribe }) => unsubscribe());
      await locks.evaluate(([, release]) => release());
      await probe.mouse.wheel(0, -100);
      await expect.poll(() => map.evaluate((map) => map.getZoom())).toBeGreaterThan(4);
      expect(await views()).toHaveLength(4);
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each([false, true])('handles standalone touch gestures with cooperativeGestures=%s', async (cooperativeGestures) => {
    const probe = await runtime.browser.newPage({ hasTouch: true, deviceScaleFactor: 2 });
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [7, 46], zoom: 10, cooperativeGestures });
      const session = await probe.context().newCDPSession(probe);
      const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: number[][] = []) =>
        session.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
      const camera = () => map.evaluate((map) => map.getCamera());
      if (cooperativeGestures) {
        await probe.evaluate(() => { document.body.style.height = '200vh'; });
        await touch('touchStart', [[208, 240]]);
        await touch('touchMove', [[208, 215]]);
        await touch('touchMove', [[208, 160]]);
        await touch('touchMove', [[208, 110]]);
        await expect.poll(() => probe.evaluate(() => scrollY)).toBeGreaterThan(0);
        await touch('touchEnd');
        expect((await camera()).latitude).toBe(46);
        await probe.evaluate(() => scrollTo(0, 0));
      }
      await touch('touchStart', [[148, 158], [268, 158]]);
      await touch('touchMove', [[118, 138], [298, 178]]);
      await touch('touchEnd');
      await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(10.5);
      const pinched = await camera();
      expect(pinched.bearing).toBeLessThan(-5);
      expect(pinched.pitch).toBe(0);

      if (cooperativeGestures) {
        await touch('touchStart', [[148, 180], [268, 180]]);
        await touch('touchMove', [[148, 135], [268, 135]]);
        await touch('touchEnd');
        await expect.poll(async () => (await camera()).latitude).not.toBe(pinched.latitude);
        expect((await camera()).pitch).toBe(0);
      }

      const pitchStart = [[148, 180], [268, 180]];
      const pitchEnd = [[148, 135], [268, 135]];
      if (cooperativeGestures) {
        pitchStart.push([208, 220]);
        pitchEnd.push([208, 175]);
      }
      await touch('touchStart', pitchStart);
      await touch('touchMove', pitchEnd);
      await touch('touchEnd');
      await expect.poll(async () => (await camera()).pitch).toBeGreaterThan(10);
      expect((await camera()).zoom).toBe(pinched.zoom);
      expect((await camera()).bearing).toBe(pinched.bearing);

      await probe.touchscreen.tap(208, 158);
      await probe.touchscreen.tap(208, 158);
      await expect.poll(async () => (await camera()).zoom).toBeCloseTo(pinched.zoom + 1);

      if (!cooperativeGestures) {
        const ids = await map.evaluateHandle((map) => {
          const ids: number[] = [];
          map.getContainer().addEventListener('pointerdown', (event) => ids.push(event.pointerId));
          return ids;
        });
        const beforeDrag = await camera();
        await touch('touchStart', [[148, 158]]);
        await touch('touchMove', [[158, 158]]);
        await expect.poll(async () => (await camera()).longitude).not.toBe(beforeDrag.longitude);
        const dragged = await camera();
        await touch('touchStart', [[158, 158], [268, 158]]);
        expect(await camera()).toEqual(dragged);
        await touch('touchMove', [[128, 158], [288, 158]]);
        await expect.poll(async () => (await camera()).zoom).toBeGreaterThan(dragged.zoom);
        const twoFinger = await camera();
        const [first, second] = await ids.jsonValue();
        await map.evaluate((map, second) => map.getContainer().dispatchEvent(
          new PointerEvent('pointerup', { pointerId: second, pointerType: 'touch' }),
        ), second);
        expect(await camera()).toEqual(twoFinger);
        await map.evaluate((map, first) => map.getContainer().dispatchEvent(
          new PointerEvent('pointermove', { pointerId: first, pointerType: 'touch', clientX: 138, clientY: 158 }),
        ), first);
        await expect.poll(async () => (await camera()).longitude).not.toBe(twoFinger.longitude);
        expect((await camera()).zoom).toBe(twoFinger.zoom);
        await touch('touchEnd');
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each([1, 2])('aligns a Cartesian floor image and overlays at DPR %i', async (dpr) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: dpr });
    try {
      const map = await runtime.openMap(probe, {
        type: 'cartesian', maxBounds: [[-1000, -1000], [1000, 1000]],
      });
      const initial = await map.evaluate(async (map) => {
        const image = document.createElement('canvas');
        image.width = 2048;
        image.height = 1024;
        const ctx = image.getContext('2d')!;
        ctx.fillStyle = '#202060';
        ctx.fillRect(0, 0, image.width, image.height / 2);
        ctx.fillStyle = '#602020';
        ctx.fillRect(0, image.height / 2, image.width, image.height / 2);

        map.fitBounds([[-480, -240], [480, 240]], { padding: 20 });
        await map.addLayer({
          id: 'image', type: 'bitmap', image: image.toDataURL(), bounds: [-480, -240, 480, 240],
        });
        const data = (geometry: Geometry) => ({ type: 'FeatureCollection' as const, features: [{ geometry }] });
        await map.addLayer({
          id: 'room', type: 'polygon', fill: '#00ff00', pickable: true,
          data: data({ type: 'Polygon', coordinates: [[[-240, 40], [-120, 40], [-120, 160], [-240, 160], [-240, 40]]] }),
        });
        await map.addLayer({
          id: 'route', type: 'line', stroke: '#ffff00', strokeWidth: 6, pickable: true,
          data: data({ type: 'LineString', coordinates: [[-300, -100], [300, -100]] }),
        });
        await map.addLayer({
          id: 'pin', type: 'point', fill: '#ff0000', radius: 8, pickable: true,
          onClick: () => { map.getContainer().dataset.clicked = 'pin'; },
          data: data({ type: 'Point', coordinates: [180, 100] }),
        });
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);

        const points = ([[300, 160], [300, -160], [-180, 100], [0, -100], [180, 100]] as [number, number][])
          .map((coordinates) => map.project(coordinates)!);
        return {
          projection: map.getProjection(), zoom: map.getZoom(), points,
          roundTrip: map.unproject(points[2]),
          hits: points.slice(2).map(([x, y]) => map.pick([x, y])?.layer.id),
        };
      });
      expect(initial.projection).toBe('cartesian');
      expect(initial.zoom).toBeLessThan(0);
      expect(initial.roundTrip![0]).toBeCloseTo(-180);
      expect(initial.roundTrip![1]).toBeCloseTo(100);
      expect(initial.hits).toEqual(['room', 'route', 'pin']);

      const canvas = probe.locator('canvas');
      const rendered = PNG.sync.read(await canvas.screenshot());
      const colors = initial.points.map(([x, y]) => {
        const offset = (Math.round(y * dpr) * rendered.width + Math.round(x * dpr)) * 4;
        return Array.from(rendered.data.subarray(offset, offset + 3));
      });
      expect(colors).toEqual([[32, 32, 96], [96, 32, 32], [0, 255, 0], [255, 255, 0], [255, 0, 0]]);

      const box = (await canvas.boundingBox())!;
      const at = initial.points[4].map(Math.round) as [number, number];
      await probe.mouse.click(box.x + at[0], box.y + at[1]);
      await expect.poll(() => probe.locator('#map').getAttribute('data-clicked')).toBe('pin');
      const before = await map.evaluate((map, at) => map.unproject(at), at);
      await probe.mouse.wheel(0, -120);
      await expect.poll(() => map.evaluate((map) => map.getZoom())).toBeGreaterThan(initial.zoom);
      const anchor = await map.evaluate((map, at) => map.unproject(at), at);
      expect(anchor![0]).toBeCloseTo(before![0]);
      expect(anchor![1]).toBeCloseTo(before![1]);

      await probe.mouse.down();
      await probe.mouse.move(box.x + at[0] + 25, box.y + at[1] + 15, { steps: 4 });
      await probe.mouse.up();
      const panned = await map.evaluate((map, coordinate) => map.project(coordinate), anchor!);
      expect(panned![0]).toBeCloseTo(at[0] + 25);
      expect(panned![1]).toBeCloseTo(at[1] + 15);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['cartesian', 'globe', 'none', 'default'] as const)('renders and resizes a %s map at DPR 2', async (type) => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 2 });
    try {
      const url = `${runtime.baseUrl}/camera-test`;
      await probe.route(url, (route) => route.fulfill({
        contentType: 'text/html',
        body: '<div id="map" style="width: 400px; height: 300px"></div>',
      }));
      await probe.goto(url);
      const l7 = await probe.evaluateHandle<typeof import('../../src')>(
        `import(${JSON.stringify(runtime.moduleUrl)})`,
      );
      const result = await probe.evaluate(async ({ type, l7 }) => {
        const { Map } = l7;
        const container = document.querySelector<HTMLDivElement>('#map')!;
        const center: [number, number] = type === 'cartesian' ? [500, 300] : [20, 10];
        const position: [number, number] = [center[0] + 20, center[1] + 10];
        const behind: [number, number] = [center[0] + 180, -center[1]];
        const map = new Map({ container, map: type === 'default' ? undefined : { type, center } });
        await map.ready;
        if (type === 'default') map.setCenter(center);
        const point = (coordinates: [number, number]) => ({
          type: 'FeatureCollection' as const,
          features: [{ geometry: { type: 'Point' as const, coordinates } }],
        });
        await map.addLayer({ id: 'front', type: 'point', data: point(center), fill: '#ff0000', radius: 10, pickable: true });
        if (type === 'globe') {
          await map.addLayer({ id: 'back', type: 'point', data: point(behind), fill: '#00ff00', radius: 10, pickable: true });
        }
        const frames = () => new Promise<void>((resolveFrame) => requestAnimationFrame(() => requestAnimationFrame(() => resolveFrame())));
        map.setCamera({ bearing: 27, pitch: 20, zoom: 0.5 });
        const roundTrip = map.unproject(map.project(position)!);
        const hidden = type === 'globe' ? map.project(behind) : null;
        map.fitBounds([
          [center[0] - 20, center[1] - 10], [center[0] + 20, center[1] + 10],
        ], { padding: 10 });
        const fitted = map.project(position)!;
        map.setCamera({ longitude: center[0], latitude: center[1], zoom: 0 });
        container.style.width = '500px';
        container.style.height = '360px';
        await frames();
        const canvas = container.querySelector('canvas')!;
        const afterResize = map.project(center)!;
        const pick = map.pick(afterResize)?.layer.id;
        const offGlobe = type === 'globe' ? map.unproject([0, 0]) : null;
        if (type === 'none' || type === 'default') {
          container.addEventListener('pointerup', () => {
            container.dataset.panLongitude = String(map.getCenter()[0]);
          }, { once: true });
          container.addEventListener('wheel', () => {
            container.dataset.navigationZoom = String(map.getZoom());
          }, { once: true });
        }
        return {
          coordinates: position, roundTrip, hidden, fitted, afterResize, pick, offGlobe, projection: map.getProjection(),
          size: [canvas.width, canvas.height],
        };
      }, { type, l7 });

      expect(result.projection).toBe(type === 'none' || type === 'default' ? 'mercator' : type);
      expect(result.roundTrip![0]).toBeCloseTo(result.coordinates[0]);
      expect(result.roundTrip![1]).toBeCloseTo(result.coordinates[1]);
      expect(result.hidden).toBeNull();
      expect(result.offGlobe).toBeNull();
      expect(result.fitted[0]).toBeLessThanOrEqual(390.5);
      expect(result.fitted[1]).toBeGreaterThanOrEqual(9.5);
      expect(result.size).toEqual([1000, 720]);
      expect(result.afterResize[0]).toBeCloseTo(250);
      expect(result.afterResize[1]).toBeCloseTo(180);
      expect(result.pick).toBe('front');

      const screenshot = PNG.sync.read(await probe.locator('canvas').screenshot({ scale: 'css' }));
      const center = (180 * screenshot.width + 250) * 4;
      expect(Array.from(screenshot.data.subarray(center, center + 3))).toEqual([255, 0, 0]);
      if (type === 'globe') {
        const surface = center + 50 * 4;
        expect(screenshot.data[surface + 2]).toBeGreaterThan(screenshot.data[surface]);
      }
      if (type === 'none' || type === 'default') {
        await probe.mouse.move(160, 120);
        await probe.mouse.down();
        await probe.mouse.move(220, 120, { steps: 3 });
        await probe.mouse.up();
        const container = probe.locator('#map');
        expect(Number(await container.getAttribute('data-pan-longitude') ?? 'NaN')).toBeLessThan(20);

        await probe.mouse.wheel(0, -120);
        await probe.waitForFunction(() => document.querySelector<HTMLElement>('#map')?.dataset.navigationZoom);
        expect(Number(await container.getAttribute('data-navigation-zoom'))).toBeGreaterThan(0);
      }
    } finally {
      await probe.close();
    }
  }, 30_000);

  test.each(['point', 'line', 'polygon', 'column'] as const)('clears and restores %s through empty GeoJSON', async (type) => {
    const map = await runtime.openMap(runtime.page, { type: 'cartesian' });
    try {
      const result = await map.evaluate(async (map, type) => {
        const geometries: Record<typeof type, Geometry> = {
          point: { type: 'Point', coordinates: [0, 0] },
          column: { type: 'Point', coordinates: [0, 0] },
          line: { type: 'LineString', coordinates: [[-20, 0], [20, 0]] },
          polygon: { type: 'Polygon', coordinates: [[[-12, -12], [12, -12], [12, 12], [-12, 12], [-12, -12]]] },
        };
        const data = {
          type: 'FeatureCollection' as const,
          features: [{ geometry: geometries[type], properties: { size: 10 } }],
        };
        const empty = { ...data, features: [] };
        const [x, y] = map.project([0, 0])!;
        const pixel = [x * devicePixelRatio, y * devicePixelRatio] as [number, number];
        const cssPixel = [x, y] as [number, number];
        const context = new OffscreenCanvas(1, 1).getContext('2d')!;
        const sample = async () => {
          const image = await createImageBitmap(await map.exportImage());
          context.clearRect(0, 0, 1, 1);
          context.drawImage(image, -pixel[0], -pixel[1]);
          image.close();
          return [context.getImageData(0, 0, 1, 1).data[3] > 0, map.pick(cssPixel)?.layer.id ?? null];
        };

        const config = { id: type, data: empty, pickable: true };
        await map.addLayer(type === 'point' ? {
          ...config, type, radius: { field: 'size', scale: { type: 'linear', range: [5, 15] } },
        } : { ...config, type });
        const initial = await sample();
        await map.setData(type, data);
        const filled = await sample();
        const cleared = await map.setData(type, empty);
        const sameId = map.getLayer(type) === cleared;
        const afterClear = await sample();
        await map.setData(type, data);
        return { initial, filled, sameId, afterClear, restored: await sample() };
      }, type);
      expect(result).toEqual({
        initial: [false, null], filled: [true, type], sameId: true,
        afterClear: [false, null], restored: [true, type],
      });
    } finally {
      await map.evaluate((map) => map.destroy());
    }
  }, 30_000);
});

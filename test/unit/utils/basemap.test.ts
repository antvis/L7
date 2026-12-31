import { describe, expect, it, vi } from 'vitest';
import {
  getBasemapContainer,
  isBaiduInstance,
  isBasemapInstance,
  isGaodeInstance,
  isGoogleInstance,
  isMapLibreInstance,
  isTencentInstance,
  isTiandituInstance,
} from '../../../src/utils/basemap';

const container = {} as HTMLElement;

// Minimal shapes: only the methods each guard checks for.
const maplibreLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getBearing: () => 0,
  getPitch: () => 0,
  getContainer: () => container,
  on: () => {},
  off: () => {},
});

const gaodeLike = () => ({
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getRotation: () => 0,
  getPitch: () => 0,
  getContainer: () => container,
  on: () => {},
  off: () => {},
});

// Tencent's shape is a superset of Gaode's, which is why the factory
// must check isTencentInstance before falling back to Gaode.
const tencentLike = () => ({
  ...gaodeLike(),
  projectToContainer: () => null,
  setCenter: () => {},
  setZoom: () => {},
  setRotation: () => {},
  setPitch: () => {},
});

const baiduLike = () => ({
  getContainer: () => container,
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  getHeading: () => 0,
  getTilt: () => 0,
  setCenter: () => {},
  setZoom: () => {},
  setHeading: () => {},
  setTilt: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
});

const googleLike = () => ({
  getDiv: () => container,
  getCenter: () => ({ lng: () => 0, lat: () => 0 }),
  getZoom: () => 3,
  getHeading: () => 0,
  getTilt: () => 0,
  moveCamera: () => {},
  addListener: () => ({ remove: () => {} }),
});

const tiandituLike = () => ({
  getContainer: () => container,
  getCode: () => 'EPSG:900913',
  getCenter: () => ({ lng: 0, lat: 0 }),
  getZoom: () => 3,
  centerAndZoom: () => {},
  checkResize: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
});

const omit = <T extends object>(shape: T, key: keyof T): object => {
  const copy = { ...shape };
  delete copy[key];
  return copy;
};

const guards = {
  maplibre: isMapLibreInstance,
  gaode: isGaodeInstance,
  tencent: isTencentInstance,
  baidu: isBaiduInstance,
  google: isGoogleInstance,
  tianditu: isTiandituInstance,
} as const;

type ProviderName = keyof typeof guards;

const shapes: Record<ProviderName, () => object> = {
  maplibre: maplibreLike,
  gaode: gaodeLike,
  tencent: tencentLike,
  baidu: baiduLike,
  google: googleLike,
  tianditu: tiandituLike,
};

describe('basemap shape guards', () => {
  it.each(Object.keys(shapes) as ProviderName[])(
    'recognizes the %s shape and accepts it as a basemap instance',
    (name) => {
      const instance = shapes[name]();
      expect(guards[name](instance)).toBe(true);
      expect(isBasemapInstance(instance)).toBe(true);
    },
  );

  it('does not cross-recognize other provider shapes', () => {
    // Tencent also satisfies the Gaode guard (superset shape); every
    // other provider/guard pair must stay exclusive.
    for (const [shapeName, makeShape] of Object.entries(shapes)) {
      for (const [guardName, guard] of Object.entries(guards)) {
        if (shapeName === guardName) continue;
        if (shapeName === 'tencent' && guardName === 'gaode') continue;
        expect(guard(makeShape()), `${shapeName} shape via ${guardName} guard`).toBe(false);
      }
    }
  });

  it('tencent shape also passes the gaode guard, so dispatch order matters', () => {
    expect(isTencentInstance(tencentLike())).toBe(true);
    expect(isGaodeInstance(tencentLike())).toBe(true);
    // Without the Tencent-only methods it falls back to plain Gaode.
    const withoutProjection = omit(tencentLike(), 'projectToContainer');
    expect(isTencentInstance(withoutProjection)).toBe(false);
    expect(isGaodeInstance(withoutProjection)).toBe(true);
  });

  it('rejects shapes missing a required method', () => {
    const maplibre = omit(maplibreLike(), 'getBearing');
    expect(isMapLibreInstance(maplibre)).toBe(false);

    const gaode = omit(gaodeLike(), 'getRotation');
    expect(isGaodeInstance(gaode)).toBe(false);

    const baidu = omit(baiduLike(), 'removeEventListener');
    expect(isBaiduInstance(baidu)).toBe(false);

    const google = omit(googleLike(), 'moveCamera');
    expect(isGoogleInstance(google)).toBe(false);

    const tianditu = omit(tiandituLike(), 'getCode');
    expect(isTiandituInstance(tianditu)).toBe(false);
  });

  it('rejects non-function method values', () => {
    expect(isGaodeInstance({ ...gaodeLike(), on: 'mapmove' })).toBe(false);
    expect(isMapLibreInstance({ ...maplibreLike(), getZoom: 3 })).toBe(false);
  });

  it('recognizes methods inherited from a class prototype', () => {
    class FakeGaodeMap {
      getCenter() { return { lng: 0, lat: 0 }; }
      getZoom() { return 3; }
      getRotation() { return 0; }
      getPitch() { return 0; }
      getContainer() { return container; }
      on() {}
      off() {}
    }
    expect(isGaodeInstance(new FakeGaodeMap())).toBe(true);
  });

  it('rejects null, primitives and plain objects', () => {
    for (const value of [null, undefined, 42, 'map', true, [], {}]) {
      expect(isBasemapInstance(value)).toBe(false);
    }
  });
});

describe('getBasemapContainer', () => {
  it('uses getDiv for google instances', () => {
    const getContainer = vi.fn(() => ({} as HTMLElement));
    const google = { ...googleLike(), getContainer };
    expect(getBasemapContainer(google)).toBe(container);
    expect(getContainer).not.toHaveBeenCalled();
  });

  it('uses getContainer for other providers', () => {
    expect(getBasemapContainer(gaodeLike())).toBe(container);
    expect(getBasemapContainer(baiduLike())).toBe(container);
    expect(getBasemapContainer(tiandituLike())).toBe(container);
  });
});

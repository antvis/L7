import { NullDevice } from '@luma.gl/core/test-utils';
import { afterEach, beforeEach, describe, expect, it, test, vi } from 'vitest';
import type { CameraProvider, GlobeLightingOptions, StandaloneBasemap } from '../../src/basemap';
import { WebGLRenderer, GlobeSurface } from '../../src/engine';
import { LineLayer } from '../../src/layer/line';
import type { FeatureCollection } from '../../src/source';
import { Map as L7Map, type MapOptions } from '../../src/map';
import { setupBrowserTests } from '../visual/utils';

class TestElement extends EventTarget {
  readonly style = { position: '', cssText: '', left: '', setProperty: vi.fn() };
  readonly dataset: Record<string, string> = {};
  readonly children: (TestElement | string)[] = [];
  className = '';
  hidden = false;
  disabled = false;
  textContent = '';
  href = '';
  readonly setAttribute = vi.fn();
  readonly hasAttribute = () => false;
  readonly removeAttribute = vi.fn();

  get childElementCount(): number {
    return this.children.filter((child) => child instanceof TestElement).length;
  }

  append(...children: (TestElement | string)[]): void {
    this.children.push(...children);
  }

  replaceChildren(...children: (TestElement | string)[]): void {
    this.children.splice(0, this.children.length, ...children);
  }

  readonly clientWidth = 400;
  readonly clientHeight = 300;
  width = 0;
  height = 0;
  readonly appendChild = vi.fn();
  readonly remove = vi.fn();
  readonly closest = () => null;
  readonly getBoundingClientRect = () => ({ left: 20, top: 10, width: 400, height: 300 });
}

const roads: FeatureCollection = {
  type: 'FeatureCollection',
  features: [{
    id: 'main-road', properties: { name: 'Main Road' },
    geometry: { type: 'LineString', coordinates: [[-10, 0], [10, 0]] },
  }],
};

describe('Map API', () => {
  let container: TestElement;
  let canvas: TestElement;
  let map: L7Map | undefined;

  beforeEach(() => {
    container = new TestElement();
    canvas = new TestElement();
    vi.stubGlobal('HTMLElement', TestElement);
    vi.stubGlobal('Element', TestElement);
    vi.stubGlobal('document', { createElement: () => canvas });
    vi.stubGlobal('getComputedStyle', () => ({ position: 'static' }));
    vi.stubGlobal('window', Object.assign(new EventTarget(), {
      devicePixelRatio: 2, matchMedia: () => new EventTarget(),
    }));
    vi.stubGlobal('ResizeObserver', vi.fn(function () {
      return { observe: vi.fn(), disconnect: vi.fn() };
    }));
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 1));
    vi.stubGlobal('cancelAnimationFrame', vi.fn());

    vi.spyOn(WebGLRenderer, 'create').mockImplementation(async () => {
      const device = new NullDevice({});
      const render: WebGLRenderer['render'] = (draw) => {
        const pass = device.beginRenderPass({});
        draw(pass);
        pass.end();
      };
      return { device, render } as unknown as WebGLRenderer;
    });
  });

  afterEach(() => {
    map?.destroy();
    map = undefined;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  function createMap(
    provider: 'none' | CameraProvider | StandaloneBasemap = 'none',
    tooltip?: MapOptions['tooltip'],
  ) {
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: provider === 'none' ? { type: 'none', center: [0, 0], zoom: 2, interactive: false } : provider,
      tooltip,
    });
    return map;
  }

  function dispatchMouse(
    type: 'click' | 'mousemove',
    [x, y]: [number, number] = [container.clientWidth / 2, container.clientHeight / 2],
  ) {
    const { left, top } = container.getBoundingClientRect();
    container.dispatchEvent(Object.assign(new Event(type), { clientX: left + x, clientY: top + y }));
  }

  it('初始化前排队添加图层，就绪后可替换数据并拾取，销毁后清理画布', async () => {
    const map = createMap();
    const pending = map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true });
    expect(map.pick([200, 150])).toBeNull();
    expect(map.project([0, 0])).toBeNull();
    expect(() => map.getCamera()).toThrow('[l7] Camera is not ready; await map.ready');

    expect(await pending).toBe(map.getLayer('roads'));
    expect(canvas).toMatchObject({ width: 800, height: 600 });
    expect(map.project([0, 0])).toEqual([200, 150]);
    expect(map.unproject([200, 150])).toEqual([expect.closeTo(0), expect.closeTo(0)]);
    expect(map.pick([200, 150])).toMatchObject({ featureId: 'main-road', properties: { name: 'Main Road' } });
    await map.setData('roads', { type: 'FeatureCollection', features: [] });
    expect(map.pick([200, 150])).toBeNull();
    expect(map.removeLayer('roads')).toBe(true);

    map.destroy();
    map.destroy();
    expect(canvas.remove).toHaveBeenCalledOnce();
    expect(map.unproject([200, 150])).toBeNull();
  });

  it('聚合图层拾取：单点返回自己的要素 ID，簇和单元格没有要素 ID', async () => {
    const stations: FeatureCollection = {
      type: 'FeatureCollection',
      features: [[-60, 0], [-60, 0], [-60, 0], [0, 0], [60, 0]].map((coordinates, index) => ({
        id: `station-${index}`, properties: { name: `Station ${index}` },
        geometry: { type: 'Point', coordinates },
      })),
    };
    const map = createMap();
    const pick = (longitude: number) => map.pick(map.project([longitude, 0])!);

    await map.addLayer({ id: 'cluster', type: 'cluster', data: stations, pickable: true });
    expect(pick(0)).toMatchObject({ featureId: 'station-3', properties: { name: 'Station 3', isCluster: false } });
    expect(pick(-60)).toMatchObject({ properties: { isCluster: true, pointCount: 3 } });
    expect(pick(-60)).not.toHaveProperty('featureId');
    map.removeLayer('cluster');

    for (const type of ['grid', 'hexagon'] as const) {
      await map.addLayer({ id: type, type, data: stations, pickable: true, cellSizeMeters: 500000 });
      expect(pick(-60)).toMatchObject({ properties: { count: 3 } });
      expect(pick(-60)).not.toHaveProperty('featureId');
      map.removeLayer(type);
    }
  });

  it('就绪后挂载 attribution，销毁时清理', async () => {
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: { type: 'none', center: [0, 0], zoom: 2, interactive: false },
      attribution: {
        entries: [
          { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
          { label: 'Imagery © NASA' },
        ],
      },
    });
    // 画布在构造时同步创建；此后创建的元素依次是控制层、样式表和 attribution 节点。
    const created: TestElement[] = [];
    vi.stubGlobal('document', {
      createElement: () => {
        const el = new TestElement();
        created.push(el);
        return el;
      },
    });
    await map.ready;

    const overlay = created.find((el) => el.className === 'l7-ui');
    const host = created.find((el) => el.className === 'l7-attribution');
    const toggle = created.find((el) => el.className === 'l7-attribution-toggle');
    const items = created.filter((el) => el.className === 'l7-attribution-item');
    expect(overlay).toBeDefined();
    expect(container.children).toContain(overlay);
    expect(items.find((el) => el.href === 'https://www.openstreetmap.org/copyright')).toBeDefined();
    expect(host!.children).toEqual([toggle, ...items]);
    expect(host!.style.left).toBe('100%');

    map.destroy();
    expect(host!.remove).toHaveBeenCalledOnce();
  });

  it('容器有边框时按画布位置拾取要素', async () => {
    const map = createMap();
    const onClick = vi.fn();
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, onClick });

    // 容器左边框 12px、上边框 10px，画布中心仍在视口 (220, 160)。
    vi.spyOn(container, 'getBoundingClientRect').mockReturnValue({ left: 8, top: 0, width: 412, height: 310 });
    dispatchMouse('click', [212, 160]);
    expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ featureId: 'main-road', pixel: [200, 150] }));
  });

  it('使用容器 CSS 像素拾取，隐藏悬停要素时发送一次离开事件', async () => {
    const map = createMap();
    const onHover = vi.fn();
    const onClick = vi.fn();
    const moveOrClick = (type: string) => container.dispatchEvent(Object.assign(new Event(type), { clientX: 220, clientY: 160 }));
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, onHover, onClick });
    await map.addLayer({ id: 'hidden-from-picking', type: 'line', data: roads, pickable: false });

    moveOrClick('mousemove');
    moveOrClick('mousemove');
    moveOrClick('click');
    expect(onHover).toHaveBeenCalledOnce();
    expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ featureId: 'main-road', pixel: [200, 150] }));
    map.setFeatureStates('roads', new Map([['main-road', { visible: false }]]));
    moveOrClick('mousemove');
    moveOrClick('click');
    expect(onHover).toHaveBeenCalledTimes(2);
    expect(onHover).toHaveBeenLastCalledWith(null);
    expect(onClick).toHaveBeenCalledOnce();
    map.setFeatureStates('roads', new Map([['main-road', null]]));
    expect(map.pick([200, 150])?.featureId).toBe('main-road');
    expect(() => map.setFeatureStates('missing', new Map())).toThrow('Layer not found or does not support feature state: missing');
  });

  it.each(['raster-tile', 'mvt', 'terrain-tile'] as const)('cartesian 视图添加 %s 图层时只警告一次', async (type) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: { type: 'cartesian', center: [0, 0], zoom: 0, interactive: false },
    });
    await map.addLayer({ id: 'roads', type: 'line', data: roads });
    expect(warn).not.toHaveBeenCalled();

    const tiles = '/tiles/{z}/{x}/{y}';
    const layer = type === 'mvt'
      ? await map.addLayer({ id: 'tiles', type: 'mvt', data: { tiles } })
      : type === 'raster-tile'
        ? await map.addLayer({ id: 'tiles', type: 'raster-tile', data: tiles })
        : await map.addLayer({ id: 'tiles', type: 'terrain-tile', data: tiles });
    expect(map.getLayer('tiles')).toBe(layer);
    expect(warn).toHaveBeenCalledWith(`[l7] ${type} layer "tiles" requires a geographic view; Cartesian views are not supported`);
    const updated = '/updated/{z}/{x}/{y}';
    if (type === 'mvt') await map.updateLayer('tiles', { data: { tiles: updated } });
    else await map.updateLayer('tiles', { data: updated });
    expect(warn).toHaveBeenCalledOnce();
  });

  it('does not warn when adding a geodetic raster-tile layer to a Cartesian view', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: { type: 'cartesian', center: [0, 0], zoom: 0, interactive: false },
    });
    await map.addLayer({ id: 'moon', type: 'raster-tile', data: '/tiles/{z}/{x}/{y}.jpg', tileScheme: 'geodetic' });
    expect(warn).not.toHaveBeenCalled();
  });

  it('经纬度视图添加瓦片图层时不警告', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const map = createMap();
    await map.addLayer({ id: 'tiles', type: 'raster-tile', data: '/tiles/{z}/{x}/{y}.png' });
    expect(warn).not.toHaveBeenCalled();
  });

  it('地图事件报告 CSS 像素和地图坐标，空白点击与连续移动也会派发', async () => {
    const onClick = vi.fn();
    const onPointerMove = vi.fn();
    const onHover = vi.fn();
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: { type: 'cartesian', center: [0, 0], zoom: 0, interactive: false },
      onClick,
      onPointerMove,
    });
    await map.addLayer({ id: 'roads', type: 'line', data: roads, onHover });
    const dispatch = (type: string, clientX: number, clientY: number) =>
      container.dispatchEvent(Object.assign(new Event(type), { clientX, clientY }));
    dispatch('mousemove', 220, 160);
    dispatch('mousemove', 221, 160);
    dispatch('click', 221, 160);

    expect(onHover).toHaveBeenCalledTimes(1);
    expect(onPointerMove).toHaveBeenCalledTimes(2);
    expect(onClick).toHaveBeenLastCalledWith(expect.objectContaining({
      pixel: [201, 150],
      coordinate: map.unproject([201, 150]),
      pickInfo: expect.objectContaining({ featureId: 'main-road', pixel: [201, 150] }),
    }));
    dispatch('click', 20, 10);
    expect(onClick).toHaveBeenLastCalledWith(expect.objectContaining({
      pixel: [0, 0], coordinate: map.unproject([0, 0]), pickInfo: null,
    }));
    map.destroy();
    dispatch('click', 20, 10);
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('仅配置 hover 时，高亮随相机移动刷新，不会被点击锁定', async () => {
    const map = createMap();
    const hover = { stroke: '#ffdd99' } as const;
    const layer = await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, hover });
    const highlights = vi.spyOn(layer, 'setFeatureHighlights');
    const highlighted = new Map([['main-road', hover]]);

    dispatchMouse('mousemove');
    dispatchMouse('mousemove');
    dispatchMouse('click');
    expect(highlights).toHaveBeenCalledExactlyOnceWith(highlighted);

    map.setCenter([70, 15]);
    await Promise.resolve();
    map.setCenter([0, 0]);
    await Promise.resolve();
    expect(highlights.mock.calls).toEqual([[highlighted], [new Map([['main-road', null]])], [highlighted]]);
  });

  it('仅配置 selection 时，点击选中，指针离开不清除选中', async () => {
    const map = createMap();
    const selection = { stroke: '#ffb347' } as const;
    const layer = await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, selection });
    const highlights = vi.spyOn(layer, 'setFeatureHighlights');

    dispatchMouse('mousemove');
    expect(highlights).not.toHaveBeenCalled();

    dispatchMouse('click');
    container.dispatchEvent(new Event('mouseleave'));
    expect(highlights).toHaveBeenCalledExactlyOnceWith(new Map([['main-road', selection]]));
  });

  it('图层高亮和地图提示复用拾取，单选可切换或清除', async () => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const map = createMap('none', ({ properties }) => String(properties?.name ?? ''));
    const onHover = vi.fn();
    const hover = { stroke: '#ffdd99' } as const;
    const selection = { stroke: '#ffb347' } as const;
    const layer = await map.addLayer({
      id: 'roads', type: 'line', pickable: true, onHover, hover, selection,
      data: { type: 'FeatureCollection', features: [
        ...roads.features,
        { id: 'second-road', properties: { name: 'Second Road' }, geometry: { type: 'LineString', coordinates: [[-10, 10], [10, 10]] } },
      ] },
    });
    const update = vi.spyOn(layer, 'setFeatureHighlights');
    const mouse = (type: 'click' | 'mousemove', coordinate: [number, number]) => dispatchMouse(type, map.project(coordinate)!);

    mouse('mousemove', [0, 0]);
    const [overlay] = container.children as TestElement[];
    const popup = (overlay.children as TestElement[]).find((element) => element.className === 'l7-popup')!;
    const [content] = popup.children as TestElement[];
    expect(popup.hidden).toBe(false);
    expect(content.children).toEqual(['Main Road']);
    expect(popup.style).toHaveProperty('pointerEvents', 'none');
    expect(update).toHaveBeenLastCalledWith(new Map([['main-road', hover]]));
    mouse('mousemove', [0, 10]);
    expect(content.children).toEqual(['Second Road']);
    expect(update).toHaveBeenLastCalledWith(new Map([['main-road', null], ['second-road', hover]]));
    container.dispatchEvent(new Event('mouseleave'));
    expect(popup.hidden).toBe(true);
    expect(onHover).toHaveBeenLastCalledWith(null);
    expect(update).toHaveBeenLastCalledWith(new Map([['second-road', null]]));

    mouse('click', [0, 0]);
    expect(update).toHaveBeenLastCalledWith(new Map([['main-road', selection]]));
    const selectionCalls = update.mock.calls.length;
    mouse('mousemove', [0, 0]);
    expect(update).toHaveBeenCalledTimes(selectionCalls);
    mouse('mousemove', [0, 10]);
    expect(update).toHaveBeenLastCalledWith(new Map([['second-road', hover]]));
    container.dispatchEvent(new Event('mouseleave'));
    expect(update).toHaveBeenLastCalledWith(new Map([['second-road', null]]));
    mouse('click', [0, 10]);
    expect(update).toHaveBeenLastCalledWith(new Map([['main-road', null], ['second-road', selection]]));
    mouse('click', [0, 10]);
    expect(update).toHaveBeenLastCalledWith(new Map([['second-road', null]]));
    mouse('click', [0, 0]);
    mouse('click', [0, -10]);
    expect(update).toHaveBeenLastCalledWith(new Map([['main-road', null]]));
    mouse('mousemove', [0, 0]);
    map.setFeatureStates('roads', new Map([['main-road', { visible: false }]]));
    expect(popup.hidden).toBe(true);
    const position = map.project([0, 0])!;
    expect(map.pick(position)).toBeNull();
    map.setFeatureStates('roads', new Map([['main-road', null]]));
    mouse('mousemove', [0, 0]);
    expect(popup.hidden).toBe(false);
    expect(map.removeLayer('roads')).toBe(true);
    expect(popup.hidden).toBe(true);
    expect(popup.remove).not.toHaveBeenCalled();
    map.destroy();
    expect(popup.remove).toHaveBeenCalledOnce();
  });

  it('数据替换后仅恢复稳定 ID 的选中状态', async () => {
    const map = createMap();
    const selection = { stroke: '#ffb347' } as const;
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, selection });
    dispatchMouse('click');
    const highlights = vi.spyOn(LineLayer.prototype, 'setFeatureHighlights');

    const replacement = await map.setData('roads', {
      type: 'FeatureCollection', features: [{ ...roads.features[0], properties: { name: 'Updated road' } }],
    });
    expect(highlights).toHaveBeenCalledOnce();
    expect(highlights.mock.contexts[0]).toBe(replacement);
    expect(highlights).toHaveBeenLastCalledWith(new Map([['main-road', selection]]));

    await map.setData('roads', { type: 'FeatureCollection', features: [] });
    await map.setData('roads', roads);
    expect(highlights).toHaveBeenCalledOnce();
    await map.setData('roads', { type: 'FeatureCollection', features: [{ ...roads.features[0], id: undefined }] });
    dispatchMouse('click');
    expect(highlights).toHaveBeenLastCalledWith(new Map([[0, selection]]));
    highlights.mockClear();
    await map.setData('roads', { type: 'FeatureCollection', features: [{ ...roads.features[0], id: 0 }] });
    expect(highlights).not.toHaveBeenCalled();
  });

  it('更新选择样式后保留选中，关闭拾取后清除选中', async () => {
    const map = createMap();
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, selection: { stroke: '#ffb347' } });
    dispatchMouse('click');
    const highlights = vi.spyOn(LineLayer.prototype, 'setFeatureHighlights');
    const selection = { stroke: '#abcdef' } as const;
    const replacement = await map.updateLayer('roads', { selection });
    expect(highlights.mock.contexts[0]).toBe(replacement);
    expect(highlights).toHaveBeenCalledExactlyOnceWith(new Map([['main-road', selection]]));

    highlights.mockClear();
    await map.updateLayer('roads', { pickable: false });
    expect(map.pick([200, 150])).toBeNull();
    dispatchMouse('click');
    await map.updateLayer('roads', { pickable: true });
    expect(highlights).not.toHaveBeenCalled();
    dispatchMouse('click');
    expect(highlights).toHaveBeenCalledExactlyOnceWith(new Map([['main-road', selection]]));
  });

  it('提示复用同一个 Popup，可用于无高亮支持的图层且不启用拾取', async () => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const tooltip = vi.fn<NonNullable<MapOptions['tooltip']>>(({ properties }) => String(properties?.name ?? ''));
    const map = createMap('none', tooltip);
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true });
    await map.addLayer({ id: 'unpickable', type: 'line', data: roads, pickable: false });
    await map.addLayer({
      id: 'custom', visible: true, pickable: true,
      build: vi.fn(), draw: vi.fn(), destroy: vi.fn(), pick: ([, y]) => y < 250 ? 0 : null,
      getFeatureProperties: () => ({ name: 'Custom' }),
    });

    const move = (clientY: number) => container.dispatchEvent(Object.assign(new Event('mousemove'), { clientX: 220, clientY }));
    move(250);
    expect(tooltip).not.toHaveBeenCalled();
    move(160);
    const [overlay] = container.children as TestElement[];
    const popups = () => (overlay.children as TestElement[]).filter((element) => element.className === 'l7-popup');
    const [popup] = popups();
    const [content] = popup.children as TestElement[];
    expect(content.children).toEqual(['Main Road']);
    expect(tooltip).toHaveBeenLastCalledWith(expect.objectContaining({ layer: map.getLayer('roads') }));
    move(100);
    expect(content.children).toEqual(['Custom']);
    expect(popups()).toEqual([popup]);
    tooltip.mockReturnValueOnce(null);
    move(160);
    expect(popup.hidden).toBe(true);
  });

  it('更新同一要素的提示位置，并在提示回调返回空文本时隐藏', async () => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const tooltip = vi.fn(() => 'Main Road');
    const map = createMap('none', tooltip);
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true });
    const move = (clientX: number) => container.dispatchEvent(Object.assign(new Event('mousemove'), {
      clientX, clientY: 160,
    }));

    move(220);
    const [overlay] = container.children as TestElement[];
    const popup = (overlay.children as TestElement[]).find((element) => element.className === 'l7-popup')!;
    const [content] = popup.children as TestElement[];
    const replaceChildren = vi.spyOn(content, 'replaceChildren');
    expect(popup.hidden).toBe(false);
    expect(tooltip).toHaveBeenCalledWith(expect.objectContaining({ featureId: 'main-road' }));
    const originalLeft = Reflect.get(popup.style, 'left');
    move(224);
    expect(Reflect.get(popup.style, 'left')).not.toBe(originalLeft);
    move(224);
    expect(replaceChildren).not.toHaveBeenCalled();
    tooltip.mockReturnValue('');
    move(224);
    expect(popup.hidden).toBe(true);
  });

  it('指针静止时重新计算相机移动后的悬停命中', async () => {
    const map = createMap();
    const onHover = vi.fn();
    await map.addLayer({ id: 'roads', type: 'line', data: roads, onHover });
    dispatchMouse('mousemove');
    map.setCenter([70, 15]);
    await Promise.resolve();
    expect(onHover.mock.calls.map(([info]) => info?.featureId ?? null)).toEqual(['main-road', null]);

    map.setCenter([0, 0]);
    await Promise.resolve();
    expect(onHover).toHaveBeenLastCalledWith(expect.objectContaining({ featureId: 'main-road' }));

    container.dispatchEvent(new Event('mouseleave'));
    map.setCenter([0, 0]);
    await Promise.resolve();
    expect(onHover.mock.calls.map(([info]) => info?.featureId ?? null)).toEqual(['main-road', null, 'main-road', null]);
  });

  it('使用外部只读相机并在销毁时只注销订阅', async () => {
    const provider = {
      getCameraState: () => ({ longitude: 15, latitude: 30, zoom: 3, bearing: 0, pitch: 0 }),
      onCameraChange: vi.fn(), offCameraChange: vi.fn(), destroy: vi.fn(),
    } satisfies CameraProvider;
    const map = createMap(provider);
    await map.ready;
    expect(map.getCenter()).toEqual([15, 30]);
    expect(map.canSetCamera()).toBe(false);
    expect(() => map.setZoom(5)).toThrow('Camera provider does not support camera updates');
    expect(() => map.setProjection('globe')).toThrow('setProjection requires a built-in geographic view');
    map.destroy();
    expect(provider.offCameraChange).toHaveBeenCalledWith(provider.onCameraChange.mock.calls[0][0]);
    expect(provider.destroy).not.toHaveBeenCalled();
  });

  it.each(['inside', 'outside'] as const)('拾取遵守 %s 遮罩，并回退到未被遮罩的下层', async (maskMode) => {
    const map = createMap();
    const data: FeatureCollection = {
      type: 'FeatureCollection',
      features: [{ geometry: { type: 'Polygon', coordinates: [[[-5, -4], [5, -4], [5, 4], [-5, 4], [-5, -4]]] } }],
    };
    await map.addLayer({ id: 'lower', type: 'line', data: roads, pickable: true });
    await map.addLayer({ id: 'upper', type: 'line', data: roads, pickable: true });
    await map.addLayer({ id: 'mask', type: 'mask', data, targetLayerIds: ['upper'], clipMode: maskMode });

    const pickAt = (coordinates: [number, number]) => {
      const [x, y] = map.project(coordinates)!;
      return map.pick([x, y]);
    };
    map.setZoom(3);
    const inside = pickAt([0, 0]);
    const outside = pickAt([8, 0]);
    expect(inside?.layer.id).toBe(maskMode === 'inside' ? 'upper' : 'lower');
    expect(outside?.layer.id).toBe(maskMode === 'inside' ? 'lower' : 'upper');
  });

  it('内置和自定义控件可以更新，旧按钮事件在替换后释放', async () => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const map = createMap();
    const control = await map.addComponent({ id: 'toolbar', type: 'control' });
    const [overlay] = container.children as TestElement[];
    const [, host] = overlay.children as TestElement[];
    const [toolbar] = host.children as TestElement[];
    const [group] = toolbar.children as TestElement[];
    const [zoomIn, zoomOut] = group.children as TestElement[];
    expect(host.hidden).toBe(false);
    zoomIn.dispatchEvent(new Event('click'));
    expect(map.getZoom()).toBe(3);
    zoomOut.dispatchEvent(new Event('click'));
    expect(map.getZoom()).toBe(2);

    const custom = vi.fn();
    const icon = new TestElement();
    await map.updateComponent('toolbar', {
      position: 'left', offsetX: 7, offsetY: 8,
      buttons: [[], ['reset-view', { id: 'custom', label: '定位', icon: icon as unknown as HTMLElement, onClick: custom }]],
    });
    expect(toolbar.childElementCount).toBe(1);
    expect(host.dataset.direction).toBe('vertical');
    expect(host.style).toMatchObject({ left: '0%', top: '50%' });
    zoomIn.dispatchEvent(new Event('click'));
    expect(map.getZoom()).toBe(2);
    const [updatedGroup] = toolbar.children as TestElement[];
    const [reset, action] = updatedGroup.children as TestElement[];
    map.setZoom(4);
    reset.dispatchEvent(new Event('click'));
    expect(map.getZoom()).toBe(2);
    action.dispatchEvent(new Event('click'));
    expect(custom).toHaveBeenCalledWith({ map, event: expect.any(Event) });

    await map.updateComponent('toolbar', { visible: false });
    expect(host.hidden).toBe(true);
    await map.updateComponent('toolbar', { visible: true, buttons: [] });
    expect(host.hidden).toBe(true);
    expect(map.getComponent('toolbar')).toBe(control);
    expect(map.removeComponent('toolbar')).toBe(true);
    expect(host.remove).toHaveBeenCalledOnce();
    expect(map.removeComponent('toolbar')).toBe(false);
    await expect(map.updateComponent('toolbar', { visible: true })).rejects.toThrow('Component not found: toolbar');
  });

  it.each([
    { initial: undefined, expected: [0, 0] },
    { initial: [15, -10] as const, expected: [15, -10] },
  ])('resets the globe offset to $expected', async ({ initial, expected }) => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const map = createMap({ type: 'globe', center: [0, 0], globeOffset: initial, interactive: false });
    await map.addComponent({ id: 'toolbar', type: 'control', buttons: ['reset-view'] });
    const [overlay] = container.children as TestElement[];
    const [, host] = overlay.children as TestElement[];
    const [toolbar] = host.children as TestElement[];
    const [group] = toolbar.children as TestElement[];
    const [reset] = group.children as TestElement[];

    map.setCamera({ zoom: 4, globeOffset: [60, 20] });
    expect(map.project([0, 0])).toEqual([260, 170]);
    reset.dispatchEvent(new Event('click'));

    expect(map.getCamera()).toMatchObject({ zoom: 0, globeOffset: expected });
    const [x, y] = map.project([0, 0])!;
    expect(x).toBeCloseTo(200 + expected[0]);
    expect(y).toBeCloseTo(150 + expected[1]);
  });

  it('球面相机变化刷新弹窗，比例尺隐藏无法测量的范围', async () => {
    vi.stubGlobal('document', { createElement: (tag: string) => tag === 'canvas' ? canvas : new TestElement() });
    const map = createMap();
    await map.addComponent({ id: 'scale', type: 'scale' });
    const popup = await map.addComponent({ id: 'popup', type: 'popup', coordinates: [0, 0], content: '城市' });
    const [overlay] = container.children as TestElement[];
    const [, scale, host] = overlay.children as TestElement[];
    const [label] = scale.children as TestElement[];
    const [content, close] = host.children as TestElement[];
    expect(host.hidden).toBe(false);
    expect(label.textContent).toMatch(/ km$/);
    expect(content.children).toEqual(['城市']);

    map.setProjection('globe');
    map.setCenter([180, 0]);
    expect(host.hidden).toBe(true);
    map.setCenter([0, 0]);
    expect(host.hidden).toBe(false);
    close.dispatchEvent(new Event('click'));
    expect(popup.options.visible).toBe(false);
    const custom = new TestElement();
    await map.updateComponent('popup', { content: custom as unknown as HTMLElement, visible: true, closeButton: false, offsetX: 10, offsetY: -5 });
    expect(close.hidden).toBe(true);
    expect(content.children).toEqual([custom]);
    expect(host.style).toMatchObject({ left: '210px', top: '145px' });

    await map.updateComponent('scale', { position: 'right', unit: 'imperial', offsetX: -10, offsetY: 5 });
    expect(scale.dataset.side).toBe('right');
    expect(label.textContent).toMatch(/ mi$/);
    await map.updateComponent('scale', { maxWidth: 0 });
    expect(scale.hidden).toBe(true);
    await expect(map.addComponent({ id: 'scale', type: 'scale' })).rejects.toThrow('Duplicate component.id: scale');
    map.destroy();
    close.dispatchEvent(new Event('click'));
    expect(popup.options.visible).toBe(true);
    expect(overlay.remove).toHaveBeenCalledOnce();
    await expect(map.addComponent({ id: 'scale', type: 'scale' })).rejects.toThrow('Cannot add a component to a destroyed map');
  });

  it('切换内置球面投影后保留相机，隐藏球背坐标', async () => {
    const map = createMap();
    expect(() => map.getProjection()).toThrow('Viewport is not ready; await map.ready');
    await map.ready;
    expect(map.getProjection()).toBe('mercator');
    map.setZoom(0);
    map.setProjection('globe');
    expect(map.getProjection()).toBe('globe');
    expect(map.getCamera()).toMatchObject({ longitude: 0, latitude: 0, zoom: 0 });
    expect(map.project([180, 0])).toBeNull();
    expect(map.unproject([0, 0])).toBeNull();
    await map.addLayer({
      id: 'center', type: 'point', pickable: true,
      data: { type: 'FeatureCollection', features: [{ id: 'center', geometry: { type: 'Point', coordinates: [0, 0] } }] },
    });
    expect(map.pick([200, 150])).toMatchObject({
      coordinate: [expect.closeTo(0), expect.closeTo(0)], pixel: [200, 150],
    });
    map.setFeatureStates('center', new Map([['center', { visible: false }]]));
    map.setProjection('mercator');
    expect(map.pick([200, 150])).toBeNull();
    map.setFeatureStates('center', new Map([['center', null]]));
    expect(map.pick([200, 150])?.featureId).toBe('center');
    expect(map.getProjection()).toBe('mercator');
  });

  it('球面光照配置初始化读取，setLighting 更新并转发到球面渲染器', async () => {
    const initial: GlobeLightingOptions = { sun: [90, 0], ambient: 0.06, softness: 0.12 };
    const map = createMap({ type: 'globe', center: [0, 0], lighting: initial });
    await map.ready;
    expect(map.getLighting()).toEqual(initial);
    map.setZoom(0);

    const forward = vi.spyOn(GlobeSurface.prototype, 'setLighting');
    const updated: GlobeLightingOptions = { sun: [-90, 45] };
    map.setLighting(updated);
    expect(map.getLighting()).toBe(updated);
    expect(forward).toHaveBeenCalledWith(updated);

    map.setLighting(null);
    expect(map.getLighting()).toBeNull();
    expect(forward).toHaveBeenLastCalledWith(null);
  });

  it.each([undefined, { type: 'globe' }, { type: 'cartesian' }] as const)(
    'limits the built-in camera (%j)', async (input) => {
      const current = map = new L7Map({
        container: container as unknown as HTMLElement,
        map: input,
        minZoom: 4, maxZoom: 6, maxBounds: [[10, 20], [30, 40]],
      });
      await current.ready;
      expect(current.getCenter()).toEqual([10, 20]);
      expect(current.getZoom()).toBe(4);
      current.setCamera({ longitude: 50, latitude: 60, zoom: 8 });
      expect(current.getCenter()).toEqual([30, 40]);
      expect(current.getZoom()).toBe(6);
      if (input?.type !== 'cartesian') {
        await current.flyTo({ longitude: 0, latitude: 60, zoom: 1, projection: 'globe', duration: 0 });
        expect(current.getCenter()).toEqual([10, 40]);
        expect(current.getZoom()).toBe(4);
      }
    },
  );

  it('flies a ready map through a blended viewport to its target projection', async () => {
    const map = createMap();
    expect(() => map.flyTo({ zoom: 6 })).toThrow('flyTo requires a ready built-in geographic view');
    await map.ready;
    const frames = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', frames);
    const now = vi.spyOn(performance, 'now').mockReturnValue(100);

    try {
      const flight = map.flyTo({ longitude: 30, latitude: 15, zoom: 6, projection: 'globe', duration: 64 });
      frames.mock.lastCall![0](132);
      expect(map.getProjection()).toBe('globe');
      const [longitude, latitude] = map.getCenter();
      expect(longitude).toBeGreaterThan(0);
      expect(longitude).toBeLessThan(30);
      expect(map.project([longitude, latitude])).not.toBeNull();

      frames.mock.lastCall![0](164);
      await expect(flight).resolves.toBe(true);
      expect(map.getProjection()).toBe('globe');
      expect(map.getCenter()).toEqual([30, 15]);
      expect(map.getZoom()).toBe(6);

      const listener = vi.fn(() => map.project([31, 16]));
      const unsubscribe = map.subscribeView(listener);
      const returnFlight = map.flyTo({ projection: 'mercator', duration: 64 });
      frames.mock.lastCall![0](148);
      const camera = map.getCamera();
      const blended = listener.mock.results.at(-1)?.value;
      expect(blended).not.toBeNull();

      map.setProjection('globe');
      await expect(returnFlight).resolves.toBe(false);
      expect(map.getCamera()).toEqual(camera);
      expect(listener).toHaveBeenCalledTimes(3);
      expect(listener.mock.results.at(-1)?.value).not.toEqual(blended);
      unsubscribe();
    } finally {
      now.mockRestore();
    }
  });

  it('使用外部底图容器，重绘后读取底图画布，销毁时取消订阅', async () => {
    const baseCanvas = Object.assign(new TestElement(), { width: 400, height: 300 });
    const basemap = {
      getCenter: () => ({ lng: 15, lat: 20 }), getZoom: () => 2,
      getBearing: () => 0, getPitch: () => 0, getContainer: () => container as unknown as HTMLElement,
      getCanvas: vi.fn(() => baseCanvas as unknown as HTMLCanvasElement), redraw: vi.fn(), on: vi.fn(), off: vi.fn(),
    };
    map = new L7Map({ map: basemap });
    await map.ready;
    expect(map.instance).toBe(basemap);
    expect(map.getContainer()).toBe(container);
    expect(() => map?.setBearing(10)).toThrow('Basemap does not support camera updates');
    const onMove = basemap.on.mock.calls[0][1];
    expect(() => onMove()).not.toThrow();

    baseCanvas.width = 0;
    await expect(map.exportImage()).rejects.toThrow('Cannot export an image without the basemap canvas');
    expect(basemap.redraw).toHaveBeenCalledBefore(basemap.getCanvas);
    map.destroy();
    expect(basemap.off.mock.calls).toEqual(basemap.on.mock.calls);
  });

  it('对不发送相机事件的 provider 主动刷新，并保留边距适配范围', async () => {
    const camera = { longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 };
    const provider = {
      getCameraState: () => ({ ...camera }),
      setCameraState: vi.fn((patch) => { Object.assign(camera, patch); }),
      onCameraChange: vi.fn(), offCameraChange: vi.fn(),
    } satisfies CameraProvider;
    const map = createMap(provider);
    expect(() => map.fitBounds([[-2, -2], [2, 2]])).toThrow('Viewport is not ready; await map.ready');
    await map.ready;
    map.setCenter([120, 20]);
    expect(map.project([120, 20])).toEqual([expect.closeTo(200), expect.closeTo(150)]);
    map.setBearing(12);
    map.setPitch(15);
    expect(map.getBearing()).toBe(12);
    expect(map.getPitch()).toBe(15);
    map.fitBounds([[110, 15], [130, 25]], { padding: 20 });
    expect(map.getCenter()[0]).toBeCloseTo(120);
    expect(provider.setCameraState).toHaveBeenCalledTimes(4);
  });

  it('refreshes the Cartesian viewport when the clipping range changes', async () => {
    const map = createMap({ type: 'cartesian', center: [0, 0], pitch: 30, interactive: false });
    expect(() => map.resetCameraClippingRange([[-20, -30, 0], [20, 30, 3]]))
      .toThrow('Viewport is not ready; await map.ready');
    await map.ready;

    const listener = vi.fn();
    map.subscribeView(listener);
    const center = map.project([0, 0]);
    map.resetCameraClippingRange([[-20, -30, 0], [20, 30, 3]]);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(map.project([0, 0])).toEqual(center);

    expect(() => map.resetCameraClippingRange([[-20, -30, 3], [20, 30, 0]]))
      .toThrow('Clipping bounds must contain ordered, finite XYZ coordinates');
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('rejects resetting the clipping range in a geographic view', async () => {
    const map = createMap();
    await map.ready;

    expect(() => map.resetCameraClippingRange([[-20, -30, 0], [20, 30, 3]]))
      .toThrow('resetCameraClippingRange requires a built-in Cartesian view');
  });

  it('fitBounds 带 duration 时平滑飞行到与瞬时适配相同的目标相机', async () => {
    const map = createMap();
    await map.ready;
    // 先用瞬时适配记录目标相机
    map.fitBounds([[110, 15], [130, 25]], { padding: [40, 20, 10, 20] });
    const target = { center: map.getCenter(), zoom: map.getZoom() };
    // 移到别处，再带动画飞回
    map.setCenter([30, 0]);
    map.setZoom(6);
    map.setBearing(30);

    const frames = vi.fn<typeof requestAnimationFrame>().mockReturnValue(1);
    vi.stubGlobal('requestAnimationFrame', frames);
    const now = vi.spyOn(performance, 'now').mockReturnValue(100);
    try {
      const flight = map.fitBounds([[110, 15], [130, 25]], { padding: [40, 20, 10], duration: 64 });
      expect(flight).toBeInstanceOf(Promise);
      frames.mock.lastCall![0](132);
      // 中途：相机在飞行中，尚未到达
      expect(map.getZoom()).not.toBe(target.zoom);
      frames.mock.lastCall![0](164);
      await expect(flight).resolves.toBe(true);
      expect(map.getCenter()).toEqual(target.center);
      expect(map.getZoom()).toBe(target.zoom);
      expect(map.getBearing()).toBe(0);
    } finally {
      now.mockRestore();
    }
  });

  it('缩放越过图层范围时清除悬停，鼠标离开后重新进入可拾取', async () => {
    const map = createMap();
    const onHover = vi.fn();
    await map.addLayer({ id: 'roads', type: 'line', data: roads, pickable: true, onHover, maxVisibleZoom: 2 });
    const move = () => container.dispatchEvent(Object.assign(new Event('mousemove'), { clientX: 220, clientY: 160 }));
    move();
    expect(onHover).toHaveBeenLastCalledWith(expect.objectContaining({ featureId: 'main-road' }));
    map.setZoom(3);
    expect(onHover).toHaveBeenLastCalledWith(null);
    expect(map.pick([200, 150])).toBeNull();
    map.setZoom(2);
    move();
    container.dispatchEvent(new Event('mouseleave'));
    expect(onHover).toHaveBeenCalledTimes(4);
    expect(onHover).toHaveBeenLastCalledWith(null);
  });

  it('removes a view subscription that throws during initial delivery', async () => {
    const map = createMap();
    await map.ready;
    const listener = vi.fn(() => { throw new Error('listener failed'); });

    expect(() => map.subscribeView(listener)).toThrow('listener failed');
    map.setZoom(4);
    expect(listener).toHaveBeenCalledOnce();
  });

  it('resumes built-in zoom only after all gesture suspensions are released', async () => {
    map = new L7Map({
      container: container as unknown as HTMLElement,
      map: { type: 'none', center: [0, 0], zoom: 2 },
    });
    expect(() => map!.suspendGestures()()).not.toThrow();
    await map.ready;
    const releaseFirst = map.suspendGestures();
    const releaseSecond = map.suspendGestures();
    const zoom = () => container.dispatchEvent(Object.assign(
      new Event('dblclick', { cancelable: true }), { clientX: 220, clientY: 160 },
    ));
    zoom();
    expect(map.getZoom()).toBe(2);
    releaseFirst();
    releaseFirst();
    zoom();
    expect(map.getZoom()).toBe(2);
    releaseSecond();
    zoom();
    expect(map.getZoom()).toBe(3);
  });

  it('publishes the current view, deduplicates unchanged views and stops after unsubscribe', async () => {
    const map = createMap();
    const listener = vi.fn();
    expect(() => map.subscribeView(listener)).toThrow('Viewport is not ready; await map.ready');
    expect(() => map.getViewport()).toThrow('Viewport is not ready; await map.ready');
    await map.ready;
    const viewport = map.getViewport();
    expect(viewport).toMatchObject({ width: 800, height: 600, dpr: 2 });
    const [x, y] = map.project(map.getCenter())!;
    expect(viewport.project(map.getCenter())).toEqual([2 * x, 2 * y]);
    expect(listener).not.toHaveBeenCalled();
    const unsubscribe = map.subscribeView(listener);
    expect(listener).toHaveBeenLastCalledWith(expect.objectContaining({
      projection: 'mercator', width: 400, height: 300, dpr: 2,
      camera: expect.objectContaining({ zoom: 2 }),
    }));
    map.setZoom(2);
    expect(listener).toHaveBeenCalledOnce();
    map.setZoom(3);
    expect(listener).toHaveBeenCalledTimes(2);
    expect(map.getViewport()).not.toBe(viewport);
    unsubscribe();
    map.setZoom(4);
    expect(listener).toHaveBeenCalledTimes(2);
    const nextListener = vi.fn();
    map.subscribeView(nextListener);
    expect(nextListener).toHaveBeenCalledWith(expect.objectContaining({ camera: expect.objectContaining({ zoom: 4 }) }));
  });

  it('就绪前销毁地图，已排队的图层会拒绝且不挂载画布', async () => {
    const map = createMap();
    const rejected = expect(map.addLayer({ id: 'roads', type: 'line', data: roads })).rejects.toThrow('Cannot add a layer to a destroyed map');

    map.destroy();
    await map.ready;
    await rejected;
    expect(container.appendChild).not.toHaveBeenCalled();
    expect(WebGLRenderer.create).not.toHaveBeenCalled();
    expect(map.getLayer('roads')).toBeUndefined();
  });

  it('创建渲染器期间销毁地图，释放随后返回的 GPU 设备', async () => {
    let finish!: (renderer: WebGLRenderer) => void;
    vi.mocked(WebGLRenderer.create).mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    const map = createMap();
    await Promise.resolve();
    expect(WebGLRenderer.create).toHaveBeenCalledOnce();
    expect(container.appendChild).toHaveBeenCalledWith(canvas);

    map.destroy();
    const render = vi.fn();
    const device = new NullDevice({});
    const destroy = vi.spyOn(device, 'destroy');
    finish({ device, render } as unknown as WebGLRenderer);
    await map.ready;
    expect(destroy).toHaveBeenCalledOnce();
    expect(render).not.toHaveBeenCalled();
    expect(canvas.remove).toHaveBeenCalledOnce();
  });

  it('以设备像素分辨率先合成底图，再合成覆盖层并导出 PNG', async () => {
    const baseCanvas = new TestElement();
    const provider = {
      getCameraState: () => ({ longitude: 0, latitude: 0, zoom: 2, bearing: 0, pitch: 0 }),
      onCameraChange: vi.fn(), offCameraChange: vi.fn(),
      getCanvas: () => baseCanvas as unknown as HTMLCanvasElement,
    } satisfies CameraProvider;
    const png = new Blob(['pixels'], { type: 'image/png' });
    const drawImage = vi.fn();
    const image = Object.assign(new TestElement(), {
      getContext: vi.fn(() => ({ drawImage })),
      toBlob: vi.fn((callback: BlobCallback) => callback(png)),
    });
    vi.stubGlobal('document', { createElement: vi.fn().mockReturnValueOnce(canvas).mockReturnValue(image) });

    const map = createMap(provider);
    await expect(map.exportImage()).resolves.toBe(png);
    expect(image).toMatchObject({ width: 800, height: 600 });
    expect(image.getContext).toHaveBeenCalledWith('2d');
    expect(drawImage.mock.calls).toEqual([[baseCanvas, 0, 0, 800, 600], [canvas, 0, 0]]);
    expect(image.toBlob).toHaveBeenCalledWith(expect.any(Function), 'image/png');
  });

  it.each([
    { context: null, message: 'Could not create a 2D context for image export' },
    { context: { drawImage: vi.fn() }, message: 'Could not encode the PNG image' },
  ])('导出失败时返回错误：$message', async ({ context, message }) => {
    const image = Object.assign(new TestElement(), {
      getContext: () => context, toBlob: (callback: BlobCallback) => callback(null),
    });
    vi.stubGlobal('document', { createElement: vi.fn().mockReturnValueOnce(canvas).mockReturnValue(image) });
    const map = createMap();
    await expect(map.exportImage()).rejects.toThrow(message);

    map.destroy();
    await expect(map.exportImage()).rejects.toThrow('Cannot export an image from a destroyed map');
  });
});

describe.sequential('map', () => {
  const runtime = setupBrowserTests();

  test('applies the last globe drag position once per animation frame', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'globe', center: [0, 0] });
      const input = await map.evaluateHandle(async (map) => {
        const container = map.getContainer();
        const { left, top } = container.getBoundingClientRect();
        const input = { pointerId: -1, x: left + 200, y: top + 150, draws: 0 };
        container.addEventListener('pointerdown', (event) => { input.pointerId = event.pointerId; }, { once: true });
        await map.addLayer({
          id: 'drag-draw-counter', visible: true, pickable: false,
          build() {}, draw() { input.draws++; }, pick: () => null, destroy() {},
        });
        return input;
      });
      const { x, y } = await input.jsonValue();
      await probe.mouse.move(x, y);
      await probe.mouse.down();
      const result = await map.evaluate(async (map, input) => {
        const container = map.getContainer();
        const expected = map.unproject([240, 150])!;
        const before = input.draws;
        for (let dx = 5; dx <= 40; dx += 5) {
          container.dispatchEvent(new PointerEvent('pointermove', {
            pointerId: input.pointerId, clientX: input.x + dx, clientY: input.y, buttons: 1,
          }));
        }
        container.dispatchEvent(new PointerEvent('lostpointercapture', { pointerId: input.pointerId }));
        const immediateDraws = input.draws - before;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        return { immediateDraws, draws: input.draws - before, center: map.getCenter(), expected };
      }, input);
      await probe.mouse.up();
      expect(result.immediateDraws).toBe(0);
      expect(result.draws).toBe(1);
      expect(result.center[0]).toBeCloseTo(-result.expected[0]);
      expect(result.center[1]).toBeCloseTo(-result.expected[1]);
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('resizes the canvas when only DPR changes', async () => {
    const probe = await runtime.browser.newPage({ deviceScaleFactor: 1, viewport: { width: 800, height: 600 } });
    try {
      await probe.addInitScript(() => {
        const matchMedia = window.matchMedia.bind(window);
        window.matchMedia = (query) => {
          const media = matchMedia(query);
          if (query.startsWith('(resolution:')) {
            const matched = media.matches;
            // CDP changes the resolution without dispatching a media-query change event.
            window.addEventListener('test:dprchange', () => {
              if (media.matches !== matched) {
                media.dispatchEvent(new MediaQueryListEvent('change', { media: query, matches: media.matches }));
              }
            }, { once: true });
          }
          return media;
        };
      });
      const map = await runtime.openMap(probe);
      const canvas = probe.locator('#map canvas');
      const size = () => canvas.evaluate((element: HTMLCanvasElement) => [element.clientWidth, element.width]);
      expect(await size()).toEqual([400, 400]);
      const cdp = await probe.context().newCDPSession(probe);
      for (const deviceScaleFactor of [2, 1.25]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: 800, height: 600, mobile: false, deviceScaleFactor,
        });
        await probe.waitForFunction((dpr) => window.devicePixelRatio === dpr, deviceScaleFactor);
        await probe.evaluate(() => window.dispatchEvent(new Event('test:dprchange')));
        await expect.poll(size).toEqual([400, 400 * deviceScaleFactor]);
      }
      await map.evaluate((map) => map.destroy());
    } finally {
      await probe.close();
    }
  }, 30_000);

  test('destroys the map while a layer is hovered', async () => {
    const map = await runtime.openMap(runtime.page);
    const result = await map.evaluate(async (map) => {
      const hoverEvents: boolean[] = [];
      let layerDestroyed = false;
      await map.addLayer({
        id: 'hovered', visible: true, pickable: true,
        build() {}, draw() {}, pick: () => 0,
        onHover(info) {
          hoverEvents.push(Boolean(info));
          if (!info) map.getZoom();
        },
        destroy() { layerDestroyed = true; },
      });
      map.getContainer().dispatchEvent(new MouseEvent('mousemove', { clientX: 32, clientY: 32 }));
      map.destroy();
      return { hoverEvents, layerDestroyed };
    });
    expect(result).toEqual({ hoverEvents: [true], layerDestroyed: true });
    expect(await runtime.page.locator('#map canvas').count()).toBe(0);
  }, 30_000);

  test('notifies hover leave once before replacing a layer', async () => {
    const map = await runtime.openMap(runtime.page);
    const result = await map.evaluate(async (map) => {
      let entered = false;
      const leaveBeforeReplacement: boolean[] = [];
      const previous = await map.addLayer({
        id: 'point', type: 'point', pickable: true,
        data: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [0, 0] } }] },
        onHover(info) {
          if (info) entered = true;
          else {
            leaveBeforeReplacement.push(map.getLayer('point') === previous);
            map.setZoom(4);
          }
        },
      });
      const container = map.getContainer();
      const { left, top, width, height } = container.getBoundingClientRect();
      container.dispatchEvent(new MouseEvent('mousemove', { clientX: left + width / 2, clientY: top + height / 2 }));
      const replacement = await map.updateLayer('point', { radius: 12 });
      const replaced = replacement !== previous && map.getLayer('point') === replacement;
      map.destroy();
      return { entered, leaveBeforeReplacement, replaced };
    });
    expect(result).toEqual({ entered: true, leaveBeforeReplacement: [true], replaced: true });
  }, 30_000);

  test('refreshes a stationary hover through data and projection changes', async () => {
    const probe = await runtime.browser.newPage();
    try {
      const map = await runtime.openMap(probe, { type: 'none', center: [0, 0], zoom: 2 }, 'name');
      const data: FeatureCollection = {
        type: 'FeatureCollection',
        features: [{ id: 'center', properties: { name: 'Original' }, geometry: { type: 'Point', coordinates: [0, 0] } }],
      };
      await map.evaluate(async (map, data) => {
        await map.addLayer({ id: 'points', type: 'point', data, pickable: true });
      }, data);
      const { x, y, width, height } = (await probe.locator('#map').boundingBox())!;
      await probe.mouse.move(x + width / 2, y + height / 2);
      const popup = probe.locator('.l7-popup').filter({ visible: true });
      const content = () => popup.locator('.l7-popup-content').allTextContents();
      await expect.poll(content).toEqual(['Original']);

      data.features[0].properties = { name: 'Updated' };
      await map.evaluate(async (map, data) => {
        await map.setData('points', data);
        map.setProjection('globe');
      }, data);
      await expect.poll(content).toEqual(['Updated']);

      await map.evaluate((map) => map.setCenter([140, 0]));
      await expect.poll(content).toEqual([]);
      await map.evaluate((map) => {
        map.setCenter([0, 0]);
        map.setProjection('mercator');
      });
      await expect.poll(content).toEqual(['Updated']);
    } finally {
      await probe.close();
    }
  }, 30_000);
});

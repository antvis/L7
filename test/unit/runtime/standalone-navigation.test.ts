import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StandaloneCameraProvider, type StandaloneBasemap, type StandaloneInteractionOptions } from '../../../src/basemap';
import { StandaloneNavigation } from '../../../src/runtime';

class MapContainer extends EventTarget {
  readonly style = { touchAction: 'auto' };
  tabIndex = -1;
  readonly focus = vi.fn();
  readonly hasAttribute = vi.fn(() => false);
  readonly removeAttribute = vi.fn();
  readonly box = { style: {}, setAttribute: vi.fn(), remove: vi.fn() };
  readonly ownerDocument = { createElement: () => this.box };
  readonly append = vi.fn();
  readonly clientHeight = 300;
  readonly closest = () => null;
  readonly getBoundingClientRect = () => ({ left: 0, top: 0, width: 400, height: 300 });
  readonly captures = new Set<number>();

  setPointerCapture(id: number): void { this.captures.add(id); }
  hasPointerCapture(id: number): boolean { return this.captures.has(id); }
  releasePointerCapture(id: number): void { this.captures.delete(id); }
}

describe('StandaloneNavigation', () => {
  const requestFrame = vi.fn<typeof requestAnimationFrame>();
  const center = { longitude: 7, latitude: 46, zoom: 10, pitch: 0, bearing: 0 };
  let navigation: StandaloneNavigation | undefined;

  beforeEach(() => {
    requestFrame.mockReset().mockImplementation(() => requestFrame.mock.calls.length);
    vi.stubGlobal('Element', MapContainer);
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
  });

  afterEach(() => {
    navigation?.destroy();
    navigation = undefined;
    vi.unstubAllGlobals();
  });

  const modes = ['none', 'cartesian', 'globe'] as const;

  function setup(
    options: StandaloneInteractionOptions = {}, mode: StandaloneBasemap['type'] = 'none', dpr = 1,
    limits?: ConstructorParameters<typeof StandaloneCameraProvider>[4],
  ) {
    const container = new MapContainer();
    const provider = new StandaloneCameraProvider(center, mode, undefined, undefined, limits);
    const element = container as unknown as HTMLElement;
    const viewport = () => provider.createViewport(400 * dpr, 300 * dpr, dpr);
    const canvas = {
      width: 400 * dpr, height: 300 * dpr, getBoundingClientRect: container.getBoundingClientRect,
    } as HTMLCanvasElement;
    navigation = new StandaloneNavigation(element, canvas, provider, viewport, options);
    const send = (type: string, props: object = {}) => {
      const event = Object.assign(new Event(type, { cancelable: true }), {
        pointerId: 1, pointerType: 'mouse', clientX: 200, clientY: 150, button: 0, detail: 1,
      }, props);
      container.dispatchEvent(event);
      return event.defaultPrevented;
    };
    const frame = () => requestFrame.mock.lastCall![0](0);
    return { container, provider, viewport, send, frame };
  }

  it.each(modes)('clamps wheel zoom without panning at the limit on %s', (mode) => {
    const { provider, send } = setup({}, mode, 1, { minZoom: 9, maxZoom: 11 });
    send('wheel', { clientX: 230, deltaY: -2000 });
    const camera = provider.getCameraState();
    expect(camera.zoom).toBe(11);
    send('wheel', { clientX: 230, deltaY: -2000 });
    expect(provider.getCameraState()).toEqual(camera);
    send('wheel', { clientX: 230, deltaY: 2000 });
    expect(provider.getCameraState().zoom).toBe(9);
  });

  it.each(modes)('batches mouse drags and suppresses the resulting click on %s', (mode) => {
    const { send, frame, provider, container } = setup({}, mode);
    send('pointerdown');
    send('pointermove', { clientX: 201 });
    send('pointermove', { clientX: 214 });
    send('pointermove', { clientX: 240 });
    expect(requestFrame).toHaveBeenCalledOnce();
    expect(provider.getCameraState()).toEqual(center);
    frame();
    expect(provider.getCameraState().longitude).toBeLessThan(7);
    expect(send('click')).toBe(true);
    expect(send('click', { detail: 0 })).toBe(false);
    navigation!.destroy();
    navigation = undefined;
    expect(container.captures.size).toBe(0);
    expect(container.style.touchAction).toBe('auto');
  });

  it.each([{ shiftKey: false }, { shiftKey: true, boxZoom: false }])(
    'pans the globe without changing its screen offset (Shift=$shiftKey)', ({ shiftKey, boxZoom }) => {
    const { send, frame, provider, viewport } = setup({ boxZoom }, 'globe', 2);
    provider.setCameraState({ globeOffset: [20, -10] });
    const anchor = viewport().unproject([400, 300]);

    send('pointerdown', { shiftKey });
    send('pointermove', { clientX: 240, clientY: 125, shiftKey });
    frame();

    const camera = provider.getCameraState();
    expect(camera.longitude).toBeLessThan(center.longitude);
    expect(camera.globeOffset).toEqual([20, -10]);
    const [x, y] = viewport().project(anchor);
    expect(x).toBeCloseTo(480, 0);
    expect(y).toBeCloseTo(250, 0);
    expect(send('click')).toBe(true);
  });

  it('zooms to a Shift-drag box and suppresses the resulting click', () => {
    const { send, frame, provider, viewport, container } = setup({}, 'globe', 2);
    const anchor = viewport().unproject([360, 260]);
    send('pointerdown', { shiftKey: true, clientX: 100, clientY: 80 });
    send('pointermove', { shiftKey: true, clientX: 260, clientY: 180 });
    frame();
    expect(container.box.style).toMatchObject({ left: '100px', top: '80px', width: '160px', height: '100px' });
    expect(provider.getCameraState()).toEqual(center);

    send('pointerup', { clientX: 260, clientY: 180 });
    expect(container.box.remove).toHaveBeenCalledOnce();
    expect(provider.getCameraState().zoom).toBeCloseTo(10 + Math.log2(2.5));
    const [x, y] = viewport().project(anchor);
    expect(x).toBeCloseTo(400, 0);
    expect(y).toBeCloseTo(300, 0);
    expect(send('click')).toBe(true);
  });

  it('cancels the zoom box on Escape even when keyboard navigation is disabled', () => {
    const { send, frame, provider, container } = setup({ keyboard: false });
    send('pointerdown', { shiftKey: true, clientX: 100, clientY: 80 });
    send('pointermove', { clientX: 260, clientY: 180 });
    frame();
    expect(send('keydown', { key: 'Escape' })).toBe(true);
    expect(container.box.remove).toHaveBeenCalledOnce();
    expect(container.captures.size).toBe(0);
    send('pointerup');
    expect(send('keydown', { key: '+' })).toBe(false);
    expect(provider.getCameraState()).toEqual(center);
  });

  it('clears a canceled zoom box and leaves the next mouse drag available for panning', () => {
    const { send, frame, provider, container } = setup();
    send('pointerdown', { shiftKey: true, clientX: 100, clientY: 80 });
    send('pointermove', { clientX: 260, clientY: 180 });
    frame();
    send('pointercancel');
    expect(container.box.remove).toHaveBeenCalledOnce();
    send('pointerup', { clientX: 260, clientY: 180 });
    expect(provider.getCameraState()).toEqual(center);

    send('pointerdown');
    send('pointermove', { clientX: 240 });
    frame();
    expect(provider.getCameraState().longitude).toBeLessThan(center.longitude);
    expect(provider.getCameraState().zoom).toBe(center.zoom);
  });

  it('does not zoom when the Shift-drag box is released without dragging', () => {
    const { send, provider, container } = setup();
    send('pointerdown', { shiftKey: true });
    send('pointerup', { shiftKey: true });
    expect(container.append).not.toHaveBeenCalled();
    expect(provider.getCameraState()).toEqual(center);
  });

  it('handles the MapLibre keyboard shortcuts on the focusable map', () => {
    const { send, provider, container } = setup({}, 'globe', 2);
    expect(container.tabIndex).toBe(0);
    expect(send('keydown', { key: '=', ctrlKey: true })).toBe(false);
    expect(send('keydown', { key: '=', shiftKey: true })).toBe(true);
    expect(provider.getCameraState().zoom).toBe(12);
    expect(send('keydown', { key: 'ArrowRight' })).toBe(true);
    expect(provider.getCameraState().longitude).toBeGreaterThan(7);
    send('keydown', { key: 'ArrowRight', shiftKey: true });
    send('keydown', { key: 'ArrowUp', shiftKey: true });
    expect(provider.getCameraState()).toMatchObject({ bearing: 15, pitch: 10 });
    navigation!.destroy();
    navigation = undefined;
    expect(container.removeAttribute).toHaveBeenCalledWith('tabindex');
  });

  it.each(modes)('rotates and tilts with a right drag on %s', (mode) => {
    const { send, frame, provider } = setup({}, mode);
    send('pointerdown', { button: 2 });
    send('pointermove', { clientX: 230, clientY: 120 });
    frame();
    const { pitch, bearing } = provider.getCameraState();
    expect(bearing).toBeCloseTo(10.5);
    expect(pitch).toBeCloseTo(10.5);
    expect(send('contextmenu')).toBe(true);
    send('pointerup');
  });

  it.each(modes)('keeps the wheel anchor stable and permits cooperative scrolling on %s', (mode) => {
    const { send, provider, viewport } = setup({ cooperativeGestures: true }, mode);
    const anchor = viewport().unproject([260, 180]);
    const wheel = { clientX: 260, clientY: 180, deltaY: -10, deltaMode: 1 };
    expect(send('wheel', wheel)).toBe(false);
    expect(provider.getCameraState().zoom).toBe(10);
    expect(send('wheel', { ...wheel, ctrlKey: true })).toBe(true);
    expect(provider.getCameraState().zoom).toBeCloseTo(10.32);
    const [x, y] = viewport().project(anchor);
    expect(x).toBeCloseTo(260);
    expect(y).toBeCloseTo(180);
    send('dblclick', { shiftKey: true });
    expect(provider.getCameraState().zoom).toBeCloseTo(9.32);
  });

  const touchModes = modes.flatMap((mode) => [false, true].map((cooperativeGestures) => ({ mode, cooperativeGestures })));
  it.each(touchModes)('handles pinch and tilt on $mode with cooperativeGestures=$cooperativeGestures', ({
    mode, cooperativeGestures,
  }) => {
    const { send, frame, provider } = setup({ cooperativeGestures }, mode);
    const touch = (type: string, pointerId: number, clientX: number, clientY: number) =>
      send(type, { pointerId, clientX, clientY, pointerType: 'touch' });

    touch('pointerdown', 1, 140, 150);
    expect(send('touchmove')).toBe(false);
    touch('pointerdown', 2, 260, 150);
    expect(send('touchmove')).toBe(cooperativeGestures);
    touch('pointermove', 1, 110, 130);
    touch('pointermove', 2, 290, 170);
    frame();
    const pinched = provider.getCameraState();
    expect(pinched.zoom).toBeGreaterThan(10.5);
    expect(pinched.bearing).toBeLessThan(-5);
    expect(pinched.pitch).toBe(0);
    touch('pointerup', 2, 290, 170);
    touch('pointercancel', 1, 110, 130);

    touch('pointerdown', 1, 140, 180);
    touch('pointerdown', 2, 260, 180);
    touch('pointermove', 1, 140, 135);
    touch('pointermove', 2, 260, 135);
    frame();
    expect(provider.getCameraState()).toMatchObject({
      zoom: pinched.zoom, bearing: pinched.bearing, pitch: cooperativeGestures ? 0 : 18,
    });
    if (cooperativeGestures) {
      touch('pointerdown', 3, 200, 135);
      touch('pointermove', 1, 140, 90);
      touch('pointermove', 2, 260, 90);
      touch('pointermove', 3, 200, 90);
      frame();
      expect(provider.getCameraState()).toMatchObject({ zoom: pinched.zoom, bearing: pinched.bearing, pitch: 18 });

      touch('pointerup', 3, 200, 90);
      touch('pointermove', 1, 120, 90);
      touch('pointermove', 2, 280, 90);
      frame();
      expect(provider.getCameraState().zoom).toBeGreaterThan(pinched.zoom);
      expect(provider.getCameraState().pitch).toBe(18);
    }
  });

  it.each(modes)('supports cooperative touch pan independently of pinch and pitch on %s', (mode) => {
    const { send, frame, provider } = setup({
      cooperativeGestures: true, touchZoomRotate: false, touchPitch: false,
    }, mode);
    const touch = (type: string, pointerId: number, clientX: number) =>
      send(type, { pointerId, clientX, pointerType: 'touch' });

    touch('pointerdown', 1, 140);
    touch('pointermove', 1, 110);
    expect(send('touchmove')).toBe(false);
    expect(provider.getCameraState()).toEqual(center);
    touch('pointerdown', 2, 260);
    expect(send('touchmove')).toBe(true);
    touch('pointermove', 1, 140);
    touch('pointermove', 2, 290);
    frame();
    const panned = provider.getCameraState();
    expect(panned.longitude).toBeLessThan(center.longitude);
    expect(panned).toMatchObject({ zoom: 10, bearing: 0, pitch: 0 });

    touch('pointerup', 2, 290);
    touch('pointermove', 1, 170);
    expect(send('touchmove')).toBe(false);
    expect(provider.getCameraState()).toEqual(panned);
  });

  it.each(modes)('keeps two-finger translation disabled with dragPan off on %s', (mode) => {
    const { send, frame, provider } = setup({ dragPan: false }, mode);
    const touch = (type: string, pointerId: number, clientX: number) =>
      send(type, { pointerId, clientX, pointerType: 'touch' });

    touch('pointerdown', 1, 140);
    touch('pointerdown', 2, 260);
    touch('pointermove', 1, 170);
    touch('pointermove', 2, 290);
    frame();
    expect(provider.getCameraState()).toMatchObject({ zoom: 10, bearing: 0, pitch: 0 });
    expect(provider.getCameraState().longitude).toBeCloseTo(center.longitude, 10);
    expect(provider.getCameraState().latitude).toBeCloseTo(center.latitude, 10);

    touch('pointermove', 1, 150);
    touch('pointermove', 2, 310);
    frame();
    expect(provider.getCameraState().zoom).toBeGreaterThan(center.zoom);
  });

  it('waits for the second contact to move before classifying a small pinch', () => {
    const { send, frame, provider } = setup();
    send('pointerdown', { pointerType: 'touch', clientX: 140 });
    send('pointerdown', { pointerId: 2, pointerType: 'touch', clientX: 260 });
    send('pointermove', { pointerId: 2, pointerType: 'touch', clientX: 270 });
    frame();
    expect(provider.getCameraState()).toEqual(center);

    send('pointermove', { pointerType: 'touch', clientX: 126 });
    frame();
    expect(provider.getCameraState().zoom).toBeCloseTo(10 + Math.log2(144 / 120));
  });

  it.each(modes)('zooms once for a double tap followed by a browser double click on %s', (mode) => {
    const { send, provider } = setup({}, mode);
    for (const type of ['pointerdown', 'pointerup', 'pointerdown', 'pointerup']) {
      send(type, { pointerType: 'touch' });
    }
    expect(provider.getCameraState().zoom).toBe(11);
    send('dblclick');
    expect(provider.getCameraState().zoom).toBe(11);
  });

  it('ignores gesture events when the corresponding interactions are disabled', () => {
    const { send, provider, container } = setup({
      dragPan: false, dragRotate: false, scrollZoom: false, doubleClickZoom: false,
      touchZoomRotate: false, touchPitch: false, cooperativeGestures: true,
    });
    send('pointerdown', { pointerType: 'touch' });
    send('pointerdown');
    send('pointerdown', { button: 2 });
    send('pointermove', { clientX: 240 });
    expect(send('touchmove')).toBe(false);
    expect(send('wheel', { deltaY: -100, ctrlKey: true })).toBe(false);
    expect(send('dblclick')).toBe(false);
    expect(send('contextmenu')).toBe(false);
    expect(container.style.touchAction).toBe('auto');
    expect(container.captures.size).toBe(0);
    expect(requestFrame).not.toHaveBeenCalled();
    expect(provider.getCameraState()).toEqual(center);
  });

  it('permits two-finger tilt when pinch zoom and rotation are disabled', () => {
    const { send, frame, provider } = setup({ dragPan: false, touchZoomRotate: false });
    send('pointerdown', { pointerType: 'touch', clientX: 140 });
    send('pointerdown', { pointerId: 2, pointerType: 'touch', clientX: 260 });
    send('pointermove', { pointerId: 2, pointerType: 'touch', clientX: 290 });
    frame();
    expect(provider.getCameraState()).toEqual(center);

    send('pointermove', { pointerType: 'touch', clientX: 140, clientY: 90 });
    send('pointermove', { pointerId: 2, pointerType: 'touch', clientX: 260, clientY: 90 });
    frame();
    expect(provider.getCameraState()).toMatchObject({ zoom: 10, bearing: 0, pitch: 24 });
  });

  it.each(['pointercancel', 'lostpointercapture'])('clears the pending double tap after %s', (cancellation) => {
    const { send, provider } = setup();
    const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
    const touch = (type: string) => send(type, { pointerType: 'touch' });
    const tap = () => { touch('pointerdown'); touch('pointerup'); };

    try {
      tap();
      now.mockReturnValue(1080);
      touch('pointerdown');
      touch(cancellation);
      touch('pointerup');
      now.mockReturnValue(1160);
      tap();
      expect(provider.getCameraState().zoom).toBe(10);
      now.mockReturnValue(1240);
      tap();
      expect(provider.getCameraState().zoom).toBe(11);
    } finally {
      now.mockRestore();
    }
  });

  it('cancels pending camera updates and releases active contacts on destroy', () => {
    const { send, frame, provider, container } = setup();
    send('pointerdown', { pointerType: 'touch', clientX: 140 });
    send('pointerdown', { pointerId: 2, pointerType: 'touch', clientX: 260 });
    send('pointermove', { pointerId: 2, pointerType: 'touch', clientX: 300 });
    expect(container.captures.size).toBe(2);
    expect(requestFrame).toHaveBeenCalledOnce();

    navigation!.destroy();
    navigation = undefined;
    expect(cancelAnimationFrame).toHaveBeenCalledWith(1);
    expect(container.captures.size).toBe(0);
    expect(container.style.touchAction).toBe('auto');
    frame();
    expect(send('wheel', { deltaY: -100 })).toBe(false);
    expect(provider.getCameraState()).toEqual(center);
  });
});

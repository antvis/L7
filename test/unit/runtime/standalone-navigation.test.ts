import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { StandaloneCameraProvider, type StandaloneInteractionOptions } from '../../../src/basemap';
import { StandaloneNavigation } from '../../../src/runtime';

class MapContainer extends EventTarget {
  readonly style = { touchAction: 'auto' };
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

  function setup(options: StandaloneInteractionOptions = {}, mode: 'none' | 'globe' = 'none', dpr = 1) {
    const container = new MapContainer();
    const provider = new StandaloneCameraProvider(center, mode);
    const element = container as unknown as HTMLElement;
    const viewport = () => provider.createViewport(400 * dpr, 300 * dpr, dpr);
    navigation = new StandaloneNavigation(element, { width: 400 * dpr, height: 300 * dpr } as HTMLCanvasElement,
      provider, viewport, options);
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

  it('batches drag movements and suppresses the resulting click', () => {
    const { send, frame, provider, container } = setup();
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

  it('moves the globe in screen space with Shift-drag at DPR 2', () => {
    const { send, frame, provider, viewport } = setup({}, 'globe', 2);
    send('pointerdown', { shiftKey: true });
    send('pointermove', { clientX: 240, clientY: 125 });
    frame();
    expect(provider.getCameraState()).toEqual({ ...center, globeOffset: [40, -25] });
    const [x, y] = viewport().project([center.longitude, center.latitude]);
    expect(x).toBeCloseTo(480);
    expect(y).toBeCloseTo(250);
    const [lng, lat] = viewport().unproject([x, y]);
    expect(lng).toBeCloseTo(center.longitude);
    expect(lat).toBeCloseTo(center.latitude);
    expect(send('click')).toBe(true);
  });

  it('accumulates Shift-drags and clamps the globe center to the viewport edges', () => {
    const { send, frame, provider } = setup({}, 'globe', 2);
    provider.setCameraState({ globeOffset: [190, -145] });
    send('pointerdown', { shiftKey: true });
    send('pointermove', { clientX: 240, clientY: 125 });
    frame();
    expect(provider.getCameraState()).toEqual({ ...center, globeOffset: [200, -150] });

    send('pointermove', { clientX: 230, clientY: 140 });
    frame();
    expect(provider.getCameraState()).toEqual({ ...center, globeOffset: [190, -135] });
  });

  it('ignores a queued globe drag if the projection changes before the frame', () => {
    const { send, frame, provider } = setup({}, 'globe');
    send('pointerdown', { shiftKey: true });
    send('pointermove', { clientX: 240, clientY: 125 });
    provider.setProjection('mercator');
    frame();

    expect(provider.getCameraState()).toEqual(center);
  });

  it('rotates and tilts with a right drag', () => {
    const { send, frame, provider } = setup();
    send('pointerdown', { button: 2 });
    send('pointermove', { clientX: 230, clientY: 120 });
    frame();
    const { pitch, bearing } = provider.getCameraState();
    expect(bearing).toBeCloseTo(10.5);
    expect(pitch).toBeCloseTo(10.5);
    expect(send('contextmenu')).toBe(true);
    send('pointerup');
  });

  it('keeps the wheel anchor stable and permits unmodified cooperative scrolling', () => {
    const { send, provider, viewport } = setup({ cooperativeGestures: true });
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

  it.each([false, true])('handles pinch and tilt with cooperative gestures set to %s', (cooperativeGestures) => {
    const { send, frame, provider } = setup({ cooperativeGestures });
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
    expect(provider.getCameraState()).toMatchObject({ zoom: pinched.zoom, bearing: pinched.bearing, pitch: 18 });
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

  it('zooms once for a double tap followed by a browser double click', () => {
    const { send, provider } = setup();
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
    const { send, frame, provider } = setup({ touchZoomRotate: false });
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

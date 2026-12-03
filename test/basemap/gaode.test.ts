import { describe, it, expect } from 'vitest';
import { GaodeCameraProvider, type GaodeInstance } from '../../src/basemap/gaode';
import { resolveBasemap } from '../../src/basemap/factory';
import type { CameraState } from '../../src/engine/camera';

/** 可触发事件的高德形状假实例 */
class FakeAMap implements GaodeInstance {
  private readonly listeners = new Map<string, Array<() => void>>();
  state = { lng: 116.39, lat: 39.9, zoom: 11, rotation: 30, pitch: 0 };

  getCenter() {
    return { lng: this.state.lng, lat: this.state.lat };
  }
  getZoom() {
    return this.state.zoom;
  }
  getRotation() {
    return this.state.rotation;
  }
  getPitch() {
    return this.state.pitch;
  }
  getContainer() {
    return {} as HTMLElement;
  }
  on(event: string, listener: () => void) {
    const list = this.listeners.get(event) ?? [];
    list.push(listener);
    this.listeners.set(event, list);
  }
  off(event: string, listener: () => void) {
    this.listeners.set(
      event,
      (this.listeners.get(event) ?? []).filter((f) => f !== listener),
    );
  }
  fire(event: string) {
    (this.listeners.get(event) ?? []).forEach((cb) => cb());
  }
}

describe('GaodeCameraProvider', () => {
  it('resolveBasemap 自动判别高德形状', async () => {
    const fake = new FakeAMap();
    const resolved = await resolveBasemap({} as HTMLElement, fake);
    expect(resolved.instance).toBe(fake);
    expect(resolved.provider).toBeInstanceOf(GaodeCameraProvider);
  });

  it('相机映射：zoom 校准 -1（瓦片像素口径差），getRotation → bearing', () => {
    const fake = new FakeAMap();
    const provider = new GaodeCameraProvider(fake);
    const state: CameraState = provider.getCameraState();
    expect(state.longitude).toBe(116.39);
    expect(state.latitude).toBe(39.9);
    expect(state.zoom).toBe(10); // AMap zoom 11 - ZOOM_OFFSET 1
    expect(state.bearing).toBe(30);
  });

  it('mapmove / zoomchange / rotatechange 转发为 onCameraChange', () => {
    const fake = new FakeAMap();
    const provider = new GaodeCameraProvider(fake);
    const received: CameraState[] = [];
    provider.onCameraChange((s) => received.push(s));

    fake.state.zoom = 13;
    fake.fire('mapmove');
    fake.fire('zoomchange');
    fake.fire('rotatechange');

    expect(received.length).toBe(3);
    expect(received[0].zoom).toBe(12); // 13 - 1
  });

  it('offCameraChange 与 destroy 解绑', () => {
    const fake = new FakeAMap();
    const provider = new GaodeCameraProvider(fake);
    const received: CameraState[] = [];
    const cb = (s: CameraState) => received.push(s);
    provider.onCameraChange(cb);
    provider.offCameraChange(cb);
    fake.fire('mapmove');
    expect(received.length).toBe(0);

    // destroy 解绑实例事件
    const provider2 = new GaodeCameraProvider(fake);
    const received2: CameraState[] = [];
    provider2.onCameraChange((s) => received2.push(s));
    provider2.destroy();
    fake.fire('mapmove');
    expect(received2.length).toBe(0);
  });
});

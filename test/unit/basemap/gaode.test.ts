import { describe, it, expect, vi } from 'vitest';
import { GaodeCameraProvider, type GaodeInstance } from '../../../src/basemap/gaode';
import { resolveBasemap } from '../../../src/basemap/factory';
import type { CameraState } from '../../../src/engine/camera';
import { WebMercatorViewport } from '../../../src/engine';
import { projectionUniforms } from '../../../src/layer/utils/shader';
import { GaodeViewport, type GaodeCustomCoords } from '../../../src/basemap/gaode-viewport';

/** 可触发事件的高德形状假实例 */
class FakeAMap implements GaodeInstance {
  private readonly listeners = new Map<string, Array<() => void>>();
  state = { lng: 116.39, lat: 39.9, zoom: 11, rotation: 30, pitch: 0 };
  customCoords?: GaodeCustomCoords;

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
  lngLatToContainer([lng, lat]: [number, number]) {
    return { x: lng * 2, y: lat * 3 };
  }
  containerToLngLat([x, y]: [number, number]) {
    return { lng: x / 2, lat: y / 3 };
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
    expect(provider.datum).toBe('gcj02');
    const state: CameraState = provider.getCameraState();
    expect(state.longitude).toBe(116.39);
    expect(state.latitude).toBe(39.9);
    expect(state.zoom).toBe(10); // AMap zoom 11 - ZOOM_OFFSET 1
    expect(state.bearing).toBe(30);
  });

  it('平移、拖拽、缩放、旋转和倾斜事件转发为 onCameraChange', () => {
    const fake = new FakeAMap();
    const provider = new GaodeCameraProvider(fake);
    const received: CameraState[] = [];
    provider.onCameraChange((s) => received.push(s));

    fake.state.zoom = 13;
    fake.fire('mapmove');
    fake.fire('dragging');
    fake.fire('zoomchange');
    fake.fire('rotatechange');
    fake.fire('pitchchange');

    expect(received.length).toBe(5);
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

  it('二维视图使用 Web Mercator 矩阵', () => {
    const fake = new FakeAMap();
    fake.customCoords = {
      lngLatsToCoords: (values) => values.map(([lng, lat]) => [lng * 1000, lat * 1000]),
      setCenter: () => undefined,
      getCameraParams: () => ({
        near: 1,
        far: 1_000_000,
        fov: 45,
        position: [116_390, 38_900, 10_000],
        lookAt: [116_390, 39_900, 0],
        up: [0, 1, 0],
      }),
    };

    const provider = new GaodeCameraProvider(fake);
    const viewport = provider.createViewport(800, 600, 2);
    const expected = new WebMercatorViewport(provider.getCameraState(), 800, 600, 2);

    expect(viewport.viewProjectionMatrix).toEqual(expected.viewProjectionMatrix);
  });

  it('preserves subpixel camera movement at AMap zoom 20 after float32 upload', () => {
    const fake = new FakeAMap();
    fake.state = { lng: 121.4737, lat: 31.2304, zoom: 20, rotation: 0, pitch: 0 };
    const provider = new GaodeCameraProvider(fake);
    const point = Math.fround(121.47376);
    const screenX = () => {
      const viewport = provider.createViewport(1152, 864, 1);
      const uniforms = projectionUniforms(viewport);
      expect(uniforms.u_mercator_relative).toBe(true);
      const matrix = new Float32Array(uniforms.u_mercator_relative_matrix as number[]);
      const [origin] = uniforms.u_mercator_origin as number[];
      const relativeX = Math.fround((point - origin) * (512 / 360));
      const clipX = Math.fround(Math.fround(matrix[0] * relativeX) + matrix[12]);
      return (clipX / matrix[15] + 1) * viewport.width / 2;
    };
    const before = screenX();
    const move = 0.0000008;
    fake.state.lng += move;
    expect(before - screenX()).toBeCloseTo(move * 512 * 2 ** 19 / 360, 4);
  });

  it('屏幕坐标跨日期变更线时保留连续经度', () => {
    const fake = new FakeAMap();
    fake.state = { lng: 104, lat: 35, zoom: 3, rotation: 0, pitch: 0 };
    fake.containerToLngLat = () => ({ lng: -101, lat: 35 });
    const viewport = new GaodeCameraProvider(fake).createViewport(1760, 950, 1);

    expect(viewport.unproject([1760, 475])).toEqual([259, 35]);
  });

  it('地面覆盖范围使用高德的 CSS 像素反投影', () => {
    const fake = new FakeAMap();
    fake.state.pitch = 45;
    const unproject = vi.spyOn(fake, 'containerToLngLat').mockImplementation(([x, y]) => ({
      lng: 116 + x / 1000,
      lat: 40 - y / 1000,
    }));
    const viewport = new GaodeCameraProvider(fake).createViewport(800, 600, 2);

    expect(viewport.groundCorners()).toEqual([
      [116, 40], [116.4, 40], [116, 39.7], [116.4, 39.7],
    ]);
    expect(unproject.mock.calls).toEqual([
      [[0, 0]], [[400, 0]], [[0, 300]], [[400, 300]],
    ]);
  });

  it('高德未提供反投影接口时使用 Web Mercator 计算地面范围', () => {
    const camera = { longitude: 116.39, latitude: 39.9, zoom: 11, bearing: 30, pitch: 45 };
    const mercator = new WebMercatorViewport(camera, 800, 600, 2);
    const viewport = new GaodeViewport({}, camera, 800, 600, 2);
    const corners: [number, number][] = [[0, 0], [800, 0], [0, 600], [800, 600]];

    expect(viewport.groundCorners()).toEqual(corners.map((pixel) => mercator.unproject(pixel)));
  });

  it('customCoords 三维坐标生成有限矩阵，并复用高德屏幕投影', () => {
    const fake = new FakeAMap();
    fake.state.pitch = 45;
    let customCenter: number[] | null = null;
    fake.customCoords = {
      lngLatsToCoords: (values) => values.map(([lng, lat]) => [lng * 1000, lat * 1000]),
      setCenter: (center: number[]) => {
        customCenter = center;
      },
      getCameraParams: () => ({
        near: 1,
        far: 1_000_000,
        fov: 45,
        position: [116_390, 38_900, 10_000],
        lookAt: [116_390, 39_900, 0],
        up: [0, 1, 0],
      }),
    };

    const provider = new GaodeCameraProvider(fake);
    const viewport = provider.createViewport(800, 600, 2);

    expect(customCenter).toEqual([116_390, 39_900]);
    expect(viewport.viewProjectionMatrix.every(Number.isFinite)).toBe(true);
    expect(viewport.project([10, 20])).toEqual([40, 120]);
    expect(viewport.unproject([40, 120])).toEqual([10, 20]);
  });
});

import { describe, it, expect } from 'vitest';
import { WebMercatorViewport } from '../../../src/engine/web-mercator';
import type { CameraState } from '../../../src/engine/camera';

const camera = (over: Partial<CameraState> = {}): CameraState => ({
  longitude: 121.47,
  latitude: 31.23,
  zoom: 10,
  bearing: 0,
  pitch: 0,
  ...over,
});

describe('WebMercatorViewport', () => {
  it('中心点投影到视口中点', () => {
    const vp = new WebMercatorViewport(camera(), 800, 600);
    const [x, y] = vp.project([121.47, 31.23]);
    expect(x).toBeCloseTo(400, 6);
    expect(y).toBeCloseTo(300, 6);
  });

  it('project / unproject 往返一致', () => {
    for (const over of [
      {},
      { zoom: 0 },
      { zoom: 5 },
      { bearing: 45 },
      { bearing: -30, zoom: 12 },
      { pitch: 45, bearing: 20 },
    ]) {
      const vp = new WebMercatorViewport(camera(over), 800, 600);
      const lngLat: [number, number] = [100.5, 28.3];
      const [x, y] = vp.project(lngLat);
      const [lng, lat] = vp.unproject([x, y]);
      expect(lng).toBeCloseTo(lngLat[0], 6);
      expect(lat).toBeCloseTo(lngLat[1], 6);
    }
  });

  it('dpr 缩放：物理像素偏移 = CSS 偏移 × dpr（回归：曾缺失导致 overlay 与底图错位）', () => {
    const vp1 = new WebMercatorViewport(camera(), 800, 600);
    const vp2 = new WebMercatorViewport(camera(), 1600, 1200, 2);
    const [x1, y1] = vp1.project([122, 32]);
    const [x2, y2] = vp2.project([122, 32]);
    // dpr=2 时，点到中心的物理偏移应是世界像素偏移的 2 倍
    expect(x2 - 800).toBeCloseTo((x1 - 400) * 2, 6);
    expect(y2 - 600).toBeCloseTo((y1 - 300) * 2, 6);
  });

  it('zoom 增大时同一点在屏幕上移动距离增大', () => {
    const near = new WebMercatorViewport(camera({ zoom: 3 }), 800, 600);
    const far = new WebMercatorViewport(camera({ zoom: 8 }), 800, 600);
    const p1 = near.project([122, 32]);
    const p2 = far.project([122, 32]);
    const d1 = Math.hypot(p1[0] - 400, p1[1] - 300);
    const d2 = Math.hypot(p2[0] - 400, p2[1] - 300);
    expect(d2).toBeGreaterThan(d1);
  });

  it('在倾斜视图中将高处的点投影到地面点上方', () => {
    const viewport = new WebMercatorViewport(camera({ zoom: 14, pitch: 55 }), 800, 600);
    const point: [number, number] = [121.47, 31.23];
    const ground = viewport.project(point, 0);
    const elevated = viewport.project(point, 300);
    expect(elevated[0]).toBeCloseTo(ground[0]);
    expect(elevated[1]).toBeLessThan(ground[1]);
  });

  it('视野越过地平线时，地面覆盖范围止于远裁剪面', () => {
    const viewport = new WebMercatorViewport(camera({ zoom: 15, pitch: 85, bearing: 22 }), 1280, 720);
    const pixels = viewport.groundCorners().map(([longitude, latitude]) => viewport.project([longitude, latitude]));
    const [bottomLeft, bottomRight, topRight, topLeft] = pixels;

    expect(bottomLeft[1]).toBeCloseTo(720);
    expect(bottomRight[1]).toBeCloseTo(720);
    expect(topLeft[0]).toBeCloseTo(0);
    expect(topRight[0]).toBeCloseTo(1280);
    expect(topLeft[1]).toBeCloseTo(topRight[1]);
    expect(topLeft[1]).toBeGreaterThan(0);
    expect(topLeft[1]).toBeLessThan(360);
  });

  it('跨日期变更线时投影到最近的世界副本', () => {
    const viewport = new WebMercatorViewport(camera({ longitude: 179, latitude: 0, zoom: 2 }), 800, 600);
    const [x] = viewport.project([-179, 0]);
    expect(Math.abs(x - 400)).toBeLessThan(20);
  });

  it('单世界视图平移时相邻顶点不会投影到不同世界副本', () => {
    const viewport = new WebMercatorViewport(camera({ longitude: 40, latitude: 0, zoom: 0 }), 800, 600, 1, false);
    const [left] = viewport.project([-142, 20]);
    const [right] = viewport.project([-138, 20]);

    expect(right - left).toBeCloseTo(viewport.worldSize * 4 / 360);
  });

  it('纬度超出 Web Mercator 上限时仍返回有限坐标', () => {
    const viewport = new WebMercatorViewport(camera({ latitude: 0 }), 800, 600);
    expect(viewport.project([0, 90]).every(Number.isFinite)).toBe(true);
  });
});

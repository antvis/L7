import { expect, it } from 'vitest';
import { BaiduCameraProvider, type BaiduInstance } from '../../../src/basemap/baidu';
import { TencentCameraProvider, type TencentInstance } from '../../../src/basemap/tencent';

it('腾讯底图声明 GCJ-02 坐标基准', () => {
  const provider = new TencentCameraProvider({
    on: () => {}, off: () => {},
  } as unknown as TencentInstance);
  expect(provider.datum).toBe('gcj02');
});

it('百度底图声明 BD-09 坐标基准', () => {
  const provider = new BaiduCameraProvider({
    addEventListener: () => {}, removeEventListener: () => {},
  } as unknown as BaiduInstance);
  expect(provider.datum).toBe('bd09');
});

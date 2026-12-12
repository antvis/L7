import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { BitmapLayer } from '../../../../src/layer/bitmap';
import { MockImage } from '../../fixtures';

const camera = { longitude: 116, latitude: 39, zoom: 3, bearing: 0, pitch: 0 };
const viewport = new WebMercatorViewport(camera, 400, 300);
const options = { image: '/overlay.png', bounds: [110, 35, 122, 43] as [number, number, number, number] };

afterEach(() => vi.unstubAllGlobals());

describe('BitmapLayer', () => {
  it('复用同投影模型，切换投影时重建网格并释放旧纹理', async () => {
    vi.stubGlobal('Image', MockImage);
    const device = new NullDevice({});
    const layer = new BitmapLayer(options);
    const createTexture = vi.spyOn(device, 'createTexture');
    const draw = vi.spyOn(Model.prototype, 'draw');
    const pass = device.beginRenderPass({});
    try {
      layer.draw(pass, viewport);
      expect(draw).not.toHaveBeenCalled();
      const loading = layer.build({ device, viewport, invalidate: vi.fn() });
      const image = MockImage.latest;
      expect(image.src).toBe(options.image);
      expect(image.crossOrigin).toBe('anonymous');
      image.onload?.();
      await loading;

      const planarTexture = createTexture.mock.results[0].value;
      layer.draw(pass, viewport);
      layer.draw(pass, viewport);
      expect(createTexture).toHaveBeenCalledOnce();
      expect(planarTexture.destroyed).toBe(false);

      const globe = new GlobeViewport(camera, 400, 300, 1);
      layer.draw(pass, globe);
      const [planarModel, repeatedModel, globeModel] = draw.mock.contexts as Model[];
      expect(planarModel).toBe(repeatedModel);
      expect(globeModel.vertexCount).toBeGreaterThan(planarModel.vertexCount);
      expect(planarTexture.destroyed).toBe(true);
      expect(createTexture).toHaveBeenCalledTimes(2);
      expect(MockImage.latest).toBe(image);

      const globeTexture = createTexture.mock.results[1].value;
      layer.destroy();
      expect(globeTexture.destroyed).toBe(true);
      layer.draw(pass, viewport);
      expect(draw).toHaveBeenCalledTimes(3);
      expect(layer.pick()).toBeNull();
    } finally {
      draw.mockRestore();
      pass.end();
      layer.destroy();
      device.destroy();
    }
  });
});

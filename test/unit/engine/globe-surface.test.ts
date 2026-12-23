import { NullDevice } from '@luma.gl/core/test-utils';
import { Model } from '@luma.gl/engine';
import { describe, expect, it, vi } from 'vitest';
import { GlobeSurface, GlobeViewport } from '../../../src/engine';
import type { GlobeAtmosphereOptions, GlobeLightingOptions } from '../../../src/basemap';
import { globePosition } from '../../../src/utils/viewport';

function createViewport(): GlobeViewport {
  const camera = { longitude: 0, latitude: 0, zoom: 4, bearing: 0, pitch: 0, globeOffset: [20, 10] as const };
  return new GlobeViewport(camera, 400, 300, 2, undefined, 0.25);
}

function lightingContexts(draw: ReturnType<typeof vi.spyOn>): Record<string, unknown>[] {
  return draw.mock.contexts
    .filter((context: unknown) => 'u_sun_direction' in (context as { props: { uniforms: Record<string, unknown> } }).props.uniforms)
    .map((context: unknown) => (context as { props: { uniforms: Record<string, unknown> } }).props.uniforms);
}

describe('GlobeSurface', () => {
  it.each<{ atmosphere?: GlobeAtmosphereOptions; color: number[]; thickness: number }>([
    { color: [0, 0, 0, 0], thickness: 0 },
    { atmosphere: {}, color: [118 / 255, 184 / 255, 1, 0.65], thickness: 0.04 },
    { atmosphere: { color: '#ff000080', opacity: 2, thickness: 0.1 }, color: [1, 0, 0, 128 / 255], thickness: 0.1 },
    { atmosphere: { color: '#ff0000', opacity: -1, thickness: -0.1 }, color: [1, 0, 0, 0], thickness: 0 },
  ])('sets halo uniforms for atmosphere $atmosphere', ({ atmosphere, color, thickness }) => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const surface = new GlobeSurface(device, atmosphere);
    const camera = { longitude: 0, latitude: 0, zoom: 4, bearing: 0, pitch: 0, globeOffset: [20, 10] as const };
    const viewport = new GlobeViewport(camera, 400, 300, 2, undefined, 0.25);
    try {
      surface.draw(pass, viewport);
      expect(draw).toHaveBeenCalledOnce();
      const [x, y] = viewport.centerPixel;
      expect(draw.mock.contexts[0]).toMatchObject({
        props: { uniforms: {
          u_center: [x, viewport.height - y],
          u_radius: viewport.radius,
          u_atmosphere_color: color,
          u_atmosphere_thickness: thickness,
          u_opacity: 0.75,
        } },
      });
    } finally {
      surface.destroy();
      pass.end();
      device.destroy();
      draw.mockRestore();
    }
  });

  it('draws lighting uniforms with clamped ambient and softness', () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const lighting: GlobeLightingOptions = { sun: [90, 0], ambient: 2, softness: -1 };
    const surface = new GlobeSurface(device, undefined, lighting);
    const viewport = createViewport();
    try {
      surface.drawLighting(pass, viewport);
      const [uniforms] = lightingContexts(draw);
      expect(uniforms).toBeTruthy();
      const [x, y] = viewport.centerPixel;
      expect(uniforms).toMatchObject({
        u_center: [x, viewport.height - y],
        u_radius: viewport.radius,
        u_ambient: 1,
        u_softness: 0.01,
        u_opacity: 0.75,
      });
      expect(uniforms?.u_sun_direction).toEqual(viewport.worldDirectionToView(globePosition([90, 0])));
      expect(uniforms?.u_sun_direction).toHaveLength(3);
    } finally {
      surface.destroy();
      pass.end();
      device.destroy();
      draw.mockRestore();
    }
  });

  it('skips the lighting pass without lighting and after clearing it', () => {
    const device = new NullDevice({});
    const pass = device.beginRenderPass({});
    const draw = vi.spyOn(Model.prototype, 'draw');
    const viewport = createViewport();
    const surface = new GlobeSurface(device);
    try {
      surface.drawLighting(pass, viewport);
      expect(lightingContexts(draw)).toHaveLength(0);

      surface.setLighting({ sun: [0, 90] });
      surface.drawLighting(pass, viewport);
      expect(lightingContexts(draw)).toHaveLength(1);

      surface.setLighting(null);
      surface.drawLighting(pass, viewport);
      expect(lightingContexts(draw)).toHaveLength(1);
    } finally {
      surface.destroy();
      pass.end();
      device.destroy();
      draw.mockRestore();
    }
  });
});

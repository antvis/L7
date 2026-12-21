import { assert } from '../../utils';
import type { WebMCPOptions } from '../types';
import { defineTool, objectSchema } from '../utils';

export function setBasemapPreset(basemap: NonNullable<WebMCPOptions['basemap']>) {
  return defineTool('set_basemap_preset', 'Switch to an application-provided basemap preset.',
    objectSchema({ preset: { enum: basemap.presets } }), async (input) => {
      const preset = basemap.presets.find((preset) => preset === input.preset);
      assert(preset !== undefined, 'Unknown basemap preset');
      await basemap.setPreset(preset);
      return { preset };
    });
}

import type { LayerLookup } from '../types';
import { defineTool, layerIdSchema, objectSchema } from '../utils';

export function describeData(getLayer: LayerLookup) {
  return defineTool('describe_data', 'Read the authorized field names, types and supplied metadata for a layer. No feature records are returned.',
    objectSchema(layerIdSchema), (input) => {
      const layer = getLayer(input.layerId);
      return { layerId: layer.id, fields: layer.fields ?? [] };
    }, true);
}

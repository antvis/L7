import type { Map } from '../../map';
import { assert } from '../../utils';
import type { LayerLookup } from '../types';
import { defineTool, layerIdSchema, objectSchema } from '../utils';

export function setLayerVisibility(map: Map, getLayer: LayerLookup) {
  return defineTool('set_layer_visibility', 'Show or hide a whole layer without filtering its features.',
    objectSchema({ ...layerIdSchema, visible: { type: 'boolean' } }), async (input) => {
      const layer = getLayer(input.layerId);
      assert(layer.editable?.includes('visible'), 'Layer visibility is not editable');
      assert(typeof input.visible === 'boolean', 'Expected a boolean visibility');
      const updated = await map.updateLayer(layer.id, { visible: input.visible });
      return { layerId: layer.id, visible: updated.visible };
    });
}

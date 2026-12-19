import { assert } from '../../utils';
import type { LayerLookup } from '../types';
import { defineTool, filterSchema, layerIdSchema, objectSchema, readFilter } from '../utils';

export function setLayerFilter(getLayer: LayerLookup) {
  return defineTool('set_layer_filter', 'Filter displayed features without changing source data. Use null to clear only this filter.',
    objectSchema({ ...layerIdSchema, filter: filterSchema }), async (input) => {
      const layer = getLayer(input.layerId);
      assert(layer.setFilter, 'Layer does not support display filters');
      const filter = readFilter(layer, input.filter);
      await layer.setFilter(filter);
      getLayer(layer.id); // Assert the layer was not removed while awaiting the host callback.
      return { layerId: layer.id, filter };
    });
}

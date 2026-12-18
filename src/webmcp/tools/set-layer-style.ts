import type { LayerUpdate } from '../../layer';
import type { Map } from '../../map';
import { assert } from '../../utils';
import type { LayerLookup } from '../types';
import { defineTool, layerIdSchema, objectSchema, readStyleValue, styleProperties, styleValueSchema } from '../utils';

export function setLayerStyle(map: Map, getLayer: LayerLookup) {
  return defineTool('set_layer_style', 'Update one editable style property. Use a literal or a field mapping with an explicit scale and fallback.',
    objectSchema({ ...layerIdSchema, property: { enum: styleProperties }, value: styleValueSchema }), async (input) => {
      const layer = getLayer(input.layerId);
      const property = styleProperties.find((property) => property === input.property);
      assert(property && layer.editable?.includes(property), 'Style property is not editable for this layer');
      const value = readStyleValue(layer, property, input.value);
      await map.updateLayer(layer.id, { [property]: value } as LayerUpdate);
      return { layerId: layer.id, property, value };
    });
}

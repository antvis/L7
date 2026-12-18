import type { Map } from '../../map';
import type { WebMCPLayer } from '../types';
import { defineTool, objectSchema } from '../utils';

export function listLayers(map: Map, layers: readonly WebMCPLayer[]) {
  return defineTool('list_layers', 'List exposed layers, their visibility and available edits.', objectSchema({}), () => ({
    layers: layers.flatMap(({ id, label = id, type, editable = [], setFilter }) => {
      const layer = map.getLayer(id);
      return layer ? [{ id, label, type, visible: layer.visible, editable, filterable: Boolean(setFilter) }] : [];
    }),
  }), true);
}

import { assert } from '../../utils';
import type { LayerLookup } from '../types';
import { defineTool, filterSchema, isFiniteNumber, layerIdSchema, objectSchema, readFilter } from '../utils';

export function queryData(getLayer: LayerLookup) {
  return defineTool('query_data', 'Read up to 50 authorized records without changing the display.', objectSchema({
    ...layerIdSchema, filter: filterSchema, limit: { type: 'integer', minimum: 1, maximum: 50, default: 20 },
  }, ['layerId']), async (input) => {
    const layer = getLayer(input.layerId);
    assert(layer.query, 'Layer does not support data queries');
    const limit = input.limit ?? 20;
    assert(isFiniteNumber(limit) && Number.isInteger(limit) && limit >= 1 && limit <= 50, 'limit must be an integer from 1 to 50');
    const rows = await layer.query(readFilter(layer, input.filter ?? null), limit);
    getLayer(layer.id); // Assert the layer was not removed while awaiting the host query.
    return { layerId: layer.id, rows: rows.slice(0, limit).map((row) => Object.fromEntries(
      (layer.fields ?? []).filter(({ name }) => Object.prototype.hasOwnProperty.call(row, name)).map(({ name }) => [name, row[name]]),
    )) };
  }, true);
}

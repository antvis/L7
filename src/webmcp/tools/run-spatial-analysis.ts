import { analyze } from '../../analysis/analyze';
import { assert } from '../../utils';
import type { LayerLookup } from '../types';
import { defineTool, isFiniteNumber, layerIdSchema, number, objectSchema, text } from '../utils';

export function runSpatialAnalysis(getLayer: LayerLookup) {
  return defineTool('run_spatial_analysis', 'Buffer an exposed layer (meters) or count its points within an exposed area layer.', {
    type: 'object',
    oneOf: [
      objectSchema({ ...layerIdSchema, operation: { const: 'buffer' }, distanceMeters: { ...number, exclusiveMinimum: 0 } }),
      objectSchema({ ...layerIdSchema, operation: { const: 'count_within' }, areaLayerId: text }),
    ],
  }, async (input) => {
    const { id, analysisData } = getLayer(input.layerId);
    assert(analysisData, `Analysis data is unavailable for layer: ${id}`);
    if (input.operation === 'buffer') {
      const { distanceMeters } = input;
      assert(isFiniteNumber(distanceMeters) && distanceMeters > 0, 'Expected a positive buffer distance in meters');
      return analyze({ type: 'buffer', source: { data: analysisData }, distance: distanceMeters });
    }
    assert(input.operation === 'count_within', 'Unknown spatial analysis operation');
    const area = getLayer(input.areaLayerId);
    assert(area.analysisData, `Analysis data is unavailable for layer: ${area.id}`);
    const { summary } = await analyze({
      type: 'filter-within', points: { data: analysisData }, polygons: { data: area.analysisData },
    });
    return { summary };
  }, true);
}

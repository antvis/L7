import { assert } from '../../utils';
import type { LayerLookup, WebMCPOptions } from '../types';
import { defineTool, isFiniteNumber, layerIdSchema, number, objectSchema, text } from '../utils';

export function runSpatialAnalysis(getLayer: LayerLookup, runAnalysis: NonNullable<WebMCPOptions['runAnalysis']>) {
  return defineTool('run_spatial_analysis', 'Buffer an exposed layer (meters) or count its points within an exposed area layer.', {
    type: 'object',
    oneOf: [
      objectSchema({ ...layerIdSchema, operation: { const: 'buffer' }, distanceMeters: { ...number, exclusiveMinimum: 0 } }),
      objectSchema({ ...layerIdSchema, operation: { const: 'count_within' }, areaLayerId: text }),
    ],
  }, async (input) => {
    const { id: layerId } = getLayer(input.layerId);
    if (input.operation === 'buffer') {
      const { distanceMeters } = input;
      assert(isFiniteNumber(distanceMeters) && distanceMeters > 0, 'Expected a positive buffer distance in meters');
      return runAnalysis({ operation: 'buffer', layerId, distanceMeters });
    }
    assert(input.operation === 'count_within', 'Unknown spatial analysis operation');
    return runAnalysis({ operation: 'count_within', layerId, areaLayerId: getLayer(input.areaLayerId).id });
  });
}

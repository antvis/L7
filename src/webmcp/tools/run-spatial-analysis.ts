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
      const result = await runAnalysis({ operation: 'buffer', layerId, distanceMeters });
      getLayer(layerId); // Assert the layer was not removed during async analysis.
      return result;
    }
    assert(input.operation === 'count_within', 'Unknown spatial analysis operation');
    const areaLayerId = getLayer(input.areaLayerId).id;
    const result = await runAnalysis({ operation: 'count_within', layerId, areaLayerId });
    // Assert neither input layer was removed during async analysis.
    getLayer(layerId);
    getLayer(areaLayerId);
    return result;
  });
}

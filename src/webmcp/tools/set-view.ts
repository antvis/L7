import type { CameraState } from '../../engine';
import type { Map } from '../../map';
import { assert } from '../../utils';
import { coordinateSchema, defineTool, isCoordinate, isFiniteNumber, number, objectSchema, readView } from '../utils';

const bounds = { type: 'array', items: coordinateSchema, minItems: 2, maxItems: 2 };
const side = { ...number, minimum: 0 };
const paddingSchema = { oneOf: [side, { type: 'array', items: side, minItems: 1, maxItems: 4 }] };

export function setView(map: Map) {
  return defineTool('set_view', 'Update part of the camera or fit two bounds corners. Coordinates are [longitude, latitude] (or [x, y] in Cartesian views).', {
    type: 'object',
    oneOf: [
      { ...objectSchema({ center: coordinateSchema, zoom: number, bearing: number, pitch: number }, []), minProperties: 1 },
      objectSchema({ bounds, padding: paddingSchema }, ['bounds']),
    ],
  }, (input) => {
    if (input.bounds !== undefined) {
      const pair = input.bounds;
      assert(Array.isArray(pair) && pair.length === 2 && isCoordinate(pair[0]) && isCoordinate(pair[1]), 'Expected two bounds corners');
      const { padding } = input;
      assert(
        padding === undefined || (isFiniteNumber(padding) && padding >= 0) ||
        (Array.isArray(padding) && padding.length >= 1 && padding.length <= 4 &&
          padding.every((side) => isFiniteNumber(side) && side >= 0)),
        'Expected non-negative padding as a number or an array of 1 to 4 numbers',
      );
      map.fitBounds([pair[0], pair[1]], { padding });
    } else {
      const patch: Partial<CameraState> = {};
      if (input.center !== undefined) {
        assert(isCoordinate(input.center), 'Expected a center coordinate');
        [patch.longitude, patch.latitude] = input.center;
      }
      for (const key of ['zoom', 'bearing', 'pitch'] as const) {
        if (input[key] === undefined) continue;
        assert(isFiniteNumber(input[key]), `Expected a finite ${key}`);
        patch[key] = input[key];
      }
      assert(Object.keys(patch).length, 'Expected at least one camera field');
      map.setCamera(patch);
    }
    return readView(map);
  });
}

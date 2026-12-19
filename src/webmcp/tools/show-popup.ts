import type { Map } from '../../map';
import { assert } from '../../utils';
import { coordinateSchema, defineTool, isCoordinate, objectSchema, text } from '../utils';

export function showPopup(map: Map, popupId: string) {
  return defineTool('show_popup', 'Show plain text in the configured popup at the given coordinates.',
    objectSchema({ coordinates: coordinateSchema, text }), async (input) => {
      assert(map.getComponent(popupId)?.type === 'popup', 'The WebMCP popup is unavailable');
      assert(isCoordinate(input.coordinates) && typeof input.text === 'string' && input.text.length, 'Expected popup coordinates and text');
      await map.updateComponent(popupId, { visible: true, coordinates: input.coordinates, content: input.text });
      assert(map.getComponent(popupId)?.type === 'popup', 'The WebMCP popup is unavailable');
      return { id: popupId, visible: true };
    });
}

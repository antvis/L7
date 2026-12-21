import type { Map } from '../../map';
import { defineTool, objectSchema, readView } from '../utils';

export function getView(map: Map) {
  return defineTool('get_view', 'Read the current center, zoom, bearing, pitch and projection.',
    objectSchema({}), () => readView(map), true);
}

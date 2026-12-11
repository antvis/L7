import type { LayerConfig, Map, MapInput } from '@antv/l7';
import type { VisualCamera } from '../visual-basemap';

export interface VisualCase {
  camera: VisualCamera;
  map?: MapInput;
  layers: LayerConfig[];
  afterAdd?: (map: Map) => Promise<void>;
}

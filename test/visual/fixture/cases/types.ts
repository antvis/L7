import type { LayerConfig } from '@antv/l7';
import type { VisualCamera } from '../visual-basemap';

export interface VisualCase {
  camera: VisualCamera;
  layers: LayerConfig[];
}

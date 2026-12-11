import type { BasemapFactory } from '@antv/l7';
import { createVisualBasemap } from '../visual-basemap';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [109, 32] as [number, number], zoom: 3.2, pitch: 32, bearing: -16 };
  const map: BasemapFactory = async (container) => createVisualBasemap(container, camera);
  return { camera, map, layers: [] };
}

import type { LayerConfig, LayerType, Map, MapInput } from '../../../src';

interface VisualCamera {
  bearing?: number;
  center: [number, number];
  pitch?: number;
  zoom: number;
}

export interface VisualCase {
  camera: VisualCamera;
  map: MapInput;
  layers: LayerConfig[];
  afterAdd?: (map: Map) => Promise<void>;
}

// Callbacks are exercised by interaction tests, not static screenshots.
export type FullLayerConfig<
  T extends LayerType,
  Alternative extends keyof Extract<LayerConfig, { type: T }> = never,
> = Required<Omit<Extract<LayerConfig, { type: T }>, 'onClick' | 'onHover' | Alternative>> &
  Pick<Extract<LayerConfig, { type: T }>, Alternative>;

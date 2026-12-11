import type { LayerConfig, LayerType } from '@antv/l7';

// Callbacks are exercised by interaction tests, not static screenshots.
export type FullLayerConfig<T extends LayerType, Alternative extends keyof Extract<LayerConfig, { type: T }> = never> =
  Required<Omit<Extract<LayerConfig, { type: T }>, 'onClick' | 'onHover' | Alternative>> &
  Pick<Extract<LayerConfig, { type: T }>, Alternative>;

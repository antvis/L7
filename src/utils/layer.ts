import type { Layer, LayerConfig } from '../layer';

export function isLayer(value: Layer | LayerConfig): value is Layer {
  return (
    typeof (value as Layer).build === 'function' &&
    typeof (value as Layer).draw === 'function' &&
    typeof (value as Layer).pick === 'function' &&
    typeof (value as Layer).destroy === 'function'
  );
}

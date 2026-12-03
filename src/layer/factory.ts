import type { Layer } from './layer';
import { ScatterLayer, type ScatterOptions } from './scatter-layer';
import { resolveData, type DataInput } from '../source/resolve';

/** 配置式散点图层（addLayer({...})）。 */
export interface ScatterLayerConfig extends ScatterOptions {
  type: 'scatter';
  data: DataInput;
}

/** 图层配置联合：后续图层并入此类型。 */
export type LayerConfig = ScatterLayerConfig;

/** 配置 → 图层实例：type 分发，数据在此解析。 */
export async function createLayer(config: LayerConfig): Promise<Layer> {
  switch (config.type) {
    case 'scatter': {
      const { data, size, color, onHover, onClick } = config;
      return new ScatterLayer(await resolveData(data), {
        size,
        color,
        onHover,
        onClick,
      });
    }
  }
}

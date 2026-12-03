import type { LayerData } from '../layer/layer';

export type BasemapType = 'maplibre' | 'gaode' | 'tdt' | 'none';

/** L7 spec v0：声明式场景描述（Agent / MCP 的载体）。 */
export interface SceneSpec {
  basemap?: { type: BasemapType };
  layers: LayerData[];
}

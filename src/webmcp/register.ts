import type { Map } from '../map';
import {
  describeData, getView, listLayers, queryData, runSpatialAnalysis, setBasemapPreset,
  setLayerFilter, setLayerStyle, setLayerVisibility, setView, showPopup,
} from './tools';
import type { Tool, WebMCPOptions } from './types';
import { layerLookup } from './utils';

type ModelContext = {
  registerTool(tool: Tool, options: { signal: AbortSignal }): void | Promise<void>;
};

/** Expose tools for one map. Call the returned disposer before destroying the map. */
export async function registerWebMCP(map: Map, options: WebMCPOptions = {}): Promise<() => void> {
  const document = map.getContainer().ownerDocument as Document & { modelContext?: ModelContext };
  const context = document.modelContext;
  if (typeof context?.registerTool !== 'function') return () => {};

  await map.ready;
  const { layers = [], basemap, popupId, runAnalysis } = options;
  const getLayer = layerLookup(map, layers);
  const tools = [getView(map)];
  if (map.canSetCamera()) tools.push(setView(map));
  tools.push(listLayers(map, layers), setLayerVisibility(map, getLayer), setLayerStyle(map, getLayer), describeData(getLayer));

  if (layers.some((layer) => layer.setFilter)) tools.push(setLayerFilter(getLayer));
  if (layers.some((layer) => layer.query)) tools.push(queryData(getLayer));
  if (basemap?.presets.length) tools.push(setBasemapPreset(basemap));
  if (runAnalysis) tools.push(runSpatialAnalysis(getLayer, runAnalysis));
  if (popupId && map.getComponent(popupId)?.type === 'popup') tools.push(showPopup(map, popupId));

  const registration = new AbortController();
  const { signal } = registration;
  const dispose = () => registration.abort();
  try {
    for (const tool of tools) {
      await context.registerTool({ ...tool, execute(input) {
        signal.throwIfAborted();
        return tool.execute(input);
      } }, { signal });
    }
  } catch (error) {
    dispose();
    throw error;
  }
  return dispose;
}

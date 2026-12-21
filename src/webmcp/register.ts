import type { Map } from '../map';
import {
  describeData, getView, listLayers, queryData, runSpatialAnalysis, setBasemapPreset,
  setLayerFilter, setLayerStyle, setLayerVisibility, setView, showPopup,
} from './tools';
import type { Tool, WebMCPOptions } from './types';
import { layerLookup, readView } from './utils';

type ModelContext = {
  registerTool(tool: Tool, options: { signal: AbortSignal }): void | Promise<void>;
};

const activeRegistrations = new WeakMap<ModelContext, () => void>();
const latestAttempts = new WeakMap<ModelContext, symbol>();

/** Reject an in-flight async tool call immediately on dispose so stale results are not returned. */
function rejectOnAbort(result: object | Promise<object>, signal: AbortSignal, inFlight: Set<() => void>) {
  if (!result || typeof (result as PromiseLike<object>).then !== 'function') return result;
  return new Promise<object>((resolve, reject) => {
    const onAbort = () => reject(signal.reason);
    if (signal.aborted) onAbort();
    else inFlight.add(onAbort);
    (result as PromiseLike<object>).then(
      (value) => {
        inFlight.delete(onAbort);
        resolve(value);
      },
      (error) => {
        inFlight.delete(onAbort);
        reject(error);
      },
    );
  });
}

/**
 * Expose tools for one map. Call the returned disposer before destroying the map.
 * Only the latest active registration is kept per document.modelContext; disposing rejects
 * in-flight async tool calls so stale results are not returned (already-started host callbacks are not cancelled).
 */
export async function registerWebMCP(map: Map, options: WebMCPOptions = {}): Promise<() => void> {
  const document = map.getContainer().ownerDocument as Document & { modelContext?: ModelContext };
  const context = document.modelContext;
  if (typeof context?.registerTool !== 'function') return () => {};

  const attempt = Symbol();
  latestAttempts.set(context, attempt);

  await map.ready;
  if (latestAttempts.get(context) !== attempt) return () => {};
  readView(map);

  const { layers = [], basemap, popupId } = options;
  const getLayer = layerLookup(map, layers);
  const tools = [getView(map)];
  if (map.canSetCamera()) tools.push(setView(map));
  tools.push(listLayers(map, layers), setLayerVisibility(map, getLayer), setLayerStyle(map, getLayer), describeData(getLayer));

  if (layers.some((layer) => layer.setFilter)) tools.push(setLayerFilter(getLayer));
  if (layers.some((layer) => layer.query)) tools.push(queryData(getLayer));
  if (basemap?.presets.length) tools.push(setBasemapPreset(basemap));
  if (layers.some((layer) => layer.analysisData)) tools.push(runSpatialAnalysis(getLayer));
  if (popupId && map.getComponent(popupId)?.type === 'popup') tools.push(showPopup(map, popupId));

  const registration = new AbortController();
  const { signal } = registration;
  const inFlight = new Set<() => void>();
  signal.addEventListener('abort', () => {
    for (const reject of [...inFlight]) reject();
    inFlight.clear();
  }, { once: true });

  const dispose = () => {
    if (activeRegistrations.get(context) === dispose) activeRegistrations.delete(context);
    if (!signal.aborted) registration.abort();
  };

  activeRegistrations.get(context)?.();
  activeRegistrations.set(context, dispose);

  try {
    for (const tool of tools) {
      if (signal.aborted) return dispose;
      await context.registerTool({ ...tool, execute(input) {
        signal.throwIfAborted();
        return rejectOnAbort(tool.execute(input), signal, inFlight);
      } }, { signal });
    }
  } catch (error) {
    dispose();
    throw error;
  }
  return dispose;
}

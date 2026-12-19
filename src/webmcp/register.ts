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

const activeRegistrations = new WeakMap<ModelContext, () => void>();

/**
 * Expose tools for one map. Only the latest active registration is kept per document.modelContext;
 * map.destroy() unregisters automatically and rejects in-flight async tool calls so stale results
 * are not returned (already-started host callbacks are not cancelled).
 */
export async function registerWebMCP(map: Map, options: WebMCPOptions = {}): Promise<() => void> {
  const document = map.getContainer().ownerDocument as Document & { modelContext?: ModelContext };
  const context = document.modelContext;
  if (typeof context?.registerTool !== 'function') return () => {};

  const registration = new AbortController();
  const { signal } = registration;
  const inFlight = new Set<() => void>();
  signal.addEventListener('abort', () => {
    for (const reject of [...inFlight]) reject();
    inFlight.clear();
  }, { once: true });

  let unwatch: (() => void) | undefined;
  const dispose = () => {
    if (activeRegistrations.get(context) === dispose) activeRegistrations.delete(context);
    unwatch?.();
    unwatch = undefined;
    if (!signal.aborted) registration.abort();
  };

  unwatch = map.onDestroy?.(dispose);
  if (signal.aborted) return dispose;

  activeRegistrations.get(context)?.();
  activeRegistrations.set(context, dispose);

  try {
    await new Promise<void>((resolve, reject) => {
      const onAbort = () => resolve();
      inFlight.add(onAbort);
      map.ready.then(
        () => {
          inFlight.delete(onAbort);
          resolve();
        },
        (error) => {
          inFlight.delete(onAbort);
          reject(error);
        },
      );
    });
    if (signal.aborted) return dispose;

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

    for (const tool of tools) {
      if (signal.aborted) return dispose;
      await context.registerTool({ ...tool, execute(input) {
        signal.throwIfAborted();
        const result = tool.execute(input);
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
      } }, { signal });
    }
  } catch (error) {
    dispose();
    throw error;
  }
  return dispose;
}

import { describe, expect, it, vi } from 'vitest';
import type { Map as L7Map } from '../../src/map';
import { registerWebMCP, type WebMCPLayer } from '../../src/webmcp';

type Tool = {
  name: string;
  annotations: { readOnlyHint: boolean };
  execute(input: object): unknown;
};

const roads: WebMCPLayer = {
  id: 'roads', label: 'Roads', type: 'line', editable: ['visible', 'stroke', 'strokeWidth'],
  fields: [{ name: 'speed', type: 'number', unit: 'km/h' }, { name: 'class', type: 'string' }],
};

function setup() {
  const tools = new Map<string, Tool>();
  const registerTool = vi.fn(async (tool: Tool, { signal }: { signal: AbortSignal }) => {
    tools.set(tool.name, tool);
    signal.addEventListener('abort', () => tools.delete(tool.name));
  });
  const document: { modelContext?: { registerTool: typeof registerTool } } = { modelContext: { registerTool } };
  const camera = { longitude: 1, latitude: 2, zoom: 3, pitch: 0, bearing: 0 };
  const layer = { visible: true };
  const map = {
    ready: Promise.resolve(),
    getContainer: () => ({ ownerDocument: document }),
    getCamera: () => ({ ...camera }),
    getProjection: () => 'mercator',
    canSetCamera: vi.fn(() => true),
    setCamera: vi.fn((patch: object) => Object.assign(camera, patch)),
    fitBounds: vi.fn(),
    getLayer: (id: string) => ['roads', 'areas', 'private'].includes(id) ? layer : undefined,
    updateLayer: vi.fn(async (_id: string, patch: { visible?: boolean }) => {
      if (patch.visible !== undefined) layer.visible = patch.visible;
      return layer;
    }),
    getComponent: (id: string) => id === 'result' ? { type: 'popup' } : undefined,
    updateComponent: vi.fn(),
  };
  const invoke = async (name: string, input: object = {}) => tools.get(name)!.execute(input);
  return { map, l7: map as unknown as L7Map, document, registerTool, tools, invoke };
}

describe('WebMCP', () => {
  it('registers the baseline tools and removes them on dispose', async () => {
    const { l7, tools, invoke } = setup();
    const dispose = await registerWebMCP(l7, { layers: [roads] });
    expect([...tools.keys()]).toEqual(['get_view', 'set_view', 'list_layers', 'set_layer_visibility', 'set_layer_style', 'describe_data']);
    expect([...tools.values()].filter((tool) => tool.annotations.readOnlyHint).map((tool) => tool.name))
      .toEqual(['get_view', 'list_layers', 'describe_data']);
    const view = tools.get('get_view')!;
    expect(await invoke('get_view')).toMatchObject({ longitude: 1, latitude: 2, zoom: 3, projection: 'mercator' });
    dispose();
    dispose();
    expect(tools.size).toBe(0);
    expect(() => view.execute({})).toThrow();
  });

  it('does nothing in unsupported browsers and omits camera writes for read-only providers', async () => {
    const { document, l7, map, registerTool, tools } = setup();
    document.modelContext = undefined;
    (await registerWebMCP(l7))();
    expect(registerTool).not.toHaveBeenCalled();

    document.modelContext = { registerTool };
    map.canSetCamera.mockReturnValue(false);
    await registerWebMCP(l7);
    expect(tools.has('get_view')).toBe(true);
    expect(tools.has('set_view')).toBe(false);
  });

  it('aborts registrations already made if any registerTool call fails', async () => {
    const { l7, registerTool, tools } = setup();
    registerTool.mockImplementationOnce(async (_tool, { signal }) => {
      signal.addEventListener('abort', () => tools.clear());
      tools.set(_tool.name, _tool);
    }).mockRejectedValueOnce(new Error('registration failed'));
    await expect(registerWebMCP(l7)).rejects.toThrow('registration failed');
    expect(tools.size).toBe(0);
  });

  it('updates either part of the camera or bounds', async () => {
    const { l7, map, invoke } = setup();
    await registerWebMCP(l7);
    expect(await invoke('set_view', { center: [10, 20], zoom: 5 })).toMatchObject({ longitude: 10, latitude: 20, zoom: 5 });
    expect(map.setCamera).toHaveBeenCalledWith({ longitude: 10, latitude: 20, zoom: 5 });
    await invoke('set_view', { bounds: [[10, 20], [12, 25]], padding: 8 });
    expect(map.fitBounds).toHaveBeenCalledWith([[10, 20], [12, 25]], { padding: 8 });
    await expect(invoke('set_view', { zoom: 'bad' })).rejects.toThrow('finite zoom');
  });

  it('lists only exposed live layers and reads configured field metadata', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [roads, { ...roads, id: 'removed' }] });
    expect(await invoke('list_layers')).toEqual({ layers: [
      { id: 'roads', label: 'Roads', type: 'line', visible: true, editable: roads.editable, filterable: false },
    ] });
    expect(await invoke('describe_data', { layerId: 'roads' })).toEqual({ layerId: 'roads', fields: roads.fields });
    await expect(invoke('describe_data', { layerId: 'private' })).rejects.toThrow('Unknown or unavailable');
  });

  it('updates only the authorized visibility or style property', async () => {
    const { l7, map, invoke } = setup();
    await registerWebMCP(l7, { layers: [roads, { id: 'areas', type: 'polygon' }] });
    expect(await invoke('set_layer_visibility', { layerId: 'roads', visible: false })).toEqual({ layerId: 'roads', visible: false });
    expect(map.updateLayer).toHaveBeenLastCalledWith('roads', { visible: false });
    const value = { field: 'speed', fallback: '#aaa', scale: { type: 'threshold', domain: [30], range: ['#f00', '#080'] } };
    expect(await invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value })).toMatchObject({ value });
    expect(map.updateLayer).toHaveBeenLastCalledWith('roads', { stroke: value });
    await expect(invoke('set_layer_visibility', { layerId: 'areas', visible: false })).rejects.toThrow('not editable');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'data', value: '/other.json' })).rejects.toThrow('not editable');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { ...value, field: 'secret' } })).rejects.toThrow('Unknown field');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { ...value, scale: { ...value.scale, range: ['#f00'] } } })).rejects.toThrow('Invalid domain or range');
    expect(map.updateLayer).toHaveBeenCalledTimes(2);
  });

  it('uses host filters and bounds data queries to authorized fields and row count', async () => {
    const { l7, map, invoke } = setup();
    const setFilter = vi.fn();
    const query = vi.fn<NonNullable<WebMCPLayer['query']>>()
      .mockReturnValue([{ speed: 21, private: 'hidden' }, { speed: 18 }]);
    await registerWebMCP(l7, { layers: [{ ...roads, setFilter, query }] });
    const filter = { field: 'class', op: 'in', values: ['primary', 'motorway'] };
    expect(await invoke('set_layer_filter', { layerId: 'roads', filter })).toMatchObject({ filter });
    expect(setFilter).toHaveBeenLastCalledWith(filter);
    await invoke('set_layer_filter', { layerId: 'roads', filter: null });
    expect(setFilter).toHaveBeenLastCalledWith(null);
    await expect(invoke('set_layer_filter', { layerId: 'roads', filter: { ...filter, values: [30] } })).rejects.toThrow('Invalid values');
    expect(await invoke('query_data', { layerId: 'roads', filter, limit: 1 })).toEqual({ layerId: 'roads', rows: [{ speed: 21 }] });
    expect(query).toHaveBeenCalledWith(filter, 1);
    expect(map.updateLayer).not.toHaveBeenCalled();
  });

  it('delegates only configured basemap and analysis operations and sets popup text', async () => {
    const { l7, map, tools, invoke } = setup();
    const setPreset = vi.fn();
    const runAnalysis = vi.fn(() => ({ summary: { count: 2 }, resultId: 'buffer-1' }));
    await registerWebMCP(l7, {
      layers: [roads, { id: 'areas', type: 'polygon' }],
      basemap: { presets: ['light', 'dark'], setPreset }, popupId: 'result', runAnalysis,
    });
    expect(tools.has('query_data')).toBe(false);
    await expect(invoke('set_basemap_preset', { preset: 'unknown' })).rejects.toThrow('Unknown basemap preset');
    await invoke('set_basemap_preset', { preset: 'light' });
    expect(setPreset).toHaveBeenCalledExactlyOnceWith('light');
    const analysis = { operation: 'count_within', layerId: 'roads', areaLayerId: 'areas' };
    expect(await invoke('run_spatial_analysis', analysis)).toEqual({ summary: { count: 2 }, resultId: 'buffer-1' });
    expect(runAnalysis).toHaveBeenCalledWith(analysis);
    await expect(invoke('run_spatial_analysis', { ...analysis, areaLayerId: 'private' })).rejects.toThrow('Unknown or unavailable');
    await invoke('show_popup', { coordinates: [1, 2], text: '<b>2</b>' });
    expect(map.updateComponent).toHaveBeenCalledWith('result', { visible: true, coordinates: [1, 2], content: '<b>2</b>' });
  });
});

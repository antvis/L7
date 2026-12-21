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

const stations: WebMCPLayer = {
  id: 'stations', type: 'point', analysisData: {
    type: 'FeatureCollection',
    features: [[0, 0], [2, 2]].map((coordinates) => ({
      type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates },
    })),
  },
};

function setup({ rejectDuplicate = false } = {}) {
  const tools = new Map<string, Tool>();
  const registerTool = vi.fn(async (tool: Tool, { signal }: { signal: AbortSignal }) => {
    if (rejectDuplicate && tools.has(tool.name)) throw new Error(`Duplicate tool: ${tool.name}`);
    tools.set(tool.name, tool);
    signal.addEventListener('abort', () => tools.delete(tool.name));
  });
  const document: { modelContext?: { registerTool: typeof registerTool } } = { modelContext: { registerTool } };
  const camera = { longitude: 1, latitude: 2, zoom: 3, pitch: 0, bearing: 0 };
  const layers = new Map<string, { visible: boolean }>([
    ['roads', { visible: true }],
    ['stations', { visible: true }],
    ['areas', { visible: true }],
    ['private', { visible: true }],
  ]);
  const components = new Map<string, { type: string }>([['result', { type: 'popup' }]]);
  let destroyed = false;
  const map = {
    ready: Promise.resolve(),
    getContainer: () => ({ ownerDocument: document }),
    getCamera: () => {
      if (destroyed) throw new Error('Camera is not ready; await map.ready');
      return { ...camera };
    },
    getProjection: () => 'mercator',
    canSetCamera: vi.fn(() => true),
    destroy: () => { destroyed = true; },
    setCamera: vi.fn((patch: object) => Object.assign(camera, patch)),
    fitBounds: vi.fn(),
    getLayer: (id: string) => layers.get(id),
    updateLayer: vi.fn(async (id: string, patch: { visible?: boolean }) => {
      const layer = layers.get(id)!;
      if (patch.visible !== undefined) layer.visible = patch.visible;
      return layer;
    }),
    getComponent: (id: string) => components.get(id),
    updateComponent: vi.fn(),
  };
  const invoke = async (name: string, input: object = {}) => tools.get(name)!.execute(input);
  return { map, l7: map as unknown as L7Map, document, registerTool, tools, layers, components, invoke };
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
    await invoke('set_view', { bounds: [[10, 20], [12, 25]], padding: [8, 16] });
    expect(map.fitBounds).toHaveBeenCalledWith([[10, 20], [12, 25]], { padding: [8, 16] });
    await invoke('set_view', { bounds: [[10, 20], [12, 25]], padding: [8] });
    expect(map.fitBounds).toHaveBeenCalledWith([[10, 20], [12, 25]], { padding: [8] });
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

  it('delegates only configured basemap operations and sets popup text', async () => {
    const { l7, map, tools, invoke } = setup();
    const setPreset = vi.fn();
    await registerWebMCP(l7, {
      layers: [roads, { id: 'areas', type: 'polygon' }],
      basemap: { presets: ['light', 'dark'], setPreset }, popupId: 'result',
    });
    expect(tools.has('query_data')).toBe(false);
    await expect(invoke('set_basemap_preset', { preset: 'unknown' })).rejects.toThrow('Unknown basemap preset');
    await invoke('set_basemap_preset', { preset: 'light' });
    expect(setPreset).toHaveBeenCalledExactlyOnceWith('light');
    await invoke('show_popup', { coordinates: [1, 2], text: '<b>2</b>' });
    expect(map.updateComponent).toHaveBeenCalledWith('result', { visible: true, coordinates: [1, 2], content: '<b>2</b>' });
  });

  it('describes a layer without declared fields as an empty field list', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [{ id: 'areas', type: 'polygon' }] });
    await expect(invoke('describe_data', { layerId: 'areas' })).resolves.toEqual({ layerId: 'areas', fields: [] });
  });

  it('applies query defaults, validates limits and filters, and strips unauthorized row fields', async () => {
    const { l7, invoke } = setup();
    const query = vi.fn<NonNullable<WebMCPLayer['query']>>()
      .mockReturnValue([{ speed: 21, private: 'hidden', class: 'primary' }, { speed: 18 }, { other: 1 }]);
    await registerWebMCP(l7, { layers: [{ ...roads, query }] });

    const rows = await invoke('query_data', { layerId: 'roads' }) as { rows: Array<Record<string, unknown>> };
    expect(query).toHaveBeenLastCalledWith(null, 20);
    expect(rows.rows).toEqual([{ speed: 21, class: 'primary' }, { speed: 18 }, {}]);

    await expect(invoke('query_data', { layerId: 'roads', limit: 0 })).rejects.toThrow('limit must be an integer from 1 to 50');
    await expect(invoke('query_data', { layerId: 'roads', limit: 51 })).rejects.toThrow('limit must be an integer from 1 to 50');
    await expect(invoke('query_data', { layerId: 'roads', limit: 1.5 })).rejects.toThrow('limit must be an integer from 1 to 50');
    await expect(invoke('query_data', { layerId: 'roads', limit: Number.NaN })).rejects.toThrow('limit must be an integer from 1 to 50');

    const bareQuery = vi.fn<NonNullable<WebMCPLayer['query']>>().mockReturnValue([{ speed: 1, class: 'x' }]);
    await registerWebMCP(l7, { layers: [{ id: 'areas', type: 'polygon', query: bareQuery }] });
    await expect(invoke('query_data', { layerId: 'areas' })).resolves.toEqual({ layerId: 'areas', rows: [{}] });
  });

  it('rejects queries and filters on layers or fields that are not exposed', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [{ ...roads, query: vi.fn() }, { id: 'areas', type: 'polygon' }] });
    await expect(invoke('query_data', { layerId: 'areas' })).rejects.toThrow('Layer does not support data queries');
    await expect(invoke('query_data', { layerId: 'roads', filter: { field: 'secret', op: 'eq', value: 1 } }))
      .rejects.toThrow('Unknown field');
    await expect(invoke('query_data', { layerId: 'roads', filter: { field: 'speed', op: 'eq', value: 'fast' } }))
      .rejects.toThrow('Invalid value for field "speed"');
    await expect(invoke('query_data', { layerId: 'roads', filter: { field: 'speed', op: 'between', min: 10, max: 5 } }))
      .rejects.toThrow('between requires a numeric field and min <= max');
    await expect(invoke('query_data', { layerId: 'roads', filter: { field: 'class', op: 'between', min: 1, max: 5 } }))
      .rejects.toThrow('between requires a numeric field and min <= max');
    await expect(invoke('query_data', { layerId: 'roads', filter: 'speed > 10' })).rejects.toThrow('Expected a filter object or null');
  });

  it('accepts valid eq and between filters for exposed fields', async () => {
    const { l7, invoke } = setup();
    const query = vi.fn<NonNullable<WebMCPLayer['query']>>().mockReturnValue([]);
    await registerWebMCP(l7, { layers: [{ ...roads, query }] });
    expect(await invoke('query_data', { layerId: 'roads', filter: { field: 'speed', op: 'eq', value: 30 } }))
      .toEqual({ layerId: 'roads', rows: [] });
    expect(query).toHaveBeenLastCalledWith({ field: 'speed', op: 'eq', value: 30 }, 20);
    await invoke('query_data', { layerId: 'roads', filter: { field: 'speed', op: 'between', min: 10, max: 40 } });
    expect(query).toHaveBeenLastCalledWith({ field: 'speed', op: 'between', min: 10, max: 40 }, 20);
    await invoke('query_data', { layerId: 'roads', filter: { field: 'class', op: 'eq', value: null } });
    expect(query).toHaveBeenLastCalledWith({ field: 'class', op: 'eq', value: null }, 20);
  });

  it('runs buffer analysis with a positive distance and rejects invalid operations', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [stations] });
    await expect(invoke('run_spatial_analysis', { layerId: 'stations', operation: 'buffer', distanceMeters: 500 }))
      .resolves.toMatchObject({ summary: { count: 2 }, data: { features: [
        { geometry: { type: 'Polygon' } }, { geometry: { type: 'Polygon' } },
      ] } });
    await expect(invoke('run_spatial_analysis', { layerId: 'stations', operation: 'buffer', distanceMeters: 0 }))
      .rejects.toThrow('Expected a positive buffer distance in meters');
    await expect(invoke('run_spatial_analysis', { layerId: 'stations', operation: 'buffer', distanceMeters: -5 }))
      .rejects.toThrow('Expected a positive buffer distance in meters');
    await expect(invoke('run_spatial_analysis', { layerId: 'stations', operation: 'buffer', distanceMeters: Number.NaN }))
      .rejects.toThrow('Expected a positive buffer distance in meters');
    await expect(invoke('run_spatial_analysis', { layerId: 'stations', operation: 'dissolve' }))
      .rejects.toThrow('Unknown spatial analysis operation');
  });

  it('counts each point once across overlapping polygons and requires both inputs to be exposed', async () => {
    const { l7, invoke, layers } = setup();
    const polygon = {
      type: 'Feature' as const, properties: {},
      geometry: { type: 'Polygon' as const, coordinates: [[[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]] },
    };
    await registerWebMCP(l7, { layers: [roads, stations, {
      id: 'areas', type: 'polygon', analysisData: { type: 'FeatureCollection', features: [polygon, polygon] },
    }] });
    const input = { operation: 'count_within', layerId: 'stations', areaLayerId: 'areas' };
    await expect(invoke('run_spatial_analysis', input)).resolves.toEqual({ summary: { count: 1 } });
    await expect(invoke('run_spatial_analysis', { ...input, areaLayerId: 'private' })).rejects.toThrow('Unknown or unavailable');
    await expect(invoke('run_spatial_analysis', { ...input, areaLayerId: 'roads' })).rejects.toThrow('Analysis data is unavailable');
    layers.delete('stations');
    await expect(invoke('run_spatial_analysis', input)).rejects.toThrow('Unknown or unavailable');
  });

  it('accepts literal style values and rejects out-of-range or malformed ones', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [roads, { ...roads, id: 'areas', type: 'polygon', editable: ['opacity', 'fill', 'radius'] }] });
    expect(await invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: '#ff0000' }))
      .toEqual({ layerId: 'roads', property: 'stroke', value: '#ff0000' });
    expect(await invoke('set_layer_style', { layerId: 'roads', property: 'strokeWidth', value: 4 }))
      .toMatchObject({ value: 4 });
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: 42 }))
      .rejects.toThrow('Expected a hex color');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: 'not-a-color' }))
      .rejects.toThrow();
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'strokeWidth', value: -1 }))
      .rejects.toThrow('Expected a non-negative strokeWidth');
    await expect(invoke('set_layer_style', { layerId: 'areas', property: 'opacity', value: 1.5 }))
      .rejects.toThrow('opacity must be between 0 and 1');
    await expect(invoke('set_layer_style', { layerId: 'areas', property: 'opacity', value: { field: 'speed', fallback: 1, scale: { type: 'linear', domain: [0, 10], range: [0, 1] } } }))
      .rejects.toThrow('opacity only accepts a constant');
  });

  it('validates field-mapped styles for linear, threshold and ordinal scales', async () => {
    const { l7, invoke } = setup();
    await registerWebMCP(l7, { layers: [roads] });
    const linear = { field: 'speed', fallback: '#aaa', scale: { type: 'linear', domain: [0, 100], range: ['#0f0', '#f00'] } };
    const linearResult = await invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: linear });
    expect(linearResult).toMatchObject({ value: { ...linear, scale: { ...linear.scale, clamp: true } } });

    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'speed', fallback: '#aaa', scale: 'linear' } }))
      .rejects.toThrow('A field style requires a scale');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'speed', fallback: '#aaa', scale: { type: 'linear' } } }))
      .rejects.toThrow('A scale requires domain and range arrays');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'speed', fallback: '#aaa', scale: { type: 'linear', domain: [50, 0], range: ['#0f0', '#f00'] } } }))
      .rejects.toThrow('A numeric scale requires an increasing numeric domain');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'speed', fallback: '#aaa', scale: { type: 'linear', domain: [0, 50, 100], range: ['#0f0', '#f00'] } } }))
      .rejects.toThrow('Invalid domain or range');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'class', fallback: '#aaa', scale: { type: 'ordinal', domain: ['a'], range: ['#0f0', '#f00'] } } }))
      .rejects.toThrow('ordinal requires one output per matching category');
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: { field: 'speed', fallback: '#aaa', scale: { type: 'ordinal', domain: [10, 20], range: ['#0f0', '#f00'] } } }))
      .resolves.toMatchObject({ value: { field: 'speed', fallback: '#aaa', scale: { type: 'ordinal', domain: [10, 20], range: ['#0f0', '#f00'] } } });

    const ordinal = { field: 'class', fallback: '#aaa', scale: { type: 'ordinal', domain: ['primary', 'motorway'], range: ['#0f0', '#f00'] } };
    await expect(invoke('set_layer_style', { layerId: 'roads', property: 'stroke', value: ordinal }))
      .resolves.toMatchObject({ value: ordinal });
  });

  it('rejects registration for a destroyed or failed map without disturbing an active registration', async () => {
    const active = setup({ rejectDuplicate: true });
    await registerWebMCP(active.l7, { layers: [roads] });
    expect(active.tools.size).toBe(6);

    const destroyedMap = setup({ rejectDuplicate: true });
    destroyedMap.map.getContainer = () => ({ ownerDocument: active.document });
    destroyedMap.map.destroy();
    await expect(registerWebMCP(destroyedMap.l7, { layers: [roads] })).rejects.toThrow('Camera is not ready');
    expect(active.tools.size).toBe(6);
    expect(await active.invoke('get_view')).toMatchObject({ longitude: 1, latitude: 2, zoom: 3 });

    const failedMap = setup({ rejectDuplicate: true });
    failedMap.map.getContainer = () => ({ ownerDocument: active.document });
    failedMap.map.ready = Promise.reject(new Error('init failed'));
    await expect(registerWebMCP(failedMap.l7, { layers: [roads] })).rejects.toThrow('init failed');
    expect(active.tools.size).toBe(6);
  });

  it('aborts in-flight async tool calls when disposed', async () => {
    const { l7, tools } = setup();
    let resolveQuery!: (rows: readonly Record<string, number>[]) => void;
    let rejectFilter!: (error: Error) => void;
    const dispose = await registerWebMCP(l7, {
      layers: [{
        ...roads,
        query: () => new Promise((resolve) => { resolveQuery = resolve; }),
        setFilter: () => new Promise((_, reject) => { rejectFilter = reject; }),
      }],
    });

    const queryCall = tools.get('query_data')!.execute({ layerId: 'roads' }) as Promise<unknown>;
    const filterCall = tools.get('set_layer_filter')!.execute({ layerId: 'roads', filter: null }) as Promise<unknown>;
    dispose();
    await expect(queryCall).rejects.toThrow();
    await expect(filterCall).rejects.toThrow();
    resolveQuery([{ speed: 42 }]);
    rejectFilter(new Error('late failure'));
    await Promise.resolve();

    const syncAbort = setup();
    const disposeSync = await registerWebMCP(syncAbort.l7, {
      layers: [{ ...roads, query: () => { disposeSync(); return Promise.resolve([{ speed: 1 }]); } }],
    });
    await expect(syncAbort.invoke('query_data', { layerId: 'roads' })).rejects.toThrow();
  });

  it('rejects in-flight analysis results on dispose', async () => {
    const { l7, invoke } = setup();
    const dispose = await registerWebMCP(l7, { layers: [stations] });
    const pending = invoke('run_spatial_analysis', { layerId: 'stations', operation: 'buffer', distanceMeters: 500 });
    dispose();
    await expect(pending).rejects.toThrow();
  });

  it('replaces prior registrations on the same modelContext and isolates separate documents', async () => {
    const first = setup({ rejectDuplicate: true });
    const second = setup({ rejectDuplicate: true });
    second.map.getContainer = () => ({ ownerDocument: first.document });

    const disposeFirst = await registerWebMCP(first.l7, {
      layers: [{ ...roads, query: vi.fn(() => []) }],
      popupId: 'result',
    });
    expect(first.tools.has('query_data')).toBe(true);
    expect(first.tools.has('show_popup')).toBe(true);

    const disposeSecond = await registerWebMCP(second.l7, { layers: [{ id: 'areas', type: 'polygon' }] });
    expect(first.tools.has('query_data')).toBe(false);
    expect(first.tools.has('show_popup')).toBe(false);
    expect(first.tools.has('get_view')).toBe(true);

    disposeFirst();
    expect(first.tools.has('get_view')).toBe(true);

    const otherDoc = setup({ rejectDuplicate: true });
    await registerWebMCP(otherDoc.l7, { layers: [roads] });
    disposeSecond();
    expect(first.tools.size).toBe(0);
    expect(otherDoc.tools.has('get_view')).toBe(true);
  });

  it('cancels an earlier concurrent registration when superseded during ready or registerTool', async () => {
    const first = setup({ rejectDuplicate: true });
    const second = setup({ rejectDuplicate: true });
    second.map.getContainer = () => ({ ownerDocument: first.document });
    let resolveFirst!: () => void;
    first.map.ready = new Promise<void>((resolve) => { resolveFirst = resolve; });

    const pendingFirst = registerWebMCP(first.l7, { layers: [roads] });
    await registerWebMCP(second.l7, { layers: [{ id: 'areas', type: 'polygon' }] });
    resolveFirst();
    (await pendingFirst)();

    expect(await first.invoke('list_layers')).toEqual({ layers: [
      { id: 'areas', label: 'areas', type: 'polygon', visible: true, editable: [], filterable: false },
    ] });

    const midFirst = setup({ rejectDuplicate: true });
    const midSecond = setup({ rejectDuplicate: true });
    midSecond.map.getContainer = () => ({ ownerDocument: midFirst.document });
    let supersede!: Promise<() => void>;
    midFirst.registerTool.mockImplementationOnce(async (tool, { signal }) => {
      midFirst.tools.set(tool.name, tool);
      signal.addEventListener('abort', () => midFirst.tools.delete(tool.name));
      supersede = registerWebMCP(midSecond.l7, { layers: [{ id: 'areas', type: 'polygon' }] });
      await supersede;
    });
    await registerWebMCP(midFirst.l7, { layers: [roads] });
    await supersede;
    expect(await midFirst.invoke('list_layers')).toEqual({ layers: [
      { id: 'areas', label: 'areas', type: 'polygon', visible: true, editable: [], filterable: false },
    ] });
  });

  it('rejects tools for removed layers or popups at entry without rejecting already-started host callbacks', async () => {
    const { l7, layers, components, invoke } = setup();
    let resolveQuery!: (rows: readonly Record<string, number>[]) => void;
    let resolveFilter!: () => void;

    await registerWebMCP(l7, {
      layers: [
        {
          ...roads,
          query: () => new Promise((resolve) => { resolveQuery = resolve; }),
          setFilter: () => new Promise((resolve) => { resolveFilter = resolve; }),
        },
        { id: 'areas', type: 'polygon' },
      ],
      popupId: 'result',
    });

    const pendingQuery = invoke('query_data', { layerId: 'roads' });
    const pendingFilter = invoke('set_layer_filter', { layerId: 'roads', filter: null });
    layers.delete('roads');
    resolveQuery([{ speed: 60 }]);
    resolveFilter();

    await expect(pendingQuery).resolves.toEqual({ layerId: 'roads', rows: [{ speed: 60 }] });
    await expect(pendingFilter).resolves.toEqual({ layerId: 'roads', filter: null });

    await expect(invoke('set_layer_visibility', { layerId: 'roads', visible: false })).rejects.toThrow('Unknown or unavailable');
    await expect(invoke('query_data', { layerId: 'roads' })).rejects.toThrow('Unknown or unavailable');
    await expect(invoke('set_layer_filter', { layerId: 'roads', filter: null })).rejects.toThrow('Unknown or unavailable');

    components.delete('result');
    await expect(invoke('show_popup', { coordinates: [1, 2], text: 'hi' })).rejects.toThrow('popup is unavailable');
  });
});

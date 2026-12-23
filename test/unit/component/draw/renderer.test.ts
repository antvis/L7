import { describe, expect, it, vi } from 'vitest';
import { DrawRenderer, type DrawRenderState } from '../../../../src/component/draw/renderer';
import type { DrawConfig } from '../../../../src/component/draw';
import type { LayerConfig } from '../../../../src/layer';
import type { Accessor, AccessorValue } from '../../../../src/layer/utils';
import type { Feature, FeatureCollection } from '../../../../src/source';

function createRenderer(options: Partial<DrawConfig> = {}, state: DrawRenderState = {
  features: [], selected: new Set(), mode: 'select',
}) {
  const layers = new Map<string, LayerConfig>();
  const map = {
    addLayer: vi.fn(async (config: LayerConfig) => { layers.set(config.id, config); }),
    getLayer: (id: string) => layers.get(id),
    updateLayer: vi.fn<(id: string, patch: { data: FeatureCollection }) => Promise<void>>(),
    removeLayer: vi.fn(),
    unproject: vi.fn(),
  };
  const onError = vi.fn();
  const renderer = new DrawRenderer(
    map as unknown as ConstructorParameters<typeof DrawRenderer>[0],
    () => ({ id: 'editor', type: 'draw', ...options }),
    () => state,
    onError,
  );
  const layer = <T extends LayerConfig['type']>(id: string) => layers.get(`editor-${id}`) as Extract<LayerConfig, { type: T }>;
  return { renderer, map, layer, layers, onError };
}

function value<T>(accessor: AccessorValue<T> | undefined, properties: Record<string, unknown> = {}) {
  return typeof accessor === 'function' ? (accessor as Accessor<T>)({ properties, index: 0 }, 0) : accessor;
}

describe('DrawRenderer', () => {
  it('adds and removes the five internal layers in order', async () => {
    const { renderer, map } = createRenderer();
    await renderer.initialize();
    const layers = [
      ['editor-polygon', 10_000],
      ['editor-line', 10_001],
      ['editor-point', 10_002],
      ['editor-handles', 10_003],
      ['editor-measurements', 10_004],
    ];
    expect(map.addLayer.mock.calls).toEqual(layers.map(([id, zIndex]) => [expect.objectContaining({ id, zIndex })]));

    renderer.destroy();
    expect(map.removeLayer.mock.calls).toEqual(layers.map(([id]) => [id]));
  });

  it('removes only layers it added before an initialization failure', async () => {
    const { renderer, map } = createRenderer();
    map.addLayer.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Duplicate layer'));
    await expect(renderer.initialize()).rejects.toThrow('Duplicate layer');
    renderer.destroy();
    expect(map.removeLayer.mock.calls).toEqual([['editor-polygon']]);
  });

  it('renders distinguishable draft, selected, hover, and snap styles', async () => {
    const selected: Feature = { id: 'area', geometry: { type: 'Polygon', coordinates: [[[0, 0], [2, 0], [2, 2], [0, 0]]] } };
    const { renderer, layer } = createRenderer({ snapping: { showGuides: true } }, {
      mode: 'edit', primary: selected, selected: new Set(['area']), snapGuide: [3, 3],
      features: [selected, { id: 'point', geometry: { type: 'Point', coordinates: [4, 3] } }], hoveredId: 'point',
    });
    await renderer.initialize();

    const polygon = layer<'polygon'>('polygon');
    const [area] = (polygon.data as FeatureCollection).features;
    expect(value(polygon.fill, area.properties!)).toBe('#f59e0b55');
    expect(value(polygon.fill, { _drawDraft: true })).toBe('#f59e0b55');
    expect(value(polygon.fill, { _drawHovered: true })).toBe('#1677ff44');
    expect(value(polygon.fill)).toBe('#1677ff44');
    expect(value(polygon.stroke, area.properties!)).toBe('#d97706');
    expect(value(polygon.strokeWidth)).toBe(2);

    const points = layer<'point'>('point');
    expect((points.data as FeatureCollection).features[0].properties?._drawHovered).toBe(true);
    expect(value(points.radius)).toBe(5);
    expect(value(points.fill, { _drawHovered: true })).toBe('#1677ff');
    expect(value(points.fill)).toBe('#1677ff');

    const handles = layer<'point'>('handles');
    const handleStyles = (handles.data as FeatureCollection).features.map(({ properties }) => [
      properties?._drawHandle, value(handles.radius, properties!), value(handles.fill, properties!),
    ]);
    expect(handleStyles).toEqual(expect.arrayContaining([
      ['vertex', 5, '#f59e0b'], ['midpoint', 4, '#ffffff'], ['snap', 5, '#06b6d4'],
    ]));
    expect(value(handles.stroke)).toBe('#d97706');

    const guide = layer<'line'>('line');
    expect(value(guide.stroke, { _drawGuide: true })).toBe('#06b6d4');
    expect(value(guide.stroke, { _drawDraft: true })).toBe('#d97706');
    expect(value(guide.strokeWidth)).toBe(2);
    expect(value(guide.strokeDasharray, { _drawDraft: true })).toEqual([5, 4]);
    expect(value(guide.strokeDasharray)).toBeNull();
  });

  it('labels segments, totals, and polygon area without labeling hidden measurement states', async () => {
    const route: Feature = { id: 'route', geometry: { type: 'LineString', coordinates: [[0, 0], [1, 0], [1, 1]] } };
    const area: Feature = { id: 'area', geometry: { type: 'MultiPolygon', coordinates: [[[[2, 0], [3, 0], [3, 1], [2, 0]]]] } };
    const options: Partial<DrawConfig> = {
      measure: { distance: { showTotal: true }, area: { showWhen: ['selected'] } },
      styles: { measurementFontSize: 14, measurementColor: '#246801' },
    };
    const { renderer, layer, map } = createRenderer(options, {
      mode: 'select', features: [route, area, { ...area, id: 'inactive' }], selected: new Set(['area']),
    });
    await renderer.initialize();
    const measurements = layer<'text'>('measurements');
    expect((measurements.data as FeatureCollection).features.map(({ properties }) => value(measurements.text, properties!)))
      .toEqual(['111.20 km', '111.20 km', 'Total: 222.39 km', '6181.86 km²']);
    expect(value(measurements.fontSize)).toBe(14);
    expect(value(measurements.fill)).toBe('#246801');

    options.measure = { distance: false, area: { showWhen: ['selected'] } };
    renderer.scheduleRender();
    await expect.poll(() => map.updateLayer.mock.lastCall?.[1].data.features.map(({ properties }) => properties?.text))
      .toEqual(['6181.86 km²']);
  });

  it('reports a failed layer update and can render again', async () => {
    const { renderer, map, onError } = createRenderer();
    await renderer.initialize();
    renderer.invalidateConfig();
    map.updateLayer.mockRejectedValueOnce('Update failed');
    renderer.scheduleRender();
    await expect.poll(() => onError.mock.lastCall?.[0].message).toBe('Update failed');
    renderer.scheduleRender();
    await expect.poll(() => map.updateLayer.mock.lastCall?.[0]).toBe('editor-measurements');
  });

  it('skips unchanged data, missing layer hosts, and renders after destruction', async () => {
    const { renderer, map, layers } = createRenderer();
    await renderer.initialize();

    renderer.scheduleRender();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(map.updateLayer).not.toHaveBeenCalled();

    layers.delete('editor-polygon');
    renderer.invalidateConfig();
    renderer.scheduleRender();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(map.updateLayer).not.toHaveBeenCalled();

    renderer.destroy();
    renderer.scheduleRender();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(map.updateLayer).not.toHaveBeenCalled();
  });

  it('handles empty drafts and measures completed draft lines', async () => {
    const empty = createRenderer({}, {
      mode: 'line', features: [], selected: new Set(), draft: { mode: 'line', coordinates: [] },
    });
    await empty.renderer.initialize();
    expect((empty.layer<'line'>('line').data as FeatureCollection).features).toEqual([]);

    const measured = createRenderer({
      measure: {
        distance: {
          showWhen: ['draft'], showSegment: false, showTotal: true,
          format: (distance) => `${Math.round(distance)} m`,
        },
      },
    }, {
      mode: 'line', features: [], selected: new Set(),
      draft: { mode: 'line', coordinates: [[0, 0], [1, 0]] },
    });
    await measured.renderer.initialize();
    const labels = (measured.layer<'text'>('measurements').data as FeatureCollection).features;
    expect(labels.map(({ properties }) => properties?.text)).toEqual(['Total: 111195 m']);
  });

  it('stops an in-flight render when destroyed', async () => {
    const { renderer, map } = createRenderer();
    await renderer.initialize();
    renderer.invalidateConfig();
    let finishUpdate!: () => void;
    map.updateLayer.mockImplementationOnce(() => new Promise<void>((resolve) => { finishUpdate = resolve; }));

    renderer.scheduleRender();
    await expect.poll(() => map.updateLayer.mock.calls.length).toBe(1);
    renderer.destroy();
    finishUpdate();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(map.updateLayer).toHaveBeenCalledTimes(1);
  });
});

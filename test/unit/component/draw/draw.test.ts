// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Draw } from '../../../../src/component/draw';
import type { DrawConfig } from '../../../../src/component/draw';
import type { LayerConfig, LayerUpdate } from '../../../../src/layer';
import type { Map as L7Map } from '../../../../src/map';
import type { Feature, FeatureCollection, Position } from '../../../../src/source';

const point = (id: string, coordinates: Position): Feature => ({ id, geometry: { type: 'Point', coordinates } });
const line = (id: string, coordinates: Position[]): Feature => ({ id, geometry: { type: 'LineString', coordinates } });
const data = (...features: Feature[]): FeatureCollection => ({ type: 'FeatureCollection', features });

let mounted: Draw | undefined;

function mount(config: Partial<DrawConfig> = {}) {
  const container = document.createElement('div');
  const overlay = container.appendChild(document.createElement('div'));
  document.body.append(container);
  container.tabIndex = 4;
  container.style.touchAction = 'pan-y';
  // Synthetic events do not have an active native pointer to capture.
  const captured = new Set<number>();
  container.setPointerCapture = (id) => { captured.add(id); };
  container.hasPointerCapture = (id) => captured.has(id);
  container.releasePointerCapture = (id) => { captured.delete(id); };

  const layers = new Map<string, LayerConfig>();
  const host = {
    getContainer: () => container,
    project: ([x, y]: Position) => [x * 20, y * 20] as Position,
    unproject: vi.fn(([x, y]: Position): Position | null => [x / 20, y / 20]),
    addLayer: vi.fn(async (layer: LayerConfig) => { layers.set(layer.id, layer); }),
    getLayer: (id: string) => layers.get(id),
    updateLayer: vi.fn(async (id: string, patch: LayerUpdate) => {
      layers.set(id, { ...layers.get(id), ...patch } as LayerConfig);
    }),
    removeLayer: (id: string) => layers.delete(id),
  };
  const map = host as unknown as L7Map;
  const draw = new Draw(map, overlay, { id: 'draw', type: 'draw', ...config });
  mounted = draw;

  function emit(type: string, [x, y]: Position, options: PointerEventInit = {}) {
    const init = { bubbles: true, cancelable: true, clientX: x * 20, clientY: y * 20, ...options };
    const event = type.startsWith('pointer')
      ? new PointerEvent(type, { pointerType: 'mouse', pointerId: 1, ...init })
      : new MouseEvent(type, init);
    container.dispatchEvent(event);
    return event.defaultPrevented;
  }

  function tap(at: Position, options: PointerEventInit = {}) {
    emit('pointerdown', at, options);
    emit('pointerup', at, options);
    emit('click', at, options);
  }

  function drag(from: Position, to: Position, options: PointerEventInit = {}) {
    emit('pointerdown', from, options);
    emit('pointermove', to, options);
    emit('pointerup', to, options);
  }

  function key(key: string, options: KeyboardEventInit = {}) {
    return !container.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options }));
  }

  function button(label: string) {
    return overlay.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;
  }

  function rendered(suffix: string) {
    const layer = layers.get(`draw-${suffix}`);
    return layer && 'data' in layer ? (layer.data as FeatureCollection | undefined)?.features ?? [] : [];
  }

  return { button, captured, container, drag, draw, emit, host, key, layers, map, overlay, rendered, tap };
}

afterEach(() => {
  mounted?.destroy();
  mounted = undefined;
  document.body.replaceChildren();
});

describe('Draw', () => {
  it('owns one toolbar per map and restores the host on destroy', async () => {
    const { draw, map, overlay, container, layers, button, emit, key } = mount();
    const ready = vi.fn();
    const destroy = vi.fn();
    draw.on('ready', ready);
    draw.on('destroy', destroy);
    expect(() => new Draw(map, overlay, { id: 'other', type: 'draw' })).toThrow('Only one Draw per map');
    await draw.initialize();
    await expect.poll(() => ready.mock.calls.length).toBe(1);
    expect([...layers.keys()]).toEqual(['draw-polygon', 'draw-line', 'draw-point', 'draw-handles', 'draw-measurements']);
    draw.setMode('point');
    expect(button('Point').getAttribute('aria-pressed')).toBe('true');
    expect(button('Undo').disabled).toBe(true);
    expect(container.style.touchAction).toBe('none');

    const custom = vi.fn();
    draw.update({ buttons: ['select', { id: 'export', label: 'Export', icon: 'E', onClick: custom }], keyboard: false });
    expect(container.tabIndex).toBe(4);
    expect(key('Escape')).toBe(false);
    button('Export').click();
    expect(custom).toHaveBeenCalledWith({ map, event: expect.any(MouseEvent) });
    button('Select').click();
    expect(draw.getMode()).toBe('select');
    draw.update({ keyboard: true, buttons: [] });
    expect(container.tabIndex).toBe(0);
    expect(overlay.querySelector<HTMLElement>('.l7-draw-host')?.hidden).toBe(true);

    draw.destroy();
    draw.destroy();
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(layers.size).toBe(0);
    expect(overlay.children).toHaveLength(0);
    expect(container.tabIndex).toBe(4);
    expect(container.style.touchAction).toBe('pan-y');
    expect(emit('click', [2, 2])).toBe(false);
    expect(() => new Draw(map, overlay, { id: 'next', type: 'draw' }).destroy()).not.toThrow();
  });

  it('updates drawing hints and ends a line with Enter or cancels with Esc', () => {
    const { draw, emit, key, overlay, tap } = mount({ mode: 'line' });
    const events: string[] = [];
    for (const name of ['drawstart', 'drawend', 'create', 'drawabort'] as const) draw.on(name, () => events.push(name));
    const helper = overlay.querySelector<HTMLElement>('.l7-draw-helper')!;
    emit('pointermove', [2, 2]);
    expect(helper.textContent).toBe('Click to start.');
    tap([2, 2]);
    expect(helper.textContent).toBe('Click to add a vertex.');
    expect(draw.getModeState()).toBe('drawing');
    expect(emit('contextmenu', [3, 2])).toBe(true);
    tap([4, 2]);
    const hint = document.createElement('strong');
    hint.textContent = 'Finish';
    draw.setHint(hint);
    expect(helper.firstChild).toBe(hint);
    expect(key('Enter')).toBe(true);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([[2, 2], [4, 2]]);
    expect(draw.getModeState()).toBe('ready');
    draw.setMode('line');
    tap([3, 3]);
    draw.removeLastPoint();
    expect(draw.getModeState()).toBe('ready');
    tap([3, 3]);
    expect(key('Escape')).toBe(true);
    expect(draw.getAll().features).toHaveLength(1);
    expect(events).toEqual(['drawstart', 'drawend', 'create', 'drawstart', 'drawstart', 'drawabort']);
  });

  it('routes built-in and custom removal buttons through the public Draw API', () => {
    const { draw, button, key } = mount({ data: data(point('a', [1, 2]), point('b', [3, 4])) });
    const deleteSelected = vi.spyOn(draw, 'deleteSelected');
    const deleteAll = vi.spyOn(draw, 'deleteAll');
    const events: unknown[] = [];
    for (const name of ['delete', 'clear', 'change'] as const) {
      draw.on(name, ({ action, features }) => events.push([name, action, features?.map(({ id }) => id)]));
    }

    draw.selectFeature('a');
    button('Delete').click();
    expect(deleteSelected).toHaveBeenCalledTimes(1);
    expect(draw.getAll().features.map(({ id }) => id)).toEqual(['b']);
    expect(events.splice(0)).toEqual([['delete', undefined, ['a']], ['change', 'delete', undefined]]);

    draw.selectFeature('b');
    expect(key('Delete')).toBe(true);
    expect(deleteSelected).toHaveBeenCalledTimes(2);
    expect(draw.getAll().features).toHaveLength(0);
    expect(events.splice(0)).toEqual([['delete', undefined, ['b']], ['change', 'delete', undefined]]);

    expect(draw.undo()).toBe(true);
    events.length = 0;
    button('Clear').click();
    expect(deleteAll).toHaveBeenCalledTimes(1);
    expect(events.splice(0)).toEqual([['clear', undefined, ['b']], ['change', 'clear', undefined]]);

    expect(draw.undo()).toBe(true);
    events.length = 0;
    draw.update({ buttons: [{ id: 'custom-clear', label: 'Clear all', icon: 'C', onClick: () => draw.deleteAll() }] });
    button('Clear all').click();
    expect(deleteAll).toHaveBeenCalledTimes(2);
    expect(draw.getAll().features).toHaveLength(0);
    expect(events).toEqual([['clear', undefined, ['b']], ['change', 'clear', undefined]]);
  });

  it('updates data, bounds, and selection through the public API with undo', () => {
    const { draw } = mount();
    const changes: string[] = [];
    draw.on('change', ({ action }) => { changes.push(action!); });
    expect(draw.add(line('route', [[1, 2], [5, 4]]))).toEqual(['route']);
    draw.setFeatureProperty('route', 'name', 'Walk');
    expect(draw.get('route')).toMatchObject({ properties: { name: 'Walk' } });
    expect(draw.getAll({ bbox: true }).features[0]).toMatchObject({ bbox: [1, 2, 5, 4] });
    expect(draw.getAll().features[0]).not.toHaveProperty('bbox');
    draw.selectFeature('route');
    draw.set(data(point('stop', [2, 3])));
    expect(draw.getPrimary()).toBeUndefined();
    draw.selectFeatures(['stop']);
    draw.clearSelection();
    expect(draw.getSelectedIds()).toEqual([]);
    draw.delete(['missing', 'stop']);
    expect(draw.getAll().features).toEqual([]);
    expect(draw.undo()).toBe(true);
    draw.selectFeature('stop');
    draw.deleteSelected();
    expect(draw.getAll().features).toEqual([]);
    expect(changes).toEqual(['add', 'propertychange', 'set', 'delete', 'undo', 'delete']);
  });

  it('keeps failed mutations out of history and treats zero as a selectable ID', async () => {
    const { draw, rendered } = mount({ data: data({ ...point('stop', [2, 3]), id: 0 }) });
    await draw.initialize();
    draw.selectFeature(0);
    expect(draw.getPrimary()?.id).toBe(0);
    await expect.poll(() => rendered('handles')).toMatchObject([
      { geometry: { type: 'Point', coordinates: [2, 3] }, properties: { _drawHandle: 'vertex' } },
    ]);
    draw.add(point('b', [4, 5]));
    expect(() => draw.add(point('b', [6, 7]))).toThrow('Duplicate feature ID: b');
    expect(() => draw.setFeatureProperty('b', 'invalid', () => true)).toThrow();
    expect(draw.get('b')?.properties?.invalid).toBeUndefined();
    expect(draw.undo()).toBe(true);
    expect(draw.getAll().features.map((feature) => feature.id)).toEqual([0]);
    expect(draw.canUndo()).toBe(false);
  });

  it('can update the editor mid-gesture without leaving an edit or box selection active', async () => {
    const route = line('a', [[2, 2], [4, 2]]);
    const { draw, emit, key, button, captured, overlay } = mount({ data: data(route), hints: { edit: 'Drag to move.' } });
    await draw.initialize();
    draw.selectFeature('a');
    emit('pointermove', [2, 2]);
    expect(overlay.querySelector('.l7-draw-helper')?.textContent).toBe('Drag to move.');
    emit('pointerdown', [2, 2]);
    emit('pointermove', [2, 4]);
    draw.update({ mode: 'select' });
    expect(captured.size).toBe(0);
    expect(draw.get('a')?.geometry.coordinates).toEqual(route.geometry.coordinates);

    emit('pointerdown', [0, 0], { shiftKey: true });
    draw.update({ history: 0 });
    expect(key('Escape')).toBe(true);
    expect(captured.size).toBe(0);
    expect(draw.getSelectedIds()).toEqual(['a']);
    expect(key('Escape')).toBe(true);
    expect(draw.getSelectedIds()).toEqual([]);
    expect(draw.undo()).toBe(false);
    expect(draw.redo()).toBe(false);
    expect(key('z', { ctrlKey: true })).toBe(false);
    expect(button('Clear').disabled).toBe(true);
    expect(draw.get('a')).toBeDefined();
    button('Edit').click();
    button('Clear').click();
    expect(draw.getAll().features).toEqual([]);
    draw.update({ mode: 'static', data: data(route), history: 1 });
    draw.selectFeatures(['a']);
    draw.selectFeature('a');
    draw.appendCoordinates([[0, 0]]);
    expect(draw.getMode()).toBe('static');
    expect(draw.getSelectedIds()).toEqual([]);
  });

  it('returns to select after drawing without enabling editing controls', async () => {
    const route = line('route', [[2, 2], [4, 2], [6, 2]]);
    const { draw, tap, drag, emit, key, button, rendered, overlay, container } = mount({
      data: data(route), mode: 'select', hints: { edit: 'Drag to move.' }, modeOptions: { point: { continueDrawing: false } },
    });
    await draw.initialize();
    draw.add(point('a', [1, 4]));
    draw.add(point('b', [3, 4]));
    expect(draw.undo()).toBe(true);

    tap([4, 2]);
    expect(draw.getSelectedIds()).toEqual(['route']);
    drag([4, 2], [4, 3]);
    expect(draw.get('route')?.geometry.coordinates).toEqual(route.geometry.coordinates);
    expect(container.classList.contains('l7-draw-cursor-grab')).toBe(false);
    expect(rendered('handles')).toEqual([]);
    expect(overlay.querySelector<HTMLElement>('.l7-draw-helper')?.hidden).toBe(true);
    expect(emit('contextmenu', [4, 2])).toBe(false);

    expect(draw.canUndo()).toBe(true);
    expect(draw.canRedo()).toBe(true);
    for (const label of ['Delete', 'Clear', 'Undo', 'Redo']) {
      expect(button(label).disabled).toBe(true);
      button(label).dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    expect(key('Delete')).toBe(false);
    expect(key('Backspace')).toBe(false);
    expect(key('z', { ctrlKey: true })).toBe(false);
    expect(key('z', { metaKey: true, shiftKey: true })).toBe(false);
    expect(draw.getAll().features.map((feature) => feature.id)).toEqual(['route', 'a']);

    button('Point').click();
    expect(button('Undo').disabled).toBe(true);
    expect(key('z', { ctrlKey: true })).toBe(false);
    tap([5, 4]);
    expect(draw.getAll().features).toHaveLength(3);
    expect(draw.getMode()).toBe('select');
    expect(button('Delete').disabled).toBe(true);
    draw.delete('route');
    expect(draw.get('route')).toBeUndefined();
    expect(draw.undo()).toBe(true);
    expect(draw.get('route')).toBeDefined();
    expect(draw.redo()).toBe(true);

    const selected = draw.getSelectedIds();
    button('Edit').click();
    expect(draw.getSelectedIds()).toEqual(selected);
    expect(button('Undo').disabled).toBe(false);
    expect(button('Clear').disabled).toBe(false);
    expect(button('Edit').getAttribute('aria-pressed')).toBe('true');
  });

  it('supports box selection and drag drawing from select mode', () => {
    const { draw, emit, captured } = mount({
      data: data(point('a', [2, 2])), mode: 'select', modeOptions: { rectangle: { interaction: 'drag' } },
    });
    emit('pointerdown', [0, 0], { shiftKey: true });
    expect(captured.has(1)).toBe(true);
    emit('pointermove', [3, 3]);
    emit('pointerup', [3, 3]);
    expect(draw.getSelectedIds()).toEqual(['a']);

    draw.setMode('rectangle');
    emit('pointerdown', [4, 4]);
    emit('pointermove', [5, 5]);
    expect(captured.has(1)).toBe(true);
    emit('pointerup', [5, 5]);
    expect(draw.getMode()).toBe('select');
    expect(draw.getPrimary()?.properties?.drawType).toBe('rectangle');
    expect(captured.size).toBe(0);
  });

  it('reports invalid drafts and respects limits when adding coordinates', () => {
    const { draw, emit, tap } = mount({ maxCount: 2 });
    const error = vi.fn();
    draw.on('error', error);
    draw.setMode('line');
    tap([1, 1]);
    emit('dblclick', [1, 1]);
    expect(error.mock.lastCall?.[0]).toMatchObject({ phase: 'finish', error: expect.any(Error) });
    expect(draw.getModeState()).toBe('drawing');
    draw.setMode('line', { maxPoints: 2 });
    draw.appendCoordinates([[1, 1], [3, 2], [5, 3]]);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([[1, 1], [3, 2]]);

    draw.setMode('point');
    draw.appendCoordinates([[2, 4], [3, 5]]);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([2, 4]);
    draw.setMode('polygon');
    draw.appendCoordinates([[1, 1], [3, 1], [3, 3]]);
    expect(draw.finishDrawing()).toBeUndefined();
    expect(error.mock.lastCall?.[0].error.message).toBe('[l7] Drawing limit reached');
    expect(draw.getAll().features).toHaveLength(2);
  });

  it('closes polygons at the first vertex and does not hit a hole', async () => {
    const { draw, emit, rendered, tap } = mount({ mode: 'polygon' });
    await draw.initialize();
    tap([1, 1]);
    await expect.poll(() => rendered('point')[0]?.properties?._drawDraft).toBe(true);
    tap([9, 1]);
    await expect.poll(() => rendered('line')[0]?.properties?._drawDraft).toBe(true);
    tap([9, 9]);
    tap([1, 9]);
    emit('pointermove', [1, 1]);
    tap([1, 1]);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([[[1, 1], [9, 1], [9, 9], [1, 9], [1, 1]]]);

    const geometry = {
      type: 'Polygon' as const,
      coordinates: [
        [[1, 1], [9, 1], [9, 9], [1, 9], [1, 1]],
        [[3, 3], [3, 7], [7, 7], [7, 3], [3, 3]],
      ] as Position[][],
    };
    draw.update({ data: data({ id: 'area', geometry }) });
    tap([2, 2]);
    expect(draw.getSelectedIds()).toEqual(['area']);
    tap([5, 5]);
    expect(draw.getSelectedIds()).toEqual([]);
    tap([1, 5]);
    expect(draw.getSelectedIds()).toEqual(['area']);
  });

  it('limits clicks, ignores compatibility duplicates, and releases rectangle and line drags', () => {
    const { draw, tap, emit, drag, captured } = mount({ maxCount: 3 });
    const errors = vi.fn();
    draw.on('error', errors);
    draw.setMode('point');
    tap([1, 1]);
    tap([1, 1]);
    expect(draw.getAll().features).toHaveLength(1);

    draw.setMode('rectangle', { interaction: 'click-or-drag' });
    tap([2, 2]);
    tap([4, 4]);
    expect(draw.getPrimary()?.properties?.drawType).toBe('rectangle');
    expect(captured.size).toBe(0);

    draw.setMode('line', { interaction: 'drag', dragSample: { interval: 0, distance: 10 } });
    tap([4, 1]);
    expect(draw.getModeState()).toBe('ready');
    emit('pointerdown', [4, 1]);
    emit('pointermove', [4.02, 1]);
    expect(draw.getModeState()).toBe('ready');
    emit('pointermove', [5, 1]);
    emit('pointermove', [6, 2]);
    emit('pointerup', [6, 2]);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([[4, 1], [6, 2]]);
    expect(captured.size).toBe(0);

    draw.setMode('point');
    tap([7, 7]);
    expect(errors.mock.lastCall?.[0].error.message).toBe('[l7] Drawing limit reached');
    draw.off('error', errors);
    draw.deleteAll();
    draw.setMode('circle', { interaction: 'click-or-drag', steps: 6 });
    drag([3, 3], [4, 3]);
    expect(draw.getPrimary()?.geometry.coordinates[0]).toHaveLength(7);
  });

  it('edits vertices as individual transactions and rolls back cancelled edits', () => {
    const feature = line('route', [[1, 2], [3, 2], [5, 2]]);
    const { draw, drag, tap, emit, key, captured } = mount({ data: data(feature) });
    const added = vi.fn();
    const removed = vi.fn();
    draw.on('vertexadd', added);
    draw.on('vertexremove', removed);
    draw.selectFeature('route');
    emit('pointermove', [1, 2]);
    tap([2, 2]);
    expect(added).toHaveBeenCalledTimes(1);
    expect(draw.get('route')?.geometry.coordinates).toEqual([[1, 2], [2, 2], [3, 2], [5, 2]]);
    drag([2, 2], [2, 3]);
    expect(draw.get('route')?.geometry.coordinates).toEqual([[1, 2], [2, 3], [3, 2], [5, 2]]);
    expect(emit('contextmenu', [2, 3])).toBe(true);
    expect(removed).toHaveBeenCalledTimes(1);
    expect(draw.get('route')?.geometry.coordinates).toEqual(feature.geometry.coordinates);
    expect(key('z', { ctrlKey: true })).toBe(true);
    expect(draw.get('route')?.geometry.coordinates).toHaveLength(4);
    expect(key('z', { metaKey: true, shiftKey: true })).toBe(true);
    expect(draw.get('route')?.geometry.coordinates).toHaveLength(3);

    emit('pointerdown', [1, 2]);
    emit('pointermove', [1, 4]);
    expect(draw.get('route')?.geometry.coordinates).not.toEqual(feature.geometry.coordinates);
    emit('pointercancel', [1, 4]);
    expect(draw.get('route')?.geometry.coordinates).toEqual(feature.geometry.coordinates);
    expect(captured.size).toBe(0);

    expect(emit('contextmenu', [3, 2])).toBe(true);
    expect(draw.get('route')?.geometry.coordinates).toEqual([[1, 2], [5, 2]]);
  });

  it('keeps a circle preview while dragging and cancels both the preview and draft with Esc', async () => {
    const { draw, emit, key, rendered } = mount({ modeOptions: { circle: { interaction: 'drag', steps: 6 } } });
    await draw.initialize();
    draw.setMode('circle');
    emit('pointerdown', [3, 3]);
    emit('pointermove', [4, 3]);
    await expect.poll(() => rendered('polygon')[0]?.geometry.coordinates[0]).toHaveLength(7);
    expect(key('Escape')).toBe(true);
    await expect.poll(() => rendered('polygon')).toEqual([]);
    expect(draw.getModeState()).toBe('ready');
    expect(draw.getAll().features).toEqual([]);
  });

  it('box-selects, moves, deletes, and restores a group atomically', async () => {
    const { draw, drag, tap, emit, key, rendered, button, container } = mount({
      data: data(point('a', [2, 2]), line('b', [[3, 4], [5, 4]]), point('c', [8, 8])),
    });
    await draw.initialize();
    emit('pointerdown', [0, 0], { shiftKey: true });
    emit('pointermove', [5, 5], { pointerId: 2 });
    emit('pointermove', [5, 5]);
    await expect.poll(() => rendered('polygon').map((feature) => feature.id)).toEqual(['draw-box-select']);
    emit('pointerup', [5, 5], { pointerId: 2 });
    emit('pointerup', [5, 5]);
    expect(draw.getSelectedIds()).toEqual(['a', 'b']);
    tap([4, 4], { shiftKey: true });
    expect(draw.getSelectedIds()).toEqual(['a']);
    tap([4, 4], { shiftKey: true });
    expect(draw.getSelectedIds()).toEqual(['a', 'b']);
    emit('pointermove', [8, 8]);
    expect(container.classList.contains('l7-draw-cursor-grab')).toBe(true);
    drag([2, 2], [3, 2]);
    expect(draw.getSelectedFeatures().map(({ geometry }) => geometry.coordinates)).toEqual([[3, 2], [[4, 4], [6, 4]]]);
    expect(button('Undo').disabled).toBe(false);
    button('Undo').click();
    expect(draw.get('a')?.geometry.coordinates).toEqual([2, 2]);
    button('Redo').click();
    expect(draw.get('b')?.geometry.coordinates).toEqual([[4, 4], [6, 4]]);
    button('Delete').click();
    expect(draw.getAll().features.map((feature) => feature.id)).toEqual(['c']);
    expect(draw.canUndo()).toBe(true);
    expect(draw.canRedo()).toBe(false);
    draw.undo();
    draw.selectFeatures(['a', 'b']);
    expect(key('Backspace')).toBe(true);
    button('Clear').click();
    expect(draw.getAll().features).toEqual([]);
  });

  it('keeps touch drawing and editing independent of keyboard shortcuts', () => {
    const { draw, tap, emit, key, container, captured } = mount({ mode: 'line', keyboard: false });
    const touch = { pointerType: 'touch' };
    emit('pointerdown', [2, 2], touch);
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) {
      expect(emit(type, [7, 7], { ...touch, pointerId: 2 })).toBe(true);
    }
    emit('pointerup', [2, 2], touch);
    tap([4, 2], touch);
    tap([4, 2], touch);
    expect(draw.getPrimary()?.geometry.coordinates).toEqual([[2, 2], [4, 2]]);
    tap([6, 6], touch);
    expect(draw.getPrimary()).toBeUndefined();

    emit('pointerdown', [3, 2], touch);
    expect(captured.has(1)).toBe(true);
    emit('pointermove', [3, 3], touch);
    expect(key('Escape')).toBe(false);
    emit('pointercancel', [3, 3], touch);
    expect(captured.size).toBe(0);
    expect(container.style.touchAction).toBe('pan-y');
    expect(draw.getAll().features[0].geometry.coordinates).toEqual([[2, 2], [4, 2]]);
  });

  it('snaps to configured data and clears guides when snapping is disabled', async () => {
    const { draw, tap, emit, rendered, host } = mount({
      mode: 'line', snapping: {
        showGuides: true, toMidpoint: true, toLine: false,
        data: () => data(line('snap', [[2, 2], [4, 2]])),
        toCustom: ([x, y]) => x > 6 ? [7, y] : null,
      },
    });
    const snap = vi.fn();
    const unsnap = vi.fn();
    draw.on('snap', snap);
    draw.on('unsnap', unsnap);
    await draw.initialize();
    tap([1, 1]);
    emit('pointermove', [3, 2.2]);
    expect(snap.mock.lastCall?.[0].position).toEqual([3, 2]);
    await expect.poll(() => rendered('handles').some((item) => item.id === 'draw-snap-guide')).toBe(true);
    emit('pointermove', [6.8, 3]);
    expect(snap.mock.lastCall?.[0].position).toEqual([7, 3]);
    draw.update({ snapping: false });
    expect(unsnap.mock.lastCall?.[0].position).toEqual([7, 3]);
    await expect.poll(() => rendered('handles')).toEqual([]);

    host.unproject.mockReturnValueOnce(null);
    emit('click', [4, 4]);
    draw.abortDrawing();
    expect(draw.getAll().features).toEqual([]);
  });

  it('aborts active drawing when hidden and ignores controls while unavailable', () => {
    const { draw, tap, button, overlay } = mount({ mode: 'line' });
    const aborted = vi.fn();
    draw.on('drawabort', aborted);
    tap([1, 1]);
    expect(draw.getModeState()).toBe('drawing');

    draw.update({ visible: false });
    expect(aborted).toHaveBeenCalledTimes(1);
    expect(draw.getModeState()).toBe('ready');
    expect(overlay.querySelector<HTMLElement>('.l7-draw-host')?.hidden).toBe(true);
    button('Point').click();
    expect(draw.getMode()).toBe('line');

    draw.update({ visible: true, mode: 'static' });
    button('Point').click();
    expect(draw.getMode()).toBe('static');
    expect(() => draw.refresh()).not.toThrow();
  });

  it('reports renderer failures through the public error event', async () => {
    const { draw, host } = mount();
    const error = vi.fn();
    draw.on('error', error);
    await draw.initialize();
    host.updateLayer.mockRejectedValueOnce(new Error('Layer update failed'));

    draw.update({ styles: { lineWidth: 3 } });

    await expect.poll(() => error.mock.lastCall?.[0].error.message).toBe('Layer update failed');
  });

  it('snaps draft vertices to configured angles when no feature target is closer', () => {
    const { draw, tap, emit } = mount({
      mode: 'line',
      snapping: { toCoordinate: false, toLine: false, toDegree: { degree: 90 } },
    });
    tap([1, 1]);
    emit('pointermove', [3, 1.2]);
    tap([3, 1.2]);
    draw.finishDrawing();

    const coordinates = draw.getPrimary()?.geometry.coordinates as Position[];
    expect(coordinates[1][0]).toBeGreaterThan(3);
    expect(coordinates[1][1]).toBeCloseTo(1);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { DrawEditor } from '../../../../src/component/draw/editor';
import type { DrawConfig, DrawEventName } from '../../../../src/component/draw/types';
import { getHandles } from '../../../../src/component/draw/utils';
import type { Feature } from '../../../../src/source';

function createEditor(config: Partial<DrawConfig> = {}): DrawEditor {
  const noOp = () => {};
  return new DrawEditor(() => ({ id: 'editor', type: 'draw', ...config }), {
    isDestroyed: () => false,
    cancelGesture: noOp,
    clearDraftGesture: noOp,
    clearHover: noOp,
    clearSnapFeedback: noOp,
    updateCursor: noOp,
    updateInput: noOp,
    updateToolbar: noOp,
    render: noOp,
  });
}

describe('DrawEditor', () => {
  it('finishes and removes a draft with the same ordered events and payloads', () => {
    const editor = createEditor({ mode: 'line' });
    const events: string[] = [];
    const observed: DrawEventName[] = [
      'drawstart', 'drawend', 'create', 'change', 'modechange', 'select', 'selectionchange', 'delete',
    ];
    for (const event of observed) {
      editor.on(event, ({ action }) => events.push(action ? `${event}:${action}` : event));
    }
    editor.appendCoordinates([[0, 0], [1, 1]]);
    expect(editor.getModeState()).toBe('drawing');
    const feature = editor.finishDrawing()!;
    expect(feature.geometry).toEqual({ type: 'LineString', coordinates: [[0, 0], [1, 1]] });
    expect(editor.getSelectedIds()).toEqual([feature.id]);
    expect(events).toEqual([
      'drawstart', 'drawend', 'create', 'change:create', 'modechange', 'select', 'selectionchange',
    ]);

    events.length = 0;
    editor.on('delete', ({ data, features }) => {
      expect(data.features).toEqual([]);
      expect(features).toEqual([feature]);
    });
    editor.delete([feature.id!]);
    expect(events).toEqual(['selectionchange', 'delete', 'change:delete']);
    expect(editor.undo()).toBe(true);
    expect(editor.getAll().features).toEqual([feature]);
  });

  it('rolls back the whole selection when one edit fails, and undoes a successful group edit once', () => {
    const features: Feature[] = [
      { type: 'Feature', id: 'a', geometry: { type: 'Point', coordinates: [0, 0] }, properties: {} },
      { type: 'Feature', id: 'b', geometry: { type: 'Point', coordinates: [1, 1] }, properties: {} },
    ];
    let reject = true;
    const editor = createEditor({
      data: { type: 'FeatureCollection', features },
      modeOptions: { point: { validate: (feature, { phase }) => !(reject && feature.id === 'b' && phase === 'commit') } },
    });
    editor.selectFeatures(['a', 'b']);
    const move = () => {
      editor.beginEdit(editor.primaryFeature!, [1, 1]);
      editor.previewEdit([2, 3]);
      expect(editor.getAll().features.map(({ geometry }) => geometry.coordinates)).toEqual([[1, 2], [2, 3]]);
      editor.finishEdit();
    };

    move();
    expect(editor.getAll().features).toEqual(features);
    expect(editor.canUndo()).toBe(false);

    reject = false;
    move();
    expect(editor.undo()).toBe(true);
    expect(editor.getAll().features).toEqual(features);
    expect(editor.canUndo()).toBe(false);
    expect(editor.redo()).toBe(true);
    expect(editor.getAll().features.map(({ geometry }) => geometry.coordinates)).toEqual([[1, 2], [2, 3]]);
  });

  it('keeps no-op commands and missing targets out of history', () => {
    const editor = createEditor({ mode: 'line' });
    expect(editor.finishDrawing()).toBeUndefined();
    editor.removeLastPoint();
    editor.previewDraft([1, 1]);
    editor.delete('missing');
    expect(editor.undo()).toBe(false);

    editor.add({ id: 'point', geometry: { type: 'Point', coordinates: [0, 0] } });
    editor.beginEdit(editor.get('point')!, [0, 0]);
    editor.previewEdit([0, 0]);
    editor.cancelEdit();
    expect(editor.get('point')?.geometry.coordinates).toEqual([0, 0]);
  });

  it('appends multiple points while point mode is configured to continue', () => {
    const editor = createEditor({ mode: 'point' });
    editor.appendCoordinates([[0, 0], [1, 1], [2, 2]]);

    expect(editor.getMode()).toBe('point');
    expect(editor.getAll().features.map(({ geometry }) => geometry.coordinates))
      .toEqual([[0, 0], [1, 1], [2, 2]]);
  });

  it('reports provisional, finish, and minimum-size validation failures', () => {
    const provisional = createEditor({
      mode: 'line',
      modeOptions: { line: { validate: (_feature, { phase }) => phase !== 'provisional' } },
    });
    const provisionalError = vi.fn();
    provisional.on('error', provisionalError);
    provisional.addTapVertex('line', [0, 0]);
    expect(provisional.currentDraft).toBeUndefined();
    expect(provisionalError.mock.lastCall?.[0]).toMatchObject({ phase: 'provisional' });

    const finish = createEditor({
      mode: 'line',
      modeOptions: { line: { validate: (_feature, { phase }) => phase !== 'finish' } },
    });
    const finishError = vi.fn();
    finish.on('error', finishError);
    finish.appendCoordinates([[0, 0], [1, 1]]);
    expect(finish.finishDrawing()).toBeUndefined();
    expect(finish.currentDraft).toBeDefined();
    expect(finishError.mock.lastCall?.[0]).toMatchObject({ phase: 'finish' });

    const rectangle = createEditor({ mode: 'rectangle' });
    const sizeError = vi.fn();
    rectangle.on('error', sizeError);
    rectangle.startSampledDraft('rectangle', [2, 2], [3, 3]);
    rectangle.previewDraft([2, 2], true);
    expect(rectangle.finishDrawing()).toBeUndefined();
    expect(sizeError.mock.lastCall?.[0].error.message).toBe('[l7] Shape size must be positive');
  });

  it('rejects invalid handle edits and protects minimum vertex counts', () => {
    const route: Feature = {
      id: 'route',
      geometry: { type: 'LineString', coordinates: [[0, 0], [2, 0]] },
    };
    const editor = createEditor({
      data: { type: 'FeatureCollection', features: [route] },
      modeOptions: { line: { validate: (_feature, { phase }) => phase !== 'commit' } },
    });
    const errors = vi.fn();
    editor.on('error', errors);
    const handles = getHandles(route, true);
    const midpoint = handles.find(({ kind }) => kind === 'midpoint')!;
    expect(editor.beginHandleEdit(midpoint, midpoint.coordinates)).toBeUndefined();
    expect(editor.get('route')?.geometry.coordinates).toEqual([[0, 0], [2, 0]]);

    editor.removeVertexAt(handles[0]);
    expect(errors.mock.lastCall?.[0].error.message).toBe('[l7] Minimum vertex count reached');
    expect(editor.canUndo()).toBe(false);
  });

  it('does not mutate state after destruction', () => {
    const render = vi.fn();
    const editor = new DrawEditor(() => ({ id: 'editor', type: 'draw', mode: 'line' }), {
      isDestroyed: () => true,
      cancelGesture: vi.fn(),
      clearDraftGesture: vi.fn(),
      clearHover: vi.fn(),
      clearSnapFeedback: vi.fn(),
      updateCursor: vi.fn(),
      updateInput: vi.fn(),
      updateToolbar: vi.fn(),
      render,
    });

    editor.setMode('polygon');
    expect(editor.getMode()).toBe('line');
    expect(editor.finishDrawing()).toBeUndefined();
    expect(render).not.toHaveBeenCalled();
  });
});

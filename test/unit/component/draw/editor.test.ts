import { describe, expect, it } from 'vitest';
import { DrawEditor } from '../../../../src/component/draw/editor';
import type { DrawConfig, DrawEventName } from '../../../../src/component/draw/types';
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
    updateTouchAction: noOp,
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
    editor.removeFeatures('selected', true);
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
});

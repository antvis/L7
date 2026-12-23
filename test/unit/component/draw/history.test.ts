import { describe, expect, it } from 'vitest';
import { DrawHistory } from '../../../../src/component/draw/history';
import type { FeatureCollection } from '../../../../src/source';

function data(count: number): FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: Array.from({ length: count }, (_, index) => ({
      type: 'Feature', id: index, geometry: { type: 'Point', coordinates: [index, index] },
    })),
  };
}

describe('DrawHistory', () => {
  it('undoes and redoes cloned snapshots', () => {
    const history = new DrawHistory();
    history.record(data(0));
    history.record(data(1));
    expect(history.canUndo).toBe(true);
    expect(history.undo(data(2))?.features).toHaveLength(1);
    expect(history.canRedo).toBe(true);
    expect(history.redo(data(1))?.features).toHaveLength(2);
    expect(history.canRedo).toBe(false);
  });

  it('shrinks existing snapshots when the maximum size changes', () => {
    const history = new DrawHistory(3);
    history.record(data(0));
    history.record(data(1));
    history.record(data(2));
    history.setMaxSize(1);
    expect(history.undo(data(3))?.features).toHaveLength(2);
    expect(history.canUndo).toBe(false);
  });

  it('limits history size and clears redo after a new record', () => {
    const history = new DrawHistory(1);
    history.record(data(0));
    history.record(data(1));
    expect(history.undo(data(2))?.features).toHaveLength(1);
    expect(history.canUndo).toBe(false);
    history.record(data(3));
    expect(history.canRedo).toBe(false);
  });

  it('returns undefined for undo and redo on empty stacks', () => {
    const history = new DrawHistory();
    history.setMaxSize();
    expect(history.undo(data(0))).toBeUndefined();
    expect(history.redo(data(0))).toBeUndefined();
  });

  it('disables recording and clears redo when history is set to zero', () => {
    const history = new DrawHistory();
    history.record(data(0));
    expect(history.undo(data(1))).toBeDefined();
    expect(history.canRedo).toBe(true);

    history.setMaxSize(0);
    history.record(data(2));
    expect(history.canUndo).toBe(false);
    expect(history.canRedo).toBe(false);
  });
});

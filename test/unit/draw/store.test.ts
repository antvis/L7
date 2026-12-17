import { describe, expect, it } from 'vitest';
import { DrawStore } from '../../../src/draw/store';
import type { Feature } from '../../../src/source';

const point: Feature = {
  type: 'Feature',
  id: 'point-1',
  geometry: { type: 'Point', coordinates: [120, 30] },
  properties: { name: 'before' },
};

describe('DrawStore', () => {
  it('adds, clones, queries and updates features', () => {
    const store = new DrawStore();
    expect(store.add(point)).toEqual(['point-1']);
    point.geometry.coordinates[0] = 0;
    expect(store.get('point-1')?.geometry.coordinates).toEqual([120, 30]);

    const copy = store.get('point-1')!;
    copy.properties!.name = 'outside';
    expect(store.get('point-1')?.properties?.name).toBe('before');

    store.update({ ...copy, properties: { name: 'updated' } });
    expect(store.get('point-1')?.properties?.name).toBe('updated');
    expect(store.getAll().type).toBe('FeatureCollection');
  });

  it('generates ids, accepts MultiPoint and rejects duplicates', () => {
    const store = new DrawStore();
    const [id] = store.add({ geometry: { type: 'Point', coordinates: [0, 0] } });
    expect(id).toMatch(/^draw-/);
    expect(() => store.add(point)).not.toThrow();
    expect(() => store.add(point)).toThrow(/ID 重复/);
    expect(() => store.add({
      geometry: { type: 'MultiPoint', coordinates: [[0, 0]] },
    })).not.toThrow();
  });

  it('clones property values and keeps the store unchanged when cloning fails', () => {
    const store = new DrawStore();
    store.add(point);
    const value = { nested: { count: 1 } };
    store.setProperty('point-1', 'meta', value);
    value.nested.count = 2;
    expect(store.get('point-1')?.properties?.meta).toEqual({ nested: { count: 1 } });

    expect(() => store.setProperty('point-1', 'invalid', () => true)).toThrow(/could not be cloned|DataCloneError/);
    expect(() => store.getAll()).not.toThrow();
    expect(store.get('point-1')?.properties?.invalid).toBeUndefined();
  });

  it('sets properties and deletes one, many and all features', () => {
    const store = new DrawStore();
    store.add(point);
    store.add({ id: 'point-2', geometry: { type: 'Point', coordinates: [1, 1] } });
    store.setProperty('point-1', 'name', 'changed');
    expect(store.get('point-1')?.properties?.name).toBe('changed');
    expect(store.delete('missing')).toEqual([]);
    expect(store.delete(['point-1', 'point-2'])).toHaveLength(2);
    store.add(point);
    store.deleteAll();
    expect(store.length).toBe(0);
  });
});

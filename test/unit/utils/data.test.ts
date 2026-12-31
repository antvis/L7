import { describe, expect, it } from 'vitest';
import { Field, Int32, Struct, Type } from 'apache-arrow';
import { tableFromGeoJSON } from '../../../src/source/geojson';
import type { DataTable } from '../../../src/source/table';
import { getProperties } from '../../../src/utils/data';

describe('getProperties', () => {
  it('omits __proto__ from GeoJSON Struct properties without changing the result prototype', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [0, 0] },
          properties: JSON.parse(
            '{"__proto__": {"polluted": true}, "prototype": "custom-value", "safe": 7, "nested": {"score": 42}}',
          ) as Record<string, unknown>,
        },
      ],
    });

    const result = getProperties(data, 0);
    expect(result).not.toBeNull();
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.prototype.hasOwnProperty.call(result, '__proto__')).toBe(false);
    expect((result as { polluted?: unknown }).polluted).toBeUndefined();
    expect(result?.prototype).toBe('custom-value');
    expect(result?.safe).toBe(7);
    expect((result?.nested as { score: number }).score).toBe(42);
  });

  it('preserves own constructor and prototype fields from Struct properties while skipping __proto__', () => {
    const properties = JSON.parse(
      '{"__proto__": {"polluted": true}, "constructor": "my-feature", "prototype": "custom-value", "safe": 7}',
    ) as Record<string, unknown>;
    const data: DataTable = {
      length: 1,
      arrow: {
        schema: { fields: [new Field('properties', new Struct([]))] },
        getChild: () => ({ get: () => properties }),
      } as unknown as DataTable['arrow'],
    };

    const result = getProperties(data, 0);
    expect(result).toStrictEqual({
      constructor: 'my-feature',
      prototype: 'custom-value',
      safe: 7,
    });
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.prototype.hasOwnProperty.call(result, '__proto__')).toBe(false);
  });

  it('ignores a top-level __proto__ column while preserving constructor, prototype, and regular columns', () => {
    const values: Record<string, unknown> = {
      __proto__: { polluted: true },
      constructor: 'my-feature',
      prototype: 'custom-value',
      safe: 7,
    };
    const data: DataTable = {
      length: 1,
      arrow: {
        schema: {
          fields: [
            new Field('__proto__', new Int32()),
            new Field('constructor', new Int32()),
            new Field('prototype', new Int32()),
            new Field('safe', new Int32()),
          ],
        },
        getChild: (name: string) => ({ get: () => values[name] }),
      } as unknown as DataTable['arrow'],
    };

    const result = getProperties(data, 0);
    expect(result).toStrictEqual({
      constructor: 'my-feature',
      prototype: 'custom-value',
      safe: 7,
    });
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.prototype.hasOwnProperty.call(result, '__proto__')).toBe(false);
  });

  it('returns null when a feature only contains __proto__', () => {
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [0, 0] },
          properties: JSON.parse('{"__proto__": "value"}') as Record<string, unknown>,
        },
      ],
    });

    expect(getProperties(data, 0)).toBeNull();
  });

  it('leaves out properties that a feature does not have', () => {
    const properties = [
      { size: 5, open: true, tags: [1, 2], owner: { id: 1 } },
      { name: 'b' },
      { name: 'c', size: undefined, owner: {} },
      null,
    ];
    const data = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: properties.map((props) => ({
        type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] }, properties: props,
      })),
    });

    expect(getProperties(data, 0)).toMatchObject({ size: 5, open: true });
    expect(getProperties(data, 1)).toEqual({ name: 'b' });
    expect(Object.keys(getProperties(data, 2)!).sort()).toEqual(['name', 'owner']);
    expect((getProperties(data, 2)!.owner as { id: unknown }).id).toBeNull();
    expect(getProperties(data, 3)).toBeNull();
  });

  it('flattens a properties Struct column from a separate apache-arrow instance', () => {
    const real = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [0, 0] },
          properties: { name: 'alpha', count: 3, empty: '' },
        },
      ],
    });
    const fields = real.arrow.schema.fields.map((field) =>
      field.name === 'properties'
        ? { name: field.name, type: { typeId: Type.Struct, children: field.type.children } }
        : field,
    );
    const propsField = fields.find((field) => field.name === 'properties')!;
    expect(propsField.type instanceof Struct).toBe(false);

    const foreign: DataTable = {
      ...real,
      arrow: {
        schema: { fields },
        getChild: (name: string) => real.arrow.getChild(name),
      } as unknown as DataTable['arrow'],
    };

    expect(getProperties(foreign, 0)).toStrictEqual({ name: 'alpha', count: 3 });
  });
});

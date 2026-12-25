import { describe, expect, it } from 'vitest';
import { FixedSizeList, Int32, List, Type, tableFromArrays } from 'apache-arrow';
import {
  extractPointElevations,
  extractPositions,
  readLinePaths,
  readPaths,
  readPolygons,
  type Point,
} from '../../../../src/layer/utils/geometry';
import { tableFromGeoJSON, type DataTable } from '../../../../src/source';

interface ForeignDataType {
  typeId: number;
  listSize?: number;
  children?: Array<{ name: string; type: ForeignDataType }>;
}

/** Strips apache-arrow prototypes from DataType descriptors to simulate a table from a second bundle instance. */
function detachDataType(type: {
  typeId: number;
  listSize?: number;
  children?: ReadonlyArray<{ name: string; type: unknown }>;
}): ForeignDataType {
  return {
    typeId: type.typeId,
    ...(type.listSize !== undefined && { listSize: type.listSize }),
    ...(type.children && {
      children: type.children.map((child) => ({
        name: child.name,
        type: detachDataType(child.type as Parameters<typeof detachDataType>[0]),
      })),
    }),
  };
}

function withForeignGeometryType(data: DataTable, outerTypeId?: number): DataTable {
  const columnName = data.geometryColumn ?? 'geometry';
  const column = data.arrow.getChild(columnName)!;
  const detached = detachDataType(column.type as Parameters<typeof detachDataType>[0]);
  const foreignType = outerTypeId === undefined ? detached : { ...detached, typeId: outerTypeId };
  expect(foreignType instanceof FixedSizeList).toBe(false);
  expect(foreignType instanceof List).toBe(false);
  return {
    ...data,
    arrow: {
      schema: data.arrow.schema,
      getChild: (name: string) =>
        name === columnName
          ? {
              type: foreignType,
              get: (index: number) => column.get(index),
              getChildAt: (index: number) => column.getChildAt(index),
            }
          : data.arrow.getChild(name),
    } as unknown as DataTable['arrow'],
  };
}

describe('geometry utilities (DataType guards)', () => {
  it('extracts 2D and 3D points from a separate apache-arrow instance', () => {
    const points2d = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [120, 30] } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [121, 31] } },
      ],
    }));
    expect([...extractPositions(points2d)]).toEqual([120, 30, 121, 31]);
    expect(extractPointElevations(points2d)).toBeUndefined();

    const points3d = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Point', coordinates: [120, 30, 15] } },
        { type: 'Feature', geometry: { type: 'Point', coordinates: [121, 31, 42] } },
      ],
    }));
    expect([...extractPositions(points3d)]).toEqual([120, 30, 121, 31]);
    expect([...extractPointElevations(points3d)!]).toEqual([15, 42]);
  });

  it('reads LineString and MultiLineString paths from a separate apache-arrow instance', () => {
    const lineString = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'LineString', coordinates: [[0, 0, 5], [1, 1, 10]] } },
      ],
    }));
    expect(readPaths(lineString)).toEqual([[[[0, 0], [1, 1]]]]);
    expect(readLinePaths(lineString)).toEqual([[[[0, 0, 5], [1, 1, 10]]]]);

    const multiLine = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'MultiLineString',
            coordinates: [[[0, 0], [1, 1]], [[2, 2], [3, 3]]],
          },
        },
      ],
    }));
    expect(readPaths(multiLine)).toEqual([[[[0, 0], [1, 1]], [[2, 2], [3, 3]]]]);
  });

  it('reads Polygon and MultiPolygon rings from a separate apache-arrow instance', () => {
    const ring: Point[] = [[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]];
    const hole: Point[] = [[0.5, 0.5], [1.5, 0.5], [1.5, 1.5], [0.5, 1.5], [0.5, 0.5]];
    const polygon = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring, hole] } },
      ],
    }));
    expect(readPolygons(polygon)).toEqual([[[ring, hole]]]);

    const multiPolygon = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: [[ring], [hole]] } },
      ],
    }));
    expect(readPolygons(multiPolygon)).toEqual([[[ring], [hole]]]);
  });

  it('rejects mismatched or non-nested geometry column types with L7 assertions', () => {
    const points = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [0, 0] } }],
    });
    const lines = tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: [[0, 0], [1, 1]] } }],
    });
    const nonNested: DataTable = {
      arrow: tableFromArrays({ geometry: new Int32Array([1]) }),
      geometryColumn: 'geometry',
      length: 1,
    };
    expect(nonNested.arrow.getChild('geometry')?.type).toBeInstanceOf(Int32);

    expect(() => readPaths(points)).toThrow('Expected LineString or MultiLineString geometry');
    expect(() => readPolygons(points)).toThrow('Expected Polygon or MultiPolygon geometry');
    expect(() => extractPositions(lines)).toThrow('Expected Point geometry');
    expect(() => readPaths(nonNested)).toThrow('Expected LineString or MultiLineString geometry');
    expect(() => readPolygons(nonNested)).toThrow('Expected Polygon or MultiPolygon geometry');
    expect(() => extractPositions(nonNested)).toThrow('Expected Point geometry');
  });

  it('preserves outer LargeList compatibility for readPaths and readPolygons', () => {
    const line = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: [[0, 0], [1, 1]] } }],
    }), Type.LargeList);
    expect(readPaths(line)).toEqual([[[[0, 0], [1, 1]]]]);

    const ring: Point[] = [[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]];
    const polygon = withForeignGeometryType(tableFromGeoJSON({
      type: 'FeatureCollection',
      features: [{ type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } }],
    }), Type.LargeList);
    expect(readPolygons(polygon)).toEqual([[[ring]]]);
  });
});

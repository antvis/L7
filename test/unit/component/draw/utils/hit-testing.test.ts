import { describe, expect, it } from 'vitest';
import { featureIntersectsBox, hitFeature } from '../../../../../src/component/draw/utils';
import type { Feature, Position } from '../../../../../src/source';

const project = (position: Position): Position => position;

describe('draw hit testing', () => {
  it('uses projected geometry bounds for box selection and skips unprojectable positions', () => {
    const line: Feature = {
      id: 'line',
      geometry: { type: 'LineString', coordinates: [[-2, -2], [4, 4]] },
    };

    expect(featureIntersectsBox(line, [0, 2, 0, 2], project)).toBe(true);
    expect(featureIntersectsBox(line, [5, 8, 5, 8], project)).toBe(false);
    expect(featureIntersectsBox(line, [0, 2, 0, 2], () => null)).toBe(false);
  });

  it('hits the topmost point or line within the pixel tolerance', () => {
    const point: Feature = { id: 'point', geometry: { type: 'Point', coordinates: [2, 2] } };
    const multiPoint: Feature = {
      id: 'multi-point',
      geometry: { type: 'MultiPoint', coordinates: [[8, 8], [3, 2]] },
    };
    const line: Feature = {
      id: 'line',
      geometry: { type: 'MultiLineString', coordinates: [[[0, 0], [10, 0]]] },
    };

    expect(hitFeature([point, multiPoint], [2.8, 2], 0.3, project)?.id).toBe('multi-point');
    expect(hitFeature([line], [5, 0.4], 0.5, project)?.id).toBe('line');
    expect(hitFeature([line], [5, 2], 0.5, project)).toBeUndefined();
    expect(hitFeature([line], [5, 0], 0.5, (position) => position[0] === 0 ? null : position)).toBeUndefined();
  });

  it('hits polygon interiors and edges while excluding holes', () => {
    const polygon: Feature = {
      id: 'polygon',
      geometry: {
        type: 'Polygon',
        coordinates: [
          [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
          [[3, 3], [7, 3], [7, 7], [3, 7], [3, 3]],
        ],
      },
    };
    const multiPolygon: Feature = {
      id: 'multi-polygon',
      geometry: {
        type: 'MultiPolygon',
        coordinates: [[[[20, 20], [25, 20], [25, 25], [20, 25], [20, 20]]]],
      },
    };

    expect(hitFeature([polygon], [2, 2], 0.1, project)?.id).toBe('polygon');
    expect(hitFeature([polygon], [5, 5], 0.1, project)).toBeUndefined();
    expect(hitFeature([polygon], [0, 5], 0.1, project)?.id).toBe('polygon');
    expect(hitFeature([multiPolygon], [22, 22], 0.1, project)?.id).toBe('multi-polygon');
  });
});

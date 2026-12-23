import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 5 };
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f4f7fa', interactive: false },
    layers: [],
    async afterAdd(map) {
      const draw = await map.addComponent({
        id: 'editor', type: 'draw', offsetX: 16, offsetY: 16,
        measure: {
          distance: { showSegment: false, showTotal: true },
          area: {},
        },
        data: {
          type: 'FeatureCollection',
          features: [
            { id: 'area', geometry: { type: 'Polygon', coordinates: [[[-6, -2], [-2, -4], [1, 1], [-4, 4], [-6, -2]]] } },
            { id: 'route', geometry: { type: 'LineString', coordinates: [[2, -4], [5, -1], [3, 3], [7, 4]] } },
            { id: 'stop', geometry: { type: 'Point', coordinates: [7, 4] } },
          ],
        },
      });
      draw.selectFeature('area');
      for (let frame = 0; frame < 60; frame++) {
        if (map.getLayer('editor-handles')?.data?.length === 8
          && map.getLayer('editor-measurements')?.data?.length === 2) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('Draw selection and measurement layers did not render');
    },
  };
}

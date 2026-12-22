import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [174, 19] as [number, number], zoom: 0 };

  return {
    camera,
    map: { ...camera, type: 'globe', backgroundColor: '#152622', interactive: false },
    layers: [{
      id: 's2',
      type: 's2',
      field: 'cell',
      data: [
        { cell: '64', color: '#e7bc72' },
        { cell: '6c', color: '#428882' },
        { cell: '74', color: '#da825e' },
        { cell: '7c', color: '#78b5bf' },
      ],
      fill: { field: 'color' },
      stroke: '#203934',
      strokeWidth: 1.5,
    }],
  } satisfies VisualCase;
}

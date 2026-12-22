import type { ModelPrimitiveData } from '../../../../src';
import '../../../../src/loader/model';
import type { VisualCase } from '../types';

function box(width: number, depth: number, bottom: number, top: number): number[] {
  const x = width / 2;
  const z = depth / 2;
  const points = [
    [-x, bottom, -z],
    [x, bottom, -z],
    [x, top, -z],
    [-x, top, -z],
    [-x, bottom, z],
    [x, bottom, z],
    [x, top, z],
    [-x, top, z],
  ];
  const faces = [
    [0, 1, 2, 0, 2, 3],
    [5, 4, 7, 5, 7, 6],
    [4, 0, 3, 4, 3, 7],
    [1, 5, 6, 1, 6, 2],
    [3, 2, 6, 3, 6, 7],
  ];
  return faces.flatMap((face) => face.flatMap((index) => points[index]));
}

function pyramid(width: number, depth: number, bottom: number, top: number): number[] {
  const x = width / 2;
  const z = depth / 2;
  const points = [
    [-x, bottom, -z],
    [x, bottom, -z],
    [x, bottom, z],
    [-x, bottom, z],
  ];
  const tip = [0, top, 0];
  return [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
  ].flatMap(([a, b]) => [...points[a], ...points[b], ...tip]);
}

export function createCase(): VisualCase {
  const primitives: ModelPrimitiveData[] = [
    { positions: box(6, 6, 0, 2), color: '#245da8' },
    { positions: box(4.4, 4.4, 2, 8), color: '#39a7e8' },
    { positions: box(3.2, 3.2, 8, 12), color: '#9edfff' },
    { positions: pyramid(3.2, 3.2, 12, 17), color: '#ff6b2c' },
  ];
  const camera = {
    center: [121.49, 31.24] as [number, number],
    zoom: 13.4,
    pitch: 62,
    bearing: -24,
  };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e7eaf3', interactive: false },
    layers: [
      {
        id: 'model',
        type: 'model',
        data: { primitives },
        coordinates: [121.49, 31.24],
        scale: 70,
        rotation: [0, 0, 24],
      },
    ],
  };
}

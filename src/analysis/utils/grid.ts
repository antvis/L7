import type { Position } from '../types';

const worldWidth = 40075016.686;
const maxLatitude = 85.05112878;

export function toGrid(position: number[]): Position {
  const [longitude, latitude] = position;
  const radians = Math.max(-maxLatitude, Math.min(maxLatitude, latitude)) * Math.PI / 180;
  return [longitude * worldWidth / 360, Math.asinh(Math.tan(radians)) * worldWidth / (2 * Math.PI)];
}

export function fromGrid([x, y]: Position): Position {
  return [x * 360 / worldWidth, Math.atan(Math.sinh(y * 2 * Math.PI / worldWidth)) * 180 / Math.PI];
}

export function gridCell([x, y]: Position, size: number, shape: 'square' | 'hexagon'): Position {
  if (shape === 'square') return [Math.floor(x / size), Math.floor(y / size)];

  // Round in cube coordinates, then keep the two axial coordinates.
  const q = (Math.sqrt(3) / 3 * x - y / 3) / size;
  const r = (2 * y / 3) / size;
  const s = -q - r;
  let qi = Math.round(q);
  let ri = Math.round(r);
  const si = Math.round(s);
  const dq = Math.abs(qi - q);
  const dr = Math.abs(ri - r);
  const ds = Math.abs(si - s);

  if (dq > dr && dq > ds) qi = -ri - si;
  else if (dr > ds) ri = -qi - si;

  return [qi, ri];
}

export function cellRing([i, j]: Position, size: number, shape: 'square' | 'hexagon'): Position[] {
  let vertices: Position[];
  if (shape === 'square') {
    const x = i * size;
    const y = j * size;
    vertices = [[x, y], [x + size, y], [x + size, y + size], [x, y + size]];
  } else {
    const x = Math.sqrt(3) * (i + j / 2) * size;
    const y = 1.5 * j * size;
    vertices = Array.from({ length: 6 }, (_, index) => {
      const angle = (index + 0.5) * Math.PI / 3;
      return [x + size * Math.cos(angle), y + size * Math.sin(angle)];
    });
  }

  return [...vertices, vertices[0]].map(fromGrid);
}

import type { PointCloudData } from '@antv/l7';
import type { VisualCase } from './types';

function addPoint(
  positions: number[],
  colors: number[],
  x: number,
  y: number,
  z: number,
  color: [number, number, number],
): void {
  positions.push(x, y, z);
  colors.push(...color);
}

function createCityCloud(): PointCloudData {
  const positions: number[] = [];
  const colors: number[] = [];
  for (let y = -300; y <= 300; y += 10) {
    for (let x = -300; x <= 300; x += 10) {
      const z = 3 + Math.sin(x / 45) * 2 + Math.cos(y / 60) * 2;
      addPoint(positions, colors, x, y, z, [36, 100, 150]);
    }
  }

  for (let row = -2; row <= 2; row++) {
    for (let column = -2; column <= 2; column++) {
      const centerX = column * 105;
      const centerY = row * 105;
      const height = 45 + ((row + 2) * 31 + (column + 2) * 17) % 105;
      const halfWidth = 24 + ((row + column + 8) % 3) * 5;
      for (let z = 5; z <= height; z += 4) {
        const ratio = z / height;
        const color: [number, number, number] = [
          35 + Math.round(120 * ratio),
          120 + Math.round(100 * ratio),
          220 + Math.round(35 * ratio),
        ];
        for (let offset = -halfWidth; offset <= halfWidth; offset += 4) {
          addPoint(positions, colors, centerX + offset, centerY - halfWidth, z, color);
          addPoint(positions, colors, centerX + offset, centerY + halfWidth, z, color);
          addPoint(positions, colors, centerX - halfWidth, centerY + offset, z, color);
          addPoint(positions, colors, centerX + halfWidth, centerY + offset, z, color);
        }
      }
    }
  }
  return { positions, colors };
}

export function createPointCloudCase(lod = false): VisualCase {
  const data = createCityCloud();
  return {
    camera: { center: [121.49, 31.24], zoom: 14.2, pitch: 62, bearing: -28 },
    layers: [{
      id: 'point-cloud',
      type: 'point-cloud',
      data: { positions: [] },
      coordinates: [121.49, 31.24],
      pointSize: 1,
      lod,
    }],
    afterAdd: async (map) => {
      await map.setData('point-cloud', data);
      await map.updateLayer('point-cloud', { pointSize: 2.4 });
    },
  };
}

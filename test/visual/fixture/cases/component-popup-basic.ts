import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const landmarks: [number, number][] = [
    [109, 34],
    [117, 40],
  ];
  const camera = { center: [113, 37] as [number, number], zoom: 4.5 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#f5eadd', interactive: false },
    layers: [
      {
        id: 'landmarks',
        type: 'point',
        radius: 8,
        fill: '#d23c67',
        data: {
          type: 'FeatureCollection',
          features: landmarks.map((coordinates) => ({ geometry: { type: 'Point', coordinates } })),
        },
      },
    ],
    async afterAdd(map) {
      await map.addComponent({
        id: 'text',
        type: 'popup',
        coordinates: [109, 34],
        content: 'West station',
        offsetY: -12,
      });
      const content = document.createElement('strong');
      content.textContent = 'North station';
      await map.addComponent({
        id: 'dom',
        type: 'popup',
        coordinates: [117, 40],
        content,
        closeButton: false,
        offsetY: -12,
      });
    },
  };
}

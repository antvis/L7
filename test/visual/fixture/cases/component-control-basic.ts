import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  return {
    camera: { center: [116, 38], zoom: 4.7 },
    layers: [],
    async afterAdd(map) {
      await map.addComponent({ id: 'zoom', type: 'control', offsetX: -16, offsetY: 16 });
      const icon = document.createElement('strong');
      icon.textContent = 'N';
      await map.addComponent({
        id: 'tools',
        type: 'control',
        position: 'left',
        offsetX: 16,
        buttons: [
          ['zoom-in', 'zoom-out'],
          [
            'reset-view',
            { id: 'north', icon, label: 'Face north', onClick: ({ map }) => map.setBearing(0) },
          ],
        ],
      });
      map.getContainer().querySelector<HTMLButtonElement>('[data-action="reset-view"]')?.focus();
    },
  };
}

import type { CameraState } from '../../engine';
import type { Map } from '../../map';
import type { BuiltInControlButton, CustomControlButton } from '../control';

type ButtonDefinition = CustomControlButton & {
  iconClass?: string;
  setup?(button: HTMLButtonElement): void;
};

export function createBuiltInButtons(map: Map, initialCamera: CameraState): Record<BuiltInControlButton, ButtonDefinition> {
  const setupCamera = (button: HTMLButtonElement) => {
    button.disabled = !map.canSetCamera();
  };
  return {
    'zoom-in': {
      id: 'zoom-in', label: '放大地图', icon: '+', setup: setupCamera,
      onClick: ({ map }) => map.setZoom(map.getZoom() + 1),
    },
    'zoom-out': {
      id: 'zoom-out', label: '缩小地图', icon: '−', setup: setupCamera,
      onClick: ({ map }) => map.setZoom(map.getZoom() - 1),
    },
    'reset-view': {
      id: 'reset-view', label: '重置视角', icon: '', iconClass: 'l7-control-reset-icon', setup: setupCamera,
      onClick: ({ map }) => map.setCamera(initialCamera),
    },
  };
}

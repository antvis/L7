import type { CameraState } from '../../engine';
import type { Map } from '../../map';
import type { BuiltInControlButton, CustomControlButton } from '../control';

type ButtonDefinition = CustomControlButton & {
  iconClass?: string;
  setup?(button: HTMLButtonElement, signal: AbortSignal): void;
};

export function createBuiltInButtons(map: Map, initialCamera: CameraState): Record<BuiltInControlButton, ButtonDefinition> {
  const setupCamera = (button: HTMLButtonElement) => {
    button.disabled = !map.canSetCamera();
  };
  const container = map.getContainer();
  const doc = container.ownerDocument;
  const updateFullscreen = (button: HTMLButtonElement) => {
    const active = doc.fullscreenElement === container;
    button.title = active ? '退出全屏' : '全屏地图';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-pressed', String(active));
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
    fullscreen: {
      id: 'fullscreen', label: '全屏地图', icon: '⛶',
      setup: (button, signal) => {
        button.disabled = !doc.fullscreenEnabled;
        doc.addEventListener('fullscreenchange', () => updateFullscreen(button), { signal });
        updateFullscreen(button);
      },
      onClick: ({ event }) => {
        const button = event.currentTarget as HTMLButtonElement;
        const task = doc.fullscreenElement === container
          ? doc.exitFullscreen()
          : container.requestFullscreen();
        void task.catch(() => updateFullscreen(button));
      },
    },
  };
}

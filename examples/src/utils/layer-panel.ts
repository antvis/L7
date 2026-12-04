import type { LayerConfig, Map } from '@antv/l7';
import { GUI } from 'lil-gui';

/** 在同一张地图上替换图层，保留当前相机。 */
export function createLayerPanel(container: HTMLElement, map: Map, getLayer: () => LayerConfig) {
  const gui = new GUI({ container, title: '图层配置' });
  gui.domElement.classList.add('demo-layer-panel');

  let revision = 0;
  let pending = Promise.resolve();
  const refresh = () => {
    const current = ++revision;
    pending = pending.then(async () => {
      if (current !== revision) return;
      const layer = getLayer();
      map.removeLayer(layer.id);
      await map.addLayer(layer);
    }).catch((error) => {
      if (current === revision) console.error(error);
    });
  };

  gui.onFinishChange(refresh);
  refresh();

  return {
    gui,
    destroy() {
      revision++;
      gui.destroy();
    },
  };
}

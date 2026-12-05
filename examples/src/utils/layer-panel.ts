import type { ControlConfig, LayerConfig, LayerUpdate, Map } from '@antv/l7';
import { GUI } from 'lil-gui';

/** 在同一张地图上更新配置，保留当前相机。 */
export function createLayerPanel(
  container: HTMLElement,
  map: Map,
  getConfig: () => LayerConfig | ControlConfig,
  title = '图层配置',
) {
  const gui = new GUI({ container, title });
  gui.domElement.classList.add('demo-layer-panel');

  let revision = 0;
  let pending = Promise.resolve();
  const refresh = () => {
    const current = ++revision;
    pending = pending.then(async () => {
      if (current !== revision) return;
      const config = getConfig();
      if (config.type === 'control') {
        const { id, type: _type, ...patch } = config;
        if (map.getComponent(id)) await map.updateComponent(id, patch);
        else await map.addComponent(config);
        return;
      }
      if (!map.getLayer(config.id)) {
        await map.addLayer(config);
        return;
      }
      const { id, type: _type, ...patch } = config;
      await map.updateLayer(id, patch as LayerUpdate);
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

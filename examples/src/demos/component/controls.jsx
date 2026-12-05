import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

const createBasemap = gaodeBasemap({ center: [119.7, 31.4], zoom: 7, viewMode: '3D' });
const positions = {
  上边靠左: 'top-left', 上边居中: 'top', 上边靠右: 'top-right',
  下边靠左: 'bottom-left', 下边居中: 'bottom', 下边靠右: 'bottom-right',
  左边靠上: 'left-top', 左边居中: 'left', 左边靠下: 'left-bottom',
  右边靠上: 'right-top', 右边居中: 'right', 右边靠下: 'right-bottom',
};
const buttons = [
  ['zoom-in', 'zoom-out'],
  ['reset-view'],
  [{ id: 'shanghai', icon: '⌖', label: '定位到上海', onClick: ({ map }) => map.setCenter([121.47, 31.23]) }],
];
const inset = 12;
const bottomInset = 28;

export function ControlsDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    let disposed = false;
    let basemap;
    let map;
    let panel;

    const load = async () => {
      const container = containerRef.current;
      basemap = await createBasemap(container);
      if (disposed) {
        basemap.destroy();
        return;
      }
      map = new Map({ map: basemap });
      await map.addComponent({
        id: 'scale', type: 'scale', position: 'bottom-left',
        offsetX: 12, offsetY: -28, maxWidth: 120, unit: 'metric',
      });
      if (disposed) return;
      const placement = { visible: true, position: 'right-top', offsetX: -inset, offsetY: inset };
      panel = createLayerPanel(container.parentElement, map, () => ({
        id: 'map-controls', type: 'control', ...placement, buttons,
      }), '控件配置');
      const { gui } = panel;
      gui.domElement.classList.add('demo-control-panel');
      gui.add(placement, 'visible').name('显示控件');
      const position = gui.add(placement, 'position', positions).name('方位');
      const offsetX = gui.add(placement, 'offsetX').step(1).name('X 偏移');
      const offsetY = gui.add(placement, 'offsetY').step(1).name('Y 偏移');
      position.onChange((value) => {
        const left = value.includes('left');
        placement.offsetX = left ? inset : value.includes('right') ? -inset : 0;
        placement.offsetY = value.includes('top') ? inset : value.includes('bottom') ? -bottomInset : 0;
        offsetX.updateDisplay();
        offsetY.updateDisplay();
        gui.domElement.dataset.side = left ? 'right' : value === 'top' ? 'bottom' : 'left';
      });
    };

    void load().catch((error) => {
      if (!disposed) console.error(error);
    });
    return () => {
      disposed = true;
      panel?.destroy();
      map?.destroy();
      basemap?.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full" />;
}

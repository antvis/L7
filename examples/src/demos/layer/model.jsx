import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';
// L7 官网「网格地图」示例的蚂蚁，已用 glTF Transform 转成标准 GLB。
// https://l7.antv.antgroup.com/zh/examples/gallery/animate/grid/
import antModelUrl from './ant.glb?url';

const antASpaceCoordinates = [120.104735, 30.261121];

export function ModelDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({
        center: antASpaceCoordinates,
        zoom: 13.2,
        pitch: 58,
        rotation: -24,
        viewMode: '3D',
        mapStyle: 'amap://styles/whitesmoke',
      }),
    });
    const config = { scale: 65, heading: 180, animation: 'Bboy Hip Hop Move' };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'ant-model',
      type: 'model',
      data: antModelUrl,
      coordinates: antASpaceCoordinates,
      animation: config.animation,
      scale: config.scale,
      rotation: [0, config.heading, 0],
    }));
    panel.gui.add(config, 'animation', { 跳舞: 'Bboy Hip Hop Move', 待机: 'Idle' }).name('动作');
    panel.gui.add(config, 'scale', 20, 100, 1).name('缩放');
    panel.gui.add(config, 'heading', 0, 360, 1).name('朝向 (°)');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-white" />;
}

import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';
import { gaodeBasemap } from '../../basemaps.js';
import { createLayerPanel } from '../../utils';

export function MvtDemo() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const map = new Map({
      container,
      map: gaodeBasemap({
        center: [121.47, 31.23],
        zoom: 15,
        mapStyle: 'amap://styles/darkblue',
        showLabel: false,
        features: ['bg'],
      }),
    });
    const config = { sourceLayer: 'transportation' };
    const panel = createLayerPanel(container.parentElement, map, () => ({
      id: 'demo-mvt',
      type: 'mvt',
      data: 'https://tiles.openfreemap.org/planet/20261122_124456_pt/{z}/{x}/{y}.pbf',
      sourceLayer: config.sourceLayer,
      minZoom: 4,
      getLineColor: '#29f2ff',
      getLineWidth: 2.4,
      getFillColor: config.sourceLayer === 'water' ? '#38bdf8' : '#c4b5fd',
      pickable: true,
    }));
    panel.gui.add(config, 'sourceLayer', { 道路: 'transportation', 建筑: 'building', 水系: 'water' })
      .name('瓦片子图层');

    return () => {
      panel.destroy();
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full bg-slate-950" />;
}

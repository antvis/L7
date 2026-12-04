import { useEffect, useState } from 'react';
import { PointMapLibreDemo } from './demos/point-maplibre.jsx';
import { PointGaodeDemo } from './demos/point-gaode.jsx';
import { PointTdtDemo } from './demos/point-tdt.jsx';
import { LineDemo } from './demos/line.jsx';
import { PolygonDemo } from './demos/polygon.jsx';
import HeatmapDemo from './demos/heatmap.jsx';
import GridDemo from './demos/grid.jsx';
import HexagonDemo from './demos/hexagon.jsx';
import ClusterDemo from './demos/cluster.jsx';
import { BitmapDemo } from './demos/bitmap.jsx';
import IconDemo from './demos/icon.jsx';
import TextDemo from './demos/text.jsx';
import MaskDemo from './demos/mask.jsx';
import { RasterTileDemo } from './demos/raster-tile.jsx';

const DEMOS = [
  { hash: '#/point-maplibre', label: 'MapLibre', group: '底图', Component: PointMapLibreDemo },
  { hash: '#/point-gaode', label: '高德', group: '底图', Component: PointGaodeDemo },
  { hash: '#/point-tdt', label: '天地图', group: '底图', Component: PointTdtDemo },
  { hash: '#/line', label: 'line', group: '图层', Component: LineDemo },
  { hash: '#/polygon', label: 'polygon', group: '图层', Component: PolygonDemo },
  { hash: '#/heatmap', label: 'heatmap', group: '图层', Component: HeatmapDemo },
  { hash: '#/grid', label: 'grid', group: '图层', Component: GridDemo },
  { hash: '#/hexagon', label: 'hexagon', group: '图层', Component: HexagonDemo },
  { hash: '#/cluster', label: 'cluster', group: '图层', Component: ClusterDemo },
  { hash: '#/bitmap', label: 'bitmap', group: '图层', Component: BitmapDemo },
  { hash: '#/icon', label: 'icon', group: '图层', Component: IconDemo },
  { hash: '#/text', label: 'text', group: '图层', Component: TextDemo },
  { hash: '#/mask', label: 'mask', group: '图层', Component: MaskDemo },
  { hash: '#/raster-tile', label: 'raster-tile', group: '图层', Component: RasterTileDemo },
];

export function App() {
  const [hash, setHash] = useState(location.hash || DEMOS[0].hash);
  useEffect(() => {
    const onHashChange = () => setHash(location.hash || DEMOS[0].hash);
    window.addEventListener('hashchange', onHashChange);
    if (!location.hash) location.hash = DEMOS[0].hash;
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const { Component } = DEMOS.find((d) => d.hash === hash) ?? DEMOS[0];
  return (
    <div className="flex h-screen flex-col">
      <nav className="flex h-8 flex-none items-center gap-4 border-b border-neutral-200 bg-neutral-50 px-3 text-xs">
        {['底图', '图层'].map((group) => (
          <span key={group} className="flex items-center gap-2">
            <span className="text-neutral-400">{group}</span>
            {DEMOS.filter((d) => d.group === group).map((d) => (
              <a
                key={d.hash}
                href={d.hash}
                className={d.hash === hash ? 'font-semibold text-neutral-900' : 'text-blue-600'}
              >
                {d.label}
              </a>
            ))}
          </span>
        ))}
      </nav>
      <main className="min-h-0 flex-1">
        <Component />
      </main>
    </div>
  );
}

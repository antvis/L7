import { useEffect, useState } from 'react';
import {
  ArcDemo,
  BitmapDemo,
  ClusterDemo,
  GridDemo,
  GlobeMapDemo,
  HeatmapDemo,
  HexagonDemo,
  IconDemo,
  LineDemo,
  MaskDemo,
  NoneMapDemo,
  PointDemo,
  PointCloudDemo,
  PointGaodeDemo,
  PointMapboxDemo,
  PointMapLibreDemo,
  PointOfflineDemo,
  PointTdtDemo,
  PointTdtImageDemo,
  PointTdtTerrainDemo,
  PolygonDemo,
  RasterTileDemo,
  SimpleMapDemo,
  TextDemo,
  WindDemo,
  MvtDemo,
  CogDemo,
  TripsDemo,
  ColumnDemo,
  TerrainDemo,
  ModelDemo,
  MarkerDemo,
  PopupDemo,
  ControlsDemo,
  LegendDemo,
  ExportDemo,
} from './demos/index.js';

const DEMOS = [
  { hash: '#/point-gaode', label: '高德', group: '底图', Component: PointGaodeDemo },
  { hash: '#/point-maplibre', label: 'MapLibre', group: '底图', Component: PointMapLibreDemo },
  { hash: '#/point-mapbox', label: 'Mapbox', group: '底图', Component: PointMapboxDemo },
  { hash: '#/point-tdt', label: '天地图矢量', group: '底图', Component: PointTdtDemo },
  { hash: '#/point-tdt-image', label: '天地图影像', group: '底图', Component: PointTdtImageDemo },
  { hash: '#/point-tdt-terrain', label: '天地图地形', group: '底图', Component: PointTdtTerrainDemo },
  { hash: '#/point-offline', label: '离线 XYZ', group: '底图', Component: PointOfflineDemo },
  { hash: '#/none', label: '无底图', group: '底图', Component: NoneMapDemo },
  { hash: '#/simple', label: 'SIMPLE', group: '底图', Component: SimpleMapDemo },
  { hash: '#/globe', label: '地球', group: '底图', Component: GlobeMapDemo },
  { hash: '#/point', label: 'point', group: '图层', Component: PointDemo },
  { hash: '#/point-cloud', label: 'point-cloud', group: '图层', Component: PointCloudDemo },
  { hash: '#/line', label: 'line', group: '图层', Component: LineDemo },
  { hash: '#/arc', label: 'arc', group: '图层', Component: ArcDemo },
  { hash: '#/polygon', label: 'polygon', group: '图层', Component: PolygonDemo },
  { hash: '#/heatmap', label: 'heatmap', group: '图层', Component: HeatmapDemo },
  { hash: '#/wind', label: 'wind', group: '图层', Component: WindDemo },
  { hash: '#/grid', label: 'grid', group: '图层', Component: GridDemo },
  { hash: '#/hexagon', label: 'hexagon', group: '图层', Component: HexagonDemo },
  { hash: '#/cluster', label: 'cluster', group: '图层', Component: ClusterDemo },
  { hash: '#/bitmap', label: 'bitmap', group: '图层', Component: BitmapDemo },
  { hash: '#/icon', label: 'icon', group: '图层', Component: IconDemo },
  { hash: '#/text', label: 'text', group: '图层', Component: TextDemo },
  { hash: '#/mask', label: 'mask', group: '图层', Component: MaskDemo },
  { hash: '#/raster-tile', label: 'raster-tile', group: '图层', Component: RasterTileDemo },
  { hash: '#/mvt', label: 'mvt', group: '图层', Component: MvtDemo },
  { hash: '#/cog', label: 'cog', group: '图层', Component: CogDemo },
  { hash: '#/trips', label: 'trips', group: '图层', Component: TripsDemo },
  { hash: '#/column', label: 'column', group: '图层', Component: ColumnDemo },
  { hash: '#/terrain', label: 'terrain', group: '图层', Component: TerrainDemo },
  { hash: '#/model', label: 'model', group: '图层', Component: ModelDemo },
  { hash: '#/marker', label: 'HTML 标记', group: '组件', Component: MarkerDemo },
  { hash: '#/popup', label: '弹窗', group: '组件', Component: PopupDemo },
  { hash: '#/controls', label: '地图控件', group: '组件', Component: ControlsDemo },
  { hash: '#/legend', label: '图例', group: '组件', Component: LegendDemo },
  { hash: '#/export', label: '地图导出', group: '组件', Component: ExportDemo },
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
      <nav className="flex min-h-8 flex-none flex-wrap items-center gap-x-4 gap-y-1 border-b border-neutral-200 bg-neutral-50 px-3 py-1 text-xs whitespace-nowrap">
        {['底图', '图层', '组件'].map((group) => (
          <span key={group} className="flex max-w-full flex-wrap items-center gap-x-2 gap-y-1">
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
      <main className="relative isolate min-h-0 flex-1">
        <Component key={hash} />
      </main>
    </div>
  );
}

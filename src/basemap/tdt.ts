/**
 * 天地图瓦片（球面墨卡托 _w 系列、XYZ 标准网格、CGCS2000≈WGS84），
 * 可合法喂给 maplibre——"maplibre + 天地图" 纯开源国内合规栈。
 */
const SUBDOMAINS = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'];

const STYLE_SERVICES = {
  vector: ['vec_w', 'cva_w'],
  image: ['img_w', 'cia_w'],
  terrain: ['ter_w', 'cta_w'],
} as const;

function tdtTiles(service: string, tk: string): string[] {
  return SUBDOMAINS.map(
    (s) =>
      `https://${s}.tianditu.gov.cn/DataServer?T=${service}&x={x}&y={y}&l={z}&tk=${tk}`,
  );
}

/**
 * 天地图 style preset：矢量 / 影像 / 地形底图 + 对应注记，作为 maplibre Map 的 style 参数。
 * tk 为天地图开发者密钥（https://console.tianditu.gov.cn）。
 */
export function tdtStyle(
  tk: string,
  type: 'vector' | 'image' | 'terrain' = 'vector',
): {
  version: 8;
  sources: Record<string, { type: 'raster'; tiles: string[]; tileSize: number }>;
  layers: { id: string; type: 'raster'; source: string }[];
} {
  const [baseService, labelService] = STYLE_SERVICES[type];
  const baseId = `tdt-${baseService.replace('_w', '')}`;
  const labelId = `tdt-${labelService.replace('_w', '')}`;

  return {
    version: 8,
    sources: {
      [baseId]: { type: 'raster', tiles: tdtTiles(baseService, tk), tileSize: 256 },
      [labelId]: { type: 'raster', tiles: tdtTiles(labelService, tk), tileSize: 256 },
    },
    layers: [
      { id: baseId, type: 'raster', source: baseId },
      { id: labelId, type: 'raster', source: labelId },
    ],
  };
}

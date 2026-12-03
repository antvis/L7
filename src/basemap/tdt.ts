/**
 * 天地图瓦片（球面墨卡托 _w 系列、XYZ 标准网格、CGCS2000≈WGS84），
 * 可合法喂给 maplibre——"maplibre + 天地图" 纯开源国内合规栈。
 */
const SUBDOMAINS = ['t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7'];

function tdtTiles(service: string, tk: string): string[] {
  return SUBDOMAINS.map(
    (s) =>
      `https://${s}.tianditu.gov.cn/DataServer?T=${service}&x={x}&y={y}&l={z}&tk=${tk}`,
  );
}

/**
 * 天地图 style preset：矢量底图（vec_w）+ 注记（cva_w），作为 maplibre Map 的 style 参数。
 * tk 为天地图开发者密钥（https://console.tianditu.gov.cn）。
 */
export function tdtStyle(tk: string): {
  version: 8;
  sources: Record<string, { type: 'raster'; tiles: string[]; tileSize: number }>;
  layers: { id: string; type: 'raster'; source: string }[];
} {
  return {
    version: 8,
    sources: {
      'tdt-vec': { type: 'raster', tiles: tdtTiles('vec_w', tk), tileSize: 256 },
      'tdt-cva': { type: 'raster', tiles: tdtTiles('cva_w', tk), tileSize: 256 },
    },
    layers: [
      { id: 'tdt-vec', type: 'raster', source: 'tdt-vec' },
      { id: 'tdt-cva', type: 'raster', source: 'tdt-cva' },
    ],
  };
}

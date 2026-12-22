/**
 * Tianditu tiles (spherical Mercator _w series, standard XYZ grid, CGCS2000≈WGS84),
 * can be legally fed to maplibre — a fully open-source, China-compliant "maplibre + Tianditu" stack.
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
 * Tianditu style presets: vector / imagery / terrain basemaps with matching annotations, used as the style parameter of a maplibre Map.
 * tk is the Tianditu developer key (https://console.tianditu.gov.cn).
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

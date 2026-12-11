import type { Feature, FeatureCollection, Geometry } from '../../../src';

type Position = [number, number];
type Tags = Record<string, unknown>;
type TopologyGeometry = (
  | { type: 'Polygon' | 'MultiLineString'; arcs: number[][] }
  | { type: 'MultiPolygon'; arcs: number[][][] }
  | { type: 'LineString'; arcs: number[] }
) & { properties: Tags };
type Topology = {
  transform?: { scale: Position; translate: Position };
  arcs: Position[][];
  objects: Record<string, { geometries: TopologyGeometry[] }>;
};

type Dataset = {
  geometry: Topology;
  paths?: Feature[];
  centers?: Feature[];
  inset?: Topology;
  names?: Record<string, string>;
};

const fileIds: Record<string, string> = {
  '100000': 'mqDwR4vHGhYAAAAAWfAAAAgAetugAQFr',
  '110000': 'qxFiQIpX2BIAAAAAQMAAAAgAetugAQFr',
  '120000': 'PhPJSbeDB8wAAAAAQLAAAAgAetugAQFr',
  '130000': '2zCQRb5TGpAAAAAAR6AAAAgAetugAQFr',
  '140000': 'iFJrQaSuu6wAAAAARQAAAAgAetugAQFr',
  '150000': 'Tc18R5CWMEYAAAAASLAAAAgAetugAQFr',
  '210000': 'F_n2SrI0eH4AAAAARbAAAAgAetugAQFr',
  '220000': 'RbIfQo9LLZ0AAAAARHAAAAgAetugAQFr',
  '230000': 'H9pUQJ0m0xYAAAAAR4AAAAgAetugAQFr',
  '310000': 'jdF7Q51FRi4AAAAAQHAAAAgAetugAQFr',
  '320000': 'yFjnTbErkC4AAAAARBAAAAgAetugAQFr',
  '330000': '9n8vTaBMu_gAAAAARMAAAAgAetugAQFr',
  '340000': '4lvdQIGoUu8AAAAARYAAAAgAetugAQFr',
  '350000': 'oiRlQZLJDsMAAAAARNAAAAgAetugAQFr',
  '360000': 'bEXWQ7uQXW8AAAAARRAAAAgAetugAQFr',
  '370000': 'MpqxTo8AYMAAAAAARjAAAAgAetugAQFr',
  '410000': 'AYQTSIZhHEkAAAAARpAAAAgAetugAQFr',
  '420000': 'EgMvQ6P56LEAAAAARZAAAAgAetugAQFr',
  '430000': 'SzPeSqq9dHgAAAAARnAAAAgAetugAQFr',
  '440000': 'uQZfR5Ni2l8AAAAARqAAAAgAetugAQFr',
  '450000': 'voJ4RIbabz8AAAAARsAAAAgAetugAQFr',
  '460000': 'bSijQIzPxUkAAAAAUkAAAAgAetugAQFr',
  '500000': 'azqGRK5wFYYAAAAAQnAAAAgAetugAQFr',
  '510000': '65hcRq8SsLIAAAAASuAAAAgAetugAQFr',
  '520000': 'fgo4Roo1WAoAAAAARUAAAAgAetugAQFr',
  '530000': 'HmPAQaUmQSgAAAAASIAAAAgAetugAQFr',
  '540000': 'c3dVRp7S2BQAAAAASVAAAAgAetugAQFr',
  '610000': '0wM_QZoVy6gAAAAARZAAAAgAetugAQFr',
  '620000': 'VlMnQ7d1G4EAAAAARkAAAAgAetugAQFr',
  '630000': 'GWCEQKlNlV0AAAAARVAAAAgAetugAQFr',
  '640000': 'YSNrQbEz82cAAAAAQWAAAAgAetugAQFr',
  '650000': 'OTcwRZHX6KMAAAAASuAAAAgAetugAQFr',
  '710000': 'DzxkQ68S_VcAAAAAQFAAAAgAetugAQFr',
  '810000': '-oYbQZQ7HzoAAAAARpAAAAgAetugAQFr',
  '820000': 'Us7YSY7h1vMAAAAAQoAAAAgAetugAQFr',
};

export const national = '100000';
const countyColors: Record<string, string> = {
  县: '#ee8b94', 县级市: '#f6f67b', 市辖区: '#f8c67d', 旗: '#fcdfbf',
  林区: '#d4ecb2', 特区: '#bcc6e1', 自治县: '#fbe6ef', 自治旗: '#fffcd4',
};

export const isArea = (feature: Feature) => feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon';

export const collection = (features: Feature[] = []): FeatureCollection => ({ type: 'FeatureCollection', features });
export function countyCategory(name: string) {
  return ['自治县', '自治旗', '林区', '特区', '县', '旗'].find((suffix) => name.endsWith(suffix))
    ?? (name.endsWith('市') ? '县级市' : '市辖区');
}

export const countyColor = (category: string) => countyColors[category];

export function topologyFeatures(topology: Topology): Feature[] {
  const transform = topology.transform;
  const arcs = topology.arcs.map((arc) => {
    if (!transform) return arc;
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]): Position => [
      (x += dx) * transform.scale[0] + transform.translate[0],
      (y += dy) * transform.scale[1] + transform.translate[1],
    ]);
  });
  const stitch = (ids: number[]) => {
    const points: Position[] = [];
    for (const id of ids) {
      const arc = id < 0 ? arcs[~id].slice().reverse() : arcs[id];
      if (points.length) points.pop();
      for (const point of arc) points.push(point);
    }
    return points;
  };
  const features: Feature[] = [];
  for (const item of Object.values(topology.objects)[0].geometries) {
    let geometry: Geometry;
    switch (item.type) {
      case 'Polygon': geometry = { type: item.type, coordinates: item.arcs.map(stitch) }; break;
      case 'MultiPolygon': geometry = { type: item.type, coordinates: item.arcs.map((rings) => rings.map(stitch)) }; break;
      case 'LineString': geometry = { type: item.type, coordinates: stitch(item.arcs) }; break;
      case 'MultiLineString': geometry = { type: item.type, coordinates: item.arcs.map(stitch) }; break;
      default: continue;
    }
    features.push({ type: 'Feature', geometry, properties: item.properties });
  }
  return features;
}

export const sourceUrl = (code: string) => `https://mdn.alipay.com/afts/file/${fileIds[code]}`;

export async function dataset(code: string): Promise<Dataset> {
  const response = await fetch(sourceUrl(code));
  if (!response.ok) throw new Error(`${code} (${response.status})`);
  return response.json();
}

export const codeOf = (feature: Feature) => String(feature.properties?.QUHUADAIMA ?? '');
export const nameOf = (feature: Feature) => String(feature.properties?.Name ?? feature.properties?.NAME ?? '');
export const colorOf = (feature: Feature) => String(feature.properties?.FillColor || feature.properties?.FILLCOLOR || '');

export function outline(feature: Feature, color: string, width: number): Feature[] {
  const { geometry } = feature;
  const properties = { color, width };
  if (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon') {
    return [{ geometry: { type: 'MultiLineString', coordinates: geometry.type === 'Polygon' ? geometry.coordinates : geometry.coordinates.flat() }, properties }];
  }
  return [];
}

export function bounds(features: Feature[]): [Position, Position] {
  const min: Position = [Infinity, Infinity];
  const max: Position = [-Infinity, -Infinity];
  for (const { geometry } of features) {
    if (geometry.type !== 'Polygon' && geometry.type !== 'MultiPolygon') continue;
    const rings = geometry.type === 'Polygon' ? geometry.coordinates : geometry.coordinates.flat();
    for (const ring of rings) {
      for (const [x, y] of ring) {
        min[0] = Math.min(min[0], x);
        min[1] = Math.min(min[1], y);
        max[0] = Math.max(max[0], x);
        max[1] = Math.max(max[1], y);
      }
    }
  }
  if (!Number.isFinite(min[0])) throw new Error('未找到可定位的边界');
  return [min, max];
}

export function mapAnnotations(paths: Feature[], centers: Feature[], country: boolean, compact: boolean) {
  const lines: Feature[] = [];
  const labels: Feature[] = [];
  const placeLabels: Feature[] = [];
  for (const feature of paths) {
    const code = codeOf(feature);
    const name = nameOf(feature);
    if (feature.geometry.type !== 'LineString') continue;
    const coordinates = feature.geometry.coordinates;
    if (name && name.length === coordinates.length) {
      if (country && compact) {
        if (code.length === 7 || code.startsWith('hai')) {
          const label = name.replace(/(维吾尔自治区|回族自治区|壮族自治区|特别行政区|自治区|[省市])$/, '');
          placeLabels.push({ geometry: { type: 'Point', coordinates: coordinates[Math.floor(coordinates.length / 2)] },
            properties: { label, color: '#323b42', size: 8, anchor: [0.5, 0.5], offset: [0, -7], priority: 0 } });
        }
        continue;
      }
      for (const [index, character] of Array.from(name).entries()) {
        labels.push({ geometry: { type: 'Point', coordinates: coordinates[index] }, properties: {
          label: character, color: code.length === (country ? 4 : 2) ? '#006fbd' : '#323b42', size: country ? 11 : 12,
        } });
      }
    } else {
      const coastal = code.length === 9 || /hai|shui/i.test(code + name);
      lines.push({ ...feature, properties: { color: coastal ? '#4190da' : '#737a80', width: coastal ? 0.8 : 1 } });
    }
  }
  for (const feature of centers) {
    // Location numbers the nine positions around the point from top left to bottom right.
    const location = Number(feature.properties?.Location ?? 2);
    const alignment = Number(feature.properties?.Alignment ?? 2);
    const column = (location - 1) % 3;
    const row = Math.floor((location - 1) / 3);
    const gap = country ? 3 : 4;
    placeLabels.push({ ...feature, properties: {
      label: nameOf(feature), color: '#3e4246', size: country ? 9 : 11, priority: 1,
      anchor: [(alignment - 1) / 2, 1 - row / 2],
      offset: [(column - 1) * gap, (row - 1) * gap],
    } });
  }
  return { lines, labels, placeLabels };
}

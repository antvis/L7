import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, parse, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const revision = 'f51e3ff7863cef9a9e58cbd2e6f97390082f3f0a';
if (!process.argv[2]) throw new Error('Usage: node site/utils/export-atlas.mjs /path/to/jiangshan-map');
const source = resolve(process.argv[2]);
const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' }).trim();
if (git('rev-parse', 'HEAD') !== revision || git('status', '--porcelain', '--', 'data/atlas', 'js/map_data.js', 'js/china_geo_data.js', 'assets/terrain_relief.webp', 'LICENSE')) {
  throw new Error(`Use unmodified atlas sources at ${revision}`);
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const snapshots = readJson(new URL('../maps/jiangshan/snapshots.json', import.meta.url));
const atlas = join(source, 'data/atlas');
const files = new Map();
for (const group of readdirSync(atlas, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
  for (const file of readdirSync(join(atlas, group.name)).filter((name) => name.endsWith('.geojson'))) {
    files.set(parse(file).name, readJson(join(atlas, group.name, file)));
  }
}

const qualified = (key, ref) => ref.includes('/') ? ref : `${key}/${ref}`;
const restricted = new Set();
const featuresById = new Map();
for (const [key, data] of files) {
  for (const ref of data.snapshot.prefectures ?? []) restricted.add(qualified(key, ref));
  for (const feature of data.features) featuresById.set(qualified(key, feature.id), feature);
}

// Resolve cross-file references, but never emit the restricted prefecture layer.
function polityFeatures(snapshot) {
  return files.get(snapshot).snapshot.polities.flatMap((ref) => {
    const id = qualified(snapshot, ref);
    if (restricted.has(id)) throw new Error(`Restricted prefecture feature: ${id}`);
    const { geometry, properties: { title, role, anchor } } = featuresById.get(id);
    if (!geometry || !['main', 'rival', 'protectorate'].includes(role)) return [];
    return [{ type: 'Feature', id, properties: { title, role, anchor }, geometry }];
  });
}

const output = new URL('../public/atlas-data/', import.meta.url);
const data = {
  type: 'FeatureCollection',
  license: 'GPL-3.0-only',
  copyright: 'Copyright (c) 2026 DeanChensj; polity outlines derived from aourednik/historical-basemaps',
  source: `https://github.com/DeanChensj/jiangshan-map/tree/${revision}/data/atlas`,
};
const write = (path, value) => writeFileSync(new URL(path, output), `${JSON.stringify(value)}\n`);
const features = snapshots.flatMap(({ id: snapshot }) => polityFeatures(snapshot).map((feature) => ({
  ...feature, properties: { ...feature.properties, snapshot },
})));
write('territories.geojson', { ...data, features });

// Phase order and event summaries live in the pinned upstream timeline, not the geometries.
const context = { window: {} };
runInNewContext(readFileSync(join(source, 'js/map_data.js'), 'utf8'), context, { timeout: 1000 });
const dynasties = context.window.DYNASTY_DATA;
const periods = new URL('periods/', output);
mkdirSync(periods, { recursive: true });
for (const { id, year } of snapshots) {
  const index = dynasties.findIndex((era) => era.focusYear === year && era.phases?.some(({ snap }) => snap === id));
  if (index < 0) throw new Error(`No upstream timeline matches ${id}`);
  const era = dynasties[index];
  const end = (dynasties[index + 1]?.fromYear ?? era.toYear) - 1;
  const shapes = new Map();
  const phases = era.phases.map(({ until, snap, overview }, i) => {
    const start = i === 0 ? era.fromYear : era.phases[i - 1].until;
    const from = start === 0 ? 1 : start;
    const to = i === era.phases.length - 1 ? end : Math.min(until - 1, end);
    const caption = overview || files.get(snap).snapshot.caption || '';
    const event = caption.replace(/^[公元前年\d\s—–-]+ · /u, '');
    const refs = polityFeatures(snap).map((feature) => {
      shapes.set(feature.id, feature);
      return feature.id;
    });
    return { id: snap, from, to, event, refs };
  }).filter(({ from, to }) => from <= to);
  write(`periods/${id}.geojson`, { ...data, phases, features: [...shapes.values()] });
}

runInNewContext(readFileSync(join(source, 'js/china_geo_data.js'), 'utf8'), context, { timeout: 1000 });
const { rivers, lakes, labels } = context.window.HYDRO_DATA;
const physicalFeature = (geometry, properties) => ({ type: 'Feature', geometry, properties });
const ranges = new Set(['天山', '昆仑山', '祁连山', '阴山', '秦岭', '太行山', '大兴安岭', '喜马拉雅山', '长白山', '南岭']);
const lakeLabels = new Set(['洞庭', '彭蠡·鄱阳', '太湖', '青海', '北海（贝加尔）']);
const geography = [
  ...rivers.filter(({ rank }) => rank <= 2).map(({ lines, rank, appear, vanish }) =>
    physicalFeature({ type: 'MultiLineString', coordinates: lines }, { kind: 'river', rank, appear, vanish })),
  ...lakes.filter(({ rank }) => rank <= 2).map(({ rings, appear, vanish }) =>
    physicalFeature({ type: 'Polygon', coordinates: rings.map((ring) => {
      const [x, y] = ring[0];
      const [lastX, lastY] = ring.at(-1);
      return x === lastX && y === lastY ? ring : [...ring, ring[0]];
    }) }, { kind: 'lake', appear, vanish })),
  ...labels.filter(({ zh, kind }) => ranges.has(zh) || kind === 'trunk' || lakeLabels.has(zh)).map(({ zh, en, coord, kind, appear, vanish }) =>
    physicalFeature({ type: 'Point', coordinates: coord }, { kind: kind === 'range' ? kind : 'water-label', zh, en, appear, vanish })),
];
write('physical.geojson', {
  ...data,
  source: `https://github.com/DeanChensj/jiangshan-map/blob/${revision}/js/china_geo_data.js`,
  features: geography,
});
writeFileSync(new URL('LICENSE.txt', output), `${readFileSync(join(source, 'LICENSE'), 'utf8').trimEnd()}\n`);
copyFileSync(join(source, 'assets/terrain_relief.webp'), new URL('terrain.webp', output));

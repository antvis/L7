import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const tscCli = join(root, 'node_modules', 'typescript', 'bin', 'tsc');
const skipBuild = process.argv.includes('--skip-build');

const EXPECTED_EXPORTS = [
  '.',
  './analysis',
  './webmcp',
  './loaders/cog',
  './loaders/model',
  './loaders/point-cloud',
];

const EXPECTED_UMD_FILES = [
  'dist/l7.min.js',
  'dist/l7-analysis.min.js',
  'dist/l7-loaders-cog.min.js',
  'dist/l7-loaders-model.min.js',
  'dist/l7-loaders-point-cloud.min.js',
];

const ANALYSIS_FORBIDDEN_DEPS = new Set([
  '@luma.gl/core',
  '@luma.gl/engine',
  '@math.gl/core',
  '@math.gl/geospatial',
  '@mapbox/tiny-sdf',
  '@mapbox/vector-tile',
  'apache-arrow',
  'earcut',
  'pbf',
  'supercluster',
]);

const MAIN_FORBIDDEN_DEPS = new Set([
  'polyclip-ts',
]);

async function runNpm(args, options = {}) {
  if (process.env.npm_execpath) {
    return execFileAsync(process.execPath, [process.env.npm_execpath, ...args], options);
  }
  return execFileAsync(npmBin, args, { ...options, shell: process.platform === 'win32' });
}

async function walkFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function packageName(specifier) {
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
}

function extractSpecifiers(code) {
  const esm = [...code.matchAll(/(?:import|export)\b[^;\n]*?\bfrom\s+['"]([^'"]+)['"]/g)].map(([, id]) => id);
  const sideEffect = [...code.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm)].map(([, id]) => id);
  const dynamic = [...code.matchAll(/\bimport\(['"]([^'"]+)['"]\)/g)].map(([, id]) => id);
  const cjs = [...code.matchAll(/\brequire\(['"]([^'"]+)['"]\)/g)].map(([, id]) => id);
  return [...new Set([...esm, ...sideEffect, ...dynamic, ...cjs])];
}

async function assertNonEmptyFile(baseDir, relPath) {
  const fullPath = join(baseDir, relPath);
  const info = await stat(fullPath);
  assert.ok(info.isFile() && info.size > 0, `Expected non-empty packed file: ${relPath}`);
}

async function verifyFiles(pkgDir, pkg) {
  for (const field of ['main', 'module', 'types', 'unpkg']) {
    assert.equal(typeof pkg[field], 'string', `package.json missing "${field}"`);
    await assertNonEmptyFile(pkgDir, pkg[field]);
  }

  assert.ok(pkg.exports && typeof pkg.exports === 'object', 'package.json missing "exports"');
  for (const subpath of EXPECTED_EXPORTS) {
    assert.ok(pkg.exports[subpath], `Missing export entry: ${subpath}`);
  }
  for (const [subpath, entry] of Object.entries(pkg.exports)) {
    assert.ok(entry?.import?.default && entry?.import?.types, `Incomplete ESM export for ${subpath}`);
    assert.ok(entry?.require?.default && entry?.require?.types, `Incomplete CJS export for ${subpath}`);
    assert.ok(entry.import.default.endsWith('.js'), `Expected .js ESM entry for ${subpath}`);
    assert.ok(entry.import.types.endsWith('.d.ts'), `Expected .d.ts ESM types for ${subpath}`);
    assert.ok(entry.require.default.endsWith('.cjs'), `Expected .cjs CJS entry for ${subpath}`);
    assert.ok(entry.require.types.endsWith('.d.cts'), `Expected .d.cts CJS types for ${subpath}`);

    for (const rel of [entry.import.default, entry.import.types, entry.require.default, entry.require.types]) {
      await assertNonEmptyFile(pkgDir, rel);
    }
  }

  for (const rel of pkg.sideEffects ?? []) {
    await assertNonEmptyFile(pkgDir, rel);
  }

  for (const rel of EXPECTED_UMD_FILES) {
    await assertNonEmptyFile(pkgDir, rel);
  }
}

async function verifyDependencies(pkgDir, pkg) {
  const deps = new Set(Object.keys(pkg.dependencies ?? {}));
  const peers = new Set(Object.keys(pkg.peerDependencies ?? {}));
  const distDir = join(pkgDir, 'dist');
  const distFiles = await walkFiles(distDir);

  const jsFiles = distFiles.filter((file) => /\.(?:js|cjs)$/.test(file) && !file.endsWith('.min.js'));
  for (const file of jsFiles) {
    const rel = file.slice(pkgDir.length + 1).replaceAll('\\', '/');
    const code = await readFile(file, 'utf8');
    const isLoader = rel.startsWith('dist/loader/');
    const isAnalysis = rel.startsWith('dist/analysis/');
    const isMain = rel === 'dist/index.js' || rel === 'dist/index.cjs';

    for (const specifier of extractSpecifiers(code)) {
      if (specifier.startsWith('.')) {
        const target = resolve(dirname(file), specifier);
        const info = await stat(target);
        assert.ok(info.isFile(), `Broken relative import "${specifier}" in ${rel}`);
        continue;
      }

      const name = packageName(specifier);
      if (isLoader) {
        assert.ok(
          deps.has(name) || peers.has(name),
          `Loader ${rel} imports undeclared dependency "${specifier}"`,
        );
      } else {
        assert.ok(
          deps.has(name),
          `Bundle ${rel} imports "${specifier}" which is not in package.json dependencies`,
        );
      }

      if (isAnalysis) {
        assert.ok(
          !ANALYSIS_FORBIDDEN_DEPS.has(name),
          `Analysis bundle ${rel} must not depend on rendering package "${name}"`,
        );
      }
      if (isMain) {
        assert.ok(
          !MAIN_FORBIDDEN_DEPS.has(name) && !name.startsWith('@turf/'),
          `Main bundle ${rel} must not depend on analysis package "${name}"`,
        );
      }
    }
  }

  const dtsFiles = distFiles.filter((file) => /\.d\.c?ts$/.test(file));
  for (const file of dtsFiles) {
    const rel = file.slice(pkgDir.length + 1).replaceAll('\\', '/');
    const code = await readFile(file, 'utf8');
    for (const specifier of extractSpecifiers(code)) {
      if (specifier.startsWith('.')) {
        const dtsTarget = resolve(
          dirname(file),
          specifier.replace(/\.js$/, '.d.ts').replace(/\.cjs$/, '.d.cts'),
        );
        const info = await stat(dtsTarget);
        assert.ok(info.isFile(), `Broken relative declaration import "${specifier}" in ${rel}`);
        continue;
      }
      const name = packageName(specifier);
      const typesName = name.startsWith('@') ? null : `@types/${name}`;
      assert.ok(
        deps.has(name) || peers.has(name) || (typesName && deps.has(typesName)),
        `Declaration ${rel} references undeclared type package "${specifier}"`,
      );
    }
  }
}

const runtimeCheckBody = `
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};

// 1. Main entry: @antv/l7
assert(typeof l7.Map === 'function', 'Map should be exported');
assert(l7.version === expectedVersion, 'version should match package.json');
const [lng, lat] = l7.gcj02ToWgs84(120.15, 30.25);
assert(Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng - 120.15) < 0.02, 'gcj02ToWgs84 failed');
const style = l7.tdtStyle('test-tk');
assert(style.version === 8 && style.layers.length > 0, 'tdtStyle failed');
const table = l7.tableFromGeoJSON({
  type: 'FeatureCollection',
  features: [
    { type: 'Feature', properties: { name: 'a' }, geometry: { type: 'Point', coordinates: [120, 30] } },
    { type: 'Feature', properties: { name: 'b' }, geometry: { type: 'Point', coordinates: [121, 31] } },
  ],
});
assert(table.length === 2, 'tableFromGeoJSON failed');

// 2. Analysis entry: @antv/l7/analysis
assert(typeof analysis.analyze === 'function', 'analyze should be exported');
assert(typeof analysis.buffer === 'function', 'buffer should be exported');
const dist = await analysis.analyze({ type: 'distance', from: [0, 0], to: [0, 1] });
assert(dist.summary.distance > 110_000, 'analyze(distance) failed');
const poly1 = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', properties: { id: 'a' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]] } }],
};
const poly2 = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', properties: { id: 'b' }, geometry: { type: 'Polygon', coordinates: [[[0.5, 0], [1.5, 0], [1.5, 1], [0.5, 1], [0.5, 0]]] } }],
};
const clipped = await analysis.analyze({ type: 'intersection', source: { data: poly1 }, target: { data: poly2 } });
assert(clipped.summary.count === 1, 'analyze(intersection) failed');
const buffered = await analysis.buffer({
  source: {
    data: {
      type: 'FeatureCollection',
      features: [{ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [0, 0] } }],
    },
  },
  distance: 500,
});
assert(buffered.summary.count === 1 && buffered.data.features[0].geometry.type === 'Polygon', 'buffer() failed');

// 3. WebMCP entry: @antv/l7/webmcp
assert(typeof webmcp.registerWebMCP === 'function', 'registerWebMCP should be exported');
const registered = new Map();
const mockMap = {
  ready: Promise.resolve(),
  getContainer: () => ({
    ownerDocument: {
      modelContext: {
        registerTool: (tool) => { registered.set(tool.name, tool); },
      },
    },
  }),
  canSetCamera: () => true,
  getCamera: () => ({ longitude: 120.15, latitude: 30.25, zoom: 10, bearing: 0, pitch: 0 }),
  getProjection: () => 'mercator',
  getLayer: () => undefined,
  getComponent: () => undefined,
};
const dispose = await webmcp.registerWebMCP(mockMap);
assert(registered.has('get_view') && registered.has('list_layers'), 'registerWebMCP did not register core tools');
const view = await registered.get('get_view').execute({});
assert(view.longitude === 120.15 && view.projection === 'mercator', 'WebMCP get_view returned unexpected view');
dispose();
let aborted = false;
try {
  await registered.get('get_view').execute({});
} catch {
  aborted = true;
}
assert(aborted, 'WebMCP dispose should abort registered tools');

// 4. Loader entries: @antv/l7/loaders/*
const registryKey = Symbol.for('@antv/l7@3/loaders');
assert(!globalThis[registryKey]?.cog, 'cog loader should not be registered before import');
await loadLoaders();
const registry = globalThis[registryKey];
assert(typeof registry?.cog?.fromUrl === 'function', 'cog loader failed to register');
assert(typeof registry?.model?.load === 'function' && registry?.model?.GLTFLoader, 'model loader failed to register');
assert(
  typeof registry?.pointCloud?.load === 'function' && registry?.pointCloud?.LASLoader && registry?.pointCloud?.PLYLoader,
  'point-cloud loader failed to register',
);
`;

async function verifyRuntime(workDir, expectedVersion) {
  const esmScript = `
import * as l7 from '@antv/l7';
import * as analysis from '@antv/l7/analysis';
import * as webmcp from '@antv/l7/webmcp';
const expectedVersion = ${JSON.stringify(expectedVersion)};
async function loadLoaders() {
  await import('@antv/l7/loaders/cog');
  await import('@antv/l7/loaders/model');
  await import('@antv/l7/loaders/point-cloud');
}
${runtimeCheckBody}
`;

  const cjsScript = `
const l7 = require('@antv/l7');
const analysis = require('@antv/l7/analysis');
const webmcp = require('@antv/l7/webmcp');
const expectedVersion = ${JSON.stringify(expectedVersion)};
async function loadLoaders() {
  require('@antv/l7/loaders/cog');
  require('@antv/l7/loaders/model');
  require('@antv/l7/loaders/point-cloud');
}
(async () => {
${runtimeCheckBody}
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
`;

  await execFileAsync(process.execPath, ['--input-type=module', '-e', esmScript], { cwd: workDir });
  await execFileAsync(process.execPath, ['-e', cjsScript], { cwd: workDir });
}

const typeConsumer = `
import { Map, gcj02ToWgs84, tableFromGeoJSON, tdtStyle, version } from '@antv/l7';
import type { DataTable, LayerConfig, MapOptions } from '@antv/l7';
import { analyze, buffer } from '@antv/l7/analysis';
import type { Aggregate, AnalysisInput, AnalysisResult, AnalysisSpec } from '@antv/l7/analysis';
import { registerWebMCP } from '@antv/l7/webmcp';
import type { WebMCPOptions } from '@antv/l7/webmcp';
import '@antv/l7/loaders/cog';
import '@antv/l7/loaders/model';
import '@antv/l7/loaders/point-cloud';

const input: AnalysisInput = { data: { type: 'FeatureCollection', features: [] } };
const aggregates: readonly Aggregate[] = [{ op: 'count', as: 'total' }];
const spec: AnalysisSpec = { type: 'bin', source: input, size: 500, aggregates };

export const pkgVersion: string = version;
export const point: [number, number] = gcj02ToWgs84(120.15, 30.25);
export const style = tdtStyle('tk');
export const table: DataTable = tableFromGeoJSON({ type: 'FeatureCollection', features: [] });
export const runAnalysis = (): Promise<AnalysisResult> => analyze(spec);
export const runBuffer = (): Promise<AnalysisResult> => buffer({ source: input, distance: 500 });
export const setupWebMCP = (map: Map, opts?: WebMCPOptions): Promise<() => void> => registerWebMCP(map, opts);
export type TypesCheck = [MapOptions, LayerConfig];
`;

async function verifyTypes(workDir) {
  const cases = [
    { name: 'node16-esm', file: 'index.mts', compilerOptions: { module: 'Node16', moduleResolution: 'Node16', strict: true, noEmit: true, skipLibCheck: true, lib: ['ES2020', 'DOM'] } },
    { name: 'node16-cjs', file: 'index.cts', compilerOptions: { module: 'Node16', moduleResolution: 'Node16', strict: true, noEmit: true, skipLibCheck: true, lib: ['ES2020', 'DOM'] } },
    { name: 'nodenext-esm', file: 'index.mts', compilerOptions: { module: 'NodeNext', moduleResolution: 'NodeNext', strict: true, noEmit: true, skipLibCheck: true, lib: ['ES2020', 'DOM'] } },
    { name: 'nodenext-cjs', file: 'index.cts', compilerOptions: { module: 'NodeNext', moduleResolution: 'NodeNext', strict: true, noEmit: true, skipLibCheck: true, lib: ['ES2020', 'DOM'] } },
    { name: 'bundler', file: 'index.ts', compilerOptions: { target: 'ES2020', module: 'ESNext', moduleResolution: 'Bundler', strict: true, noEmit: true, skipLibCheck: true, lib: ['ES2020', 'DOM'] } },
  ];

  for (const { name, file, compilerOptions } of cases) {
    const caseDir = join(workDir, name);
    await mkdir(caseDir, { recursive: true });
    await writeFile(join(caseDir, file), typeConsumer);
    await writeFile(join(caseDir, 'tsconfig.json'), JSON.stringify({ compilerOptions, files: [file] }));
    try {
      await execFileAsync(process.execPath, [tscCli, '-p', join(caseDir, 'tsconfig.json')], { cwd: caseDir });
    } catch (error) {
      const details = error.stdout || error.stderr || error.message;
      throw new Error(`TypeScript check failed for ${name}:\n${details}`, { cause: error });
    }
  }
}

async function main() {
  if (!skipBuild) {
    console.log('[verify-package] Running npm run build...');
    await runNpm(['run', 'build'], { cwd: root });
  }

  const workDir = await mkdtemp(join(tmpdir(), 'l7-pkg-verify-'));
  try {
    console.log('[verify-package] Packing tarball with npm pack...');
    const { stdout } = await runNpm(
      ['pack', '--pack-destination', workDir, '--json'],
      {
        cwd: root,
        env: { ...process.env, npm_config_cache: join(workDir, 'npm-cache') },
      },
    );
    const [{ filename }] = JSON.parse(stdout);
    const tarballPath = join(workDir, filename);

    const pkgDir = join(workDir, 'node_modules', '@antv', 'l7');
    await mkdir(pkgDir, { recursive: true });
    await execFileAsync('tar', ['-xzf', tarballPath, '--strip-components=1', '-C', pkgDir]);
    await symlink(
      join(root, 'node_modules'),
      join(pkgDir, 'node_modules'),
      process.platform === 'win32' ? 'junction' : 'dir',
    );

    const pkg = JSON.parse(await readFile(join(pkgDir, 'package.json'), 'utf8'));

    console.log('[verify-package] Verifying packed manifest and files...');
    await verifyFiles(pkgDir, pkg);

    console.log('[verify-package] Verifying declared dependencies and bundle boundaries...');
    await verifyDependencies(pkgDir, pkg);

    console.log('[verify-package] Verifying ESM and CJS runtime behavior...');
    await verifyRuntime(workDir, pkg.version);

    console.log('[verify-package] Verifying TypeScript declarations (Node16, NodeNext, Bundler)...');
    await verifyTypes(workDir);

    console.log(`[verify-package] All checks passed for ${pkg.name}@${pkg.version} (${filename}).`);
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
}

await main();

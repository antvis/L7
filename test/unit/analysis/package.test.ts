import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { runInNewContext } from 'node:vm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { AnalysisResult } from '../../../src/analysis';

const execFileAsync = promisify(execFile);
const root = fileURLToPath(new URL('../../../', import.meta.url));
const tsupCli = join(root, 'node_modules', 'tsup', 'dist', 'cli-default.js');
const tscCli = join(root, 'node_modules', 'typescript', 'bin', 'tsc');

const consumerScript = `
const poly1 = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: { id: 'a' },
    geometry: { type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]] },
  }],
};
const poly2 = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: { id: 'b' },
    geometry: { type: 'Polygon', coordinates: [[[0.5, 0], [1.5, 0], [1.5, 1], [0.5, 1], [0.5, 0]]] },
  }],
};
const dist = await analyze({ type: 'distance', from: [0, 0], to: [0, 1] });
const clipped = await analyze({ type: 'intersection', source: { data: poly1 }, target: { data: poly2 } });
console.log(JSON.stringify({ keys: Object.keys(mod), distance: dist.summary.distance, count: clipped.summary.count }));
`;

const typeConsumer = `
import { analyze } from '@antv/l7/analysis';
import type { Aggregate, AnalysisInput, AnalysisResult, AnalysisSpec } from '@antv/l7/analysis';

const input: AnalysisInput = { data: { type: 'FeatureCollection', features: [] } };
const aggregates: readonly Aggregate[] = [{ op: 'count', as: 'total' }];
const spec: AnalysisSpec = { type: 'bin', source: input, size: 500, aggregates };

export function run(): Promise<AnalysisResult> {
  return analyze(spec);
}
`;

function packageName(specifier: string): string {
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
}

function externalSpecifiers(code: string): string[] {
  const esm = [...code.matchAll(/^(?:import|export)\b[^;\n]*?\bfrom\s+['"]([^'"]+)['"]/gm)].map(([, id]) => id);
  const cjs = [...code.matchAll(/\brequire\(['"]([^'"]+)['"]\)/g)].map(([, id]) => id);
  return [...new Set([...esm, ...cjs])].sort();
}

describe('analysis package exports and isolation', () => {
  let workDir: string;
  let distDir: string;

  beforeAll(async () => {
    workDir = await mkdtemp(join(tmpdir(), 'l7-analysis-pkg-'));
    const pkgDir = join(workDir, 'node_modules', '@antv', 'l7');
    distDir = join(pkgDir, 'dist');

    await mkdir(pkgDir, { recursive: true });
    await copyFile(join(root, 'package.json'), join(pkgDir, 'package.json'));
    await symlink(
      join(root, 'node_modules'),
      join(pkgDir, 'node_modules'),
      process.platform === 'win32' ? 'junction' : 'dir',
    );

    await execFileAsync(process.execPath, [tsupCli, '--out-dir', distDir], { cwd: root });
    await execFileAsync(process.execPath, [join(root, 'vite.umd.mjs'), distDir], { cwd: root });
  }, 60_000);

  afterAll(async () => {
    if (workDir) await rm(workDir, { force: true, recursive: true });
  });

  it('emits all declared files and loads via ESM and CJS exports', async () => {
    const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')) as {
      exports: Record<string, { import: { types: string; default: string }; require: { types: string; default: string } }>;
    };
    const analysisExport = pkg.exports['./analysis'];
    expect(analysisExport).toEqual({
      import: { types: './dist/analysis/index.d.ts', default: './dist/analysis/index.js' },
      require: { types: './dist/analysis/index.d.cts', default: './dist/analysis/index.cjs' },
    });

    for (const rel of [
      analysisExport.import.types,
      analysisExport.import.default,
      analysisExport.require.types,
      analysisExport.require.default,
      './dist/l7-analysis.min.js',
    ]) {
      await expect(stat(join(workDir, 'node_modules', '@antv', 'l7', rel))).resolves.toBeDefined();
    }

    const esmRun = await execFileAsync(
      process.execPath,
      ['--input-type=module', '-e', `import * as mod from '@antv/l7/analysis'; const { analyze } = mod; ${consumerScript}`],
      { cwd: workDir },
    );
    const esmResult = JSON.parse(esmRun.stdout) as { keys: string[]; distance: number; count: number };
    expect(esmResult.keys).toEqual(['analyze']);
    expect(esmResult.distance).toBeGreaterThan(110_000);
    expect(esmResult.count).toBe(1);

    const cjsRun = await execFileAsync(
      process.execPath,
      ['-e', `const mod = require('@antv/l7/analysis'); const { analyze } = mod; (async () => { ${consumerScript} })();`],
      { cwd: workDir },
    );
    const cjsResult = JSON.parse(cjsRun.stdout) as { keys: string[]; distance: number; count: number };
    expect(cjsResult.keys).toEqual(['analyze']);
    expect(cjsResult.distance).toBeCloseTo(esmResult.distance, 6);
    expect(cjsResult.count).toBe(1);
  }, 30_000);

  it('runs the standalone UMD bundle without DOM, WebGL, or Node globals', async () => {
    const code = await readFile(join(distDir, 'l7-analysis.min.js'), 'utf8');
    const context: Record<string, unknown> = { console, fetch, TextDecoder };
    context.globalThis = context;
    context.self = context;
    context.window = context;

    runInNewContext(code, context);
    const api = context.L7Analysis as { analyze: (spec: unknown) => Promise<AnalysisResult> };
    expect(Object.keys(api)).toEqual(['analyze']);

    const buffered = await api.analyze({
      type: 'buffer',
      source: {
        data: {
          type: 'FeatureCollection',
          features: [{ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [0, 0] } }],
        },
      },
      distance: 500,
    });
    expect(buffered.summary.count).toBe(1);
    expect(buffered.data.features[0].geometry.type).toBe('Polygon');
  });

  it('keeps main and analysis bundles mutually isolated and runtime dependencies declared', async () => {
    const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
    };
    const runtimeDeps = new Set(Object.keys(pkg.dependencies ?? {}));

    const [mainEsm, mainCjs, mainUmd, analysisEsm, analysisCjs, analysisUmd] = await Promise.all([
      readFile(join(distDir, 'index.js'), 'utf8'),
      readFile(join(distDir, 'index.cjs'), 'utf8'),
      readFile(join(distDir, 'l7.min.js'), 'utf8'),
      readFile(join(distDir, 'analysis', 'index.js'), 'utf8'),
      readFile(join(distDir, 'analysis', 'index.cjs'), 'utf8'),
      readFile(join(distDir, 'l7-analysis.min.js'), 'utf8'),
    ]);

    for (const bundle of [mainEsm, mainCjs]) {
      for (const specifier of externalSpecifiers(bundle)) {
        expect(specifier).not.toMatch(/^@turf\/|^polyclip-ts(?:$|\/)|\/analysis(?:$|\/)/);
      }
    }

    const mainOnlyPackages = new Set([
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

    for (const bundle of [analysisEsm, analysisCjs]) {
      const specifiers = externalSpecifiers(bundle);
      expect(specifiers.length).toBeGreaterThan(0);

      for (const specifier of specifiers) {
        expect(specifier.startsWith('.')).toBe(false);
        const name = packageName(specifier);
        expect(runtimeDeps.has(name)).toBe(true);
        expect(mainOnlyPackages.has(name)).toBe(false);
      }
    }

    // Smoke checks on minified UMD outputs for accidental cross-bundling or DOM/Node leakage.
    for (const forbidden of ['@turf/', 'polyclip-ts', '[l7/analysis]', 'clustersDbscan']) {
      expect(mainUmd).not.toContain(forbidden);
    }

    for (const forbidden of ['@luma.gl/', '@math.gl/', 'apache-arrow', 'earcut', 'supercluster', '@mapbox/', 'document.', 'window.', 'process.env']) {
      expect(analysisUmd).not.toContain(forbidden);
    }
  });

  it('resolves TypeScript declarations for ESM, CJS, and bundler consumers', async () => {
    const cases: { name: string; file: string; compilerOptions: Record<string, unknown> }[] = [
      { name: 'node16-esm', file: 'index.mts', compilerOptions: { module: 'Node16', moduleResolution: 'Node16', strict: true, noEmit: true, skipLibCheck: false } },
      { name: 'node16-cjs', file: 'index.cts', compilerOptions: { module: 'Node16', moduleResolution: 'Node16', strict: true, noEmit: true, skipLibCheck: false } },
      { name: 'nodenext-esm', file: 'index.mts', compilerOptions: { module: 'NodeNext', moduleResolution: 'NodeNext', strict: true, noEmit: true, skipLibCheck: false } },
      { name: 'nodenext-cjs', file: 'index.cts', compilerOptions: { module: 'NodeNext', moduleResolution: 'NodeNext', strict: true, noEmit: true, skipLibCheck: false } },
      { name: 'bundler', file: 'index.ts', compilerOptions: { target: 'ES2020', module: 'ESNext', moduleResolution: 'Bundler', strict: true, noEmit: true, skipLibCheck: false } },
    ];

    for (const { name, file, compilerOptions } of cases) {
      const caseDir = join(workDir, name);
      await mkdir(caseDir, { recursive: true });
      await writeFile(join(caseDir, file), typeConsumer);
      await writeFile(join(caseDir, 'tsconfig.json'), JSON.stringify({ compilerOptions, files: [file] }));
      await execFileAsync(process.execPath, [tscCli, '-p', join(caseDir, 'tsconfig.json')], { cwd: caseDir });
    }
  }, 30_000);
});

/// <reference types="vite/client" />

import type { VisualCase } from '../types';

export type VisualCaseName = `${'basemap' | 'component' | 'data' | 'layer'}-${string}-${string}`;

const modules = import.meta.glob<() => VisualCase>('./{basemap,component,data,layer}-*-*.ts', {
  eager: true,
  import: 'createCase',
});
const cases = new Map(Object.entries(modules).map(([path, createCase]) => [path.slice(2, -3) as VisualCaseName, createCase]));
export const visualCaseNames = [...cases.keys()].sort();

export function createVisualCase(name: VisualCaseName): VisualCase {
  const createCase = cases.get(name);
  if (!createCase) throw new Error(`Unknown visual case: ${name}`);
  return createCase();
}

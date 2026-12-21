import type { FeatureCollection } from 'geojson';
import type { JsonPrimitive, LayerType } from '../layer';

export type WebMCPFilter =
  | { field: string; op: 'eq'; value: JsonPrimitive }
  | { field: string; op: 'in'; values: JsonPrimitive[] }
  | { field: string; op: 'between'; min: number; max: number };

export interface WebMCPField {
  name: string;
  type: 'string' | 'number' | 'boolean';
  unit?: string;
  range?: readonly [number, number];
  categories?: readonly JsonPrimitive[];
}

export interface WebMCPLayer {
  id: string;
  label?: string;
  type: LayerType;
  editable?: readonly ('visible' | 'opacity' | 'fill' | 'stroke' | 'radius' | 'strokeWidth')[];
  fields?: readonly WebMCPField[];
  /** GeoJSON explicitly exposed for analysis. Buffer results include feature properties. */
  analysisData?: FeatureCollection;
  /** Apply a display-only filter. null clears only the WebMCP filter. */
  setFilter?: (filter: WebMCPFilter | null) => void | Promise<void>;
  query?: (filter: WebMCPFilter | null, limit: number) =>
    readonly Record<string, JsonPrimitive>[] | Promise<readonly Record<string, JsonPrimitive>[]>;
}

export type WebMCPAnalysis =
  | { operation: 'buffer'; layerId: string; distanceMeters: number }
  | { operation: 'count_within'; layerId: string; areaLayerId: string };

export interface WebMCPOptions {
  /** Explicit list of business layers exposed to the agent. */
  layers?: readonly WebMCPLayer[];
  basemap?: { presets: readonly string[]; setPreset: (preset: string) => void | Promise<void> };
  /** ID of an existing Popup to use for plain-text results. */
  popupId?: string;
}

export type LayerLookup = (id: unknown) => WebMCPLayer;

export type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: boolean };
  execute(input: unknown): object | Promise<object>;
};

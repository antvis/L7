import type { Map } from '../../map';
import { assert } from '../../utils';
import { parseColor } from '../../utils/color';
import type { LayerLookup, Tool, WebMCPFilter, WebMCPLayer } from '../types';

export function defineTool(name: string, description: string, inputSchema: object,
  run: (input: Record<string, unknown>) => object | Promise<object>, readOnlyHint = false): Tool {
  return {
    name, description, inputSchema, annotations: { readOnlyHint },
    execute(input) {
      assert(isRecord(input), 'Expected an input object');
      return run(input);
    },
  };
}

export function layerLookup(map: Map, layers: readonly WebMCPLayer[]): LayerLookup {
  return (id) => {
    const layer = layers.find((layer) => layer.id === id);
    assert(layer && map.getLayer(layer.id), 'Unknown or unavailable WebMCP layer');
    return layer;
  };
}

export function readView(map: Map) {
  return { ...map.getCamera(), projection: map.getProjection() };
}

export function objectSchema(properties: Record<string, object>, required = Object.keys(properties)) {
  return { type: 'object', properties, required, additionalProperties: false };
}

export const text = { type: 'string', minLength: 1 };
export const number = { type: 'number' };
export const coordinateSchema = { type: 'array', items: number, minItems: 2, maxItems: 2 };
export const layerIdSchema = { layerId: text };
const primitive = { type: ['string', 'number', 'boolean', 'null'] };
const field = { field: text };

export const filterSchema = { oneOf: [
  { type: 'null' },
  objectSchema({ ...field, op: { const: 'eq' }, value: primitive }),
  objectSchema({ ...field, op: { const: 'in' }, values: { type: 'array', items: primitive, minItems: 1 } }),
  objectSchema({ ...field, op: { const: 'between' }, min: number, max: number }),
] };

export const styleProperties = ['opacity', 'fill', 'stroke', 'radius', 'strokeWidth'] as const;
type StyleProperty = typeof styleProperties[number];
const literalStyle = { type: ['number', 'string'] };
export const styleValueSchema = { oneOf: [literalStyle, objectSchema({
  ...field,
  fallback: literalStyle,
  scale: objectSchema({
    type: { enum: ['linear', 'threshold', 'ordinal'] },
    domain: { type: 'array', items: primitive, minItems: 1 },
    range: { type: 'array', items: literalStyle, minItems: 1 },
  }),
})] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isCoordinate(value: unknown): value is [number, number] {
  return Array.isArray(value) && value.length === 2 && value.every(isFiniteNumber);
}

function getField(layer: WebMCPLayer, name: unknown) {
  const field = layer.fields?.find((field) => field.name === name);
  assert(field, `Unknown field for layer "${layer.id}"`);
  return field;
}

export function readFilter(layer: WebMCPLayer, input: unknown): WebMCPFilter | null {
  if (input === null) return null;
  assert(isRecord(input), 'Expected a filter object or null');
  const { name: field, type } = getField(layer, input.field);
  const valid = (value: unknown) => value === null ||
    (type === 'number' ? isFiniteNumber(value) : typeof value === type);
  if (input.op === 'eq') {
    assert(valid(input.value), `Invalid value for field "${field}"`);
    return { field, op: 'eq', value: input.value as WebMCPFilterValue };
  }
  if (input.op === 'in') {
    assert(Array.isArray(input.values) && input.values.length && input.values.every(valid), `Invalid values for field "${field}"`);
    return { field, op: 'in', values: input.values };
  }
  const { min, max } = input;
  assert(input.op === 'between' && type === 'number' && isFiniteNumber(min) && isFiniteNumber(max) && min <= max,
    'between requires a numeric field and min <= max');
  return { field, op: 'between', min, max };
}

type WebMCPFilterValue = Extract<WebMCPFilter, { op: 'eq' }>['value'];

export function readStyleValue(layer: WebMCPLayer, property: StyleProperty, input: unknown) {
  function readLiteral(value: unknown) {
    if (property === 'fill' || property === 'stroke') {
      assert(typeof value === 'string', 'Expected a hex color');
      parseColor(value);
      return value;
    }
    assert(isFiniteNumber(value) && value >= 0, `Expected a non-negative ${property}`);
    assert(property !== 'opacity' || value <= 1, 'opacity must be between 0 and 1');
    return value;
  }

  if (!isRecord(input)) return readLiteral(input);
  assert(property !== 'opacity', 'opacity only accepts a constant');
  const { name: field, type: fieldType } = getField(layer, input.field);
  const { scale } = input;
  assert(isRecord(scale), 'A field style requires a scale');
  const { type, domain } = scale;
  assert(Array.isArray(domain) && domain.length && Array.isArray(scale.range), 'A scale requires domain and range arrays');
  const range = scale.range.map(readLiteral);
  if (type === 'ordinal') {
    assert(domain.length === range.length && domain.every((item) =>
      fieldType === 'number' ? isFiniteNumber(item) : typeof item === fieldType), 'ordinal requires one output per matching category');
  } else {
    assert(fieldType === 'number' && domain.every((value, i) => isFiniteNumber(value) && (!i || value > domain[i - 1])),
      'A numeric scale requires an increasing numeric domain');
    assert((type === 'threshold' && range.length === domain.length + 1) ||
      (type === 'linear' && domain.length === 2 && range.length === 2), 'Invalid domain or range for the selected scale');
  }
  return {
    field,
    fallback: readLiteral(input.fallback),
    scale: { type, domain, range, ...(type === 'linear' && { clamp: true }) },
  };
}

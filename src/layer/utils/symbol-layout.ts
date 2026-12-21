import type { Viewport } from '../../engine';
import type { Layer } from '../layer';
import type { FeatureId } from '../../source';

/** 2D vector in screen coordinates. */
export type ScreenPair = readonly [number, number];

/** [left, top, right, bottom] in CSS pixels relative to the symbol anchor. */
export type SymbolBounds = [number, number, number, number];

export interface CollisionSymbol {
  index: number;
  position: ScreenPair;
  bounds: SymbolBounds;
  alternatives?: readonly SymbolBounds[];
  priority: number;
  featureId?: FeatureId;
}

export function transformedBounds(bounds: SymbolBounds, transform: Float32Array, index: number): SymbolBounds {
  const [left, top, right, bottom] = bounds;
  const [x, y, cos, sin] = transform.subarray(index * 4, index * 4 + 4);
  const cx = x + (left + right) / 2 * cos - (top + bottom) / 2 * sin;
  const cy = y + (left + right) / 2 * sin + (top + bottom) / 2 * cos;
  const rx = (right - left) / 2 * Math.abs(cos) + (bottom - top) / 2 * Math.abs(sin);
  const ry = (right - left) / 2 * Math.abs(sin) + (bottom - top) / 2 * Math.abs(cos);
  return [cx - rx, cy - ry, cx + rx, cy + ry];
}

/** Keeps manual line breaks; wraps by word first, breaking overlong words by glyph. */
export function wrapText(text: string, maxWidth: number, advance: (character: string) => number): string[] {
  return text.split(/\r\n?|\n/).flatMap((paragraph) => {
    if (maxWidth === Infinity) return [paragraph];
    const lines: string[] = [];
    let line = '';
    let width = 0;
    let whitespace = '';
    const flush = () => {
      lines.push(line);
      line = '';
      width = 0;
    };
    const measure = (word: string) => [...word].reduce((total, character) => total + advance(character), 0);
    for (const token of paragraph.match(/\S+|\s+/g) ?? []) {
      if (/^\s/.test(token)) {
        whitespace = token;
        continue;
      }
      const tokenWidth = measure(token);
      if (line && width + measure(whitespace) + tokenWidth > maxWidth) flush();
      if (line) {
        line += whitespace;
        width += measure(whitespace);
      }
      whitespace = '';
      for (const character of token) {
        const size = advance(character);
        if (line && width + size > maxWidth) flush();
        line += character;
        width += size;
      }
    }
    lines.push(line);
    return lines;
  });
}

/** Places screen-space symbols in priority order; returns only bounds that are visible in the current viewport and mutually non-overlapping. */
export function placeSymbols(
  positions: Float32Array,
  bounds: readonly (SymbolBounds | undefined)[],
  order: readonly number[],
  viewport: Viewport,
): (SymbolBounds | undefined)[] {
  const visible: (SymbolBounds | undefined)[] = [];
  const reserve = symbolGrid(viewport);
  for (const index of order) {
    const boundsAt = bounds[index];
    if (!boundsAt) continue;
    const box = projectSymbol([positions[index * 2], positions[index * 2 + 1]], boundsAt, viewport);
    if (box && reserve([box])) visible[index] = boundsAt;
  }
  return visible;
}

function projectSymbol(position: ScreenPair, bounds: SymbolBounds, viewport: Viewport): SymbolBounds | undefined {
  const coordinates: [number, number] = [position[0], position[1]];
  if ((viewport.projectDepth?.(coordinates) ?? 0) > 1) return;
  const [x, y] = viewport.project(coordinates);
  const px = x / viewport.dpr;
  const py = y / viewport.dpr;
  if (!Number.isFinite(px + py)) return;
  return [px + bounds[0] - 1, py + bounds[1] - 1, px + bounds[2] + 1, py + bounds[3] + 1];
}

function symbolGrid(viewport: Viewport): (boxes: SymbolBounds[]) => boolean {
  const width = viewport.width / viewport.dpr;
  const height = viewport.height / viewport.dpr;
  const size = 32;
  const columns = Math.ceil(width / size) + 1;
  const cells = new Map<number, SymbolBounds[]>();
  return (boxes) => {
    const pending: [number, SymbolBounds][] = [];
    for (const box of boxes) {
      const [left, top, right, bottom] = box;
      if (right < 0 || bottom < 0 || left > width || top > height) continue;
      for (let row = Math.floor(Math.max(0, top) / size); row <= Math.floor(Math.min(height, bottom) / size); row++) {
        for (let col = Math.floor(Math.max(0, left) / size); col <= Math.floor(Math.min(width, right) / size); col++) {
          const cell = row * columns + col;
          if (cells.get(cell)?.some(([l, t, r, b]) => left < r && right > l && top < b && bottom > t)) return false;
          pending.push([cell, box]);
        }
      }
    }
    for (const [cell, box] of pending) {
      const entries = cells.get(cell);
      if (entries) entries.push(box);
      else cells.set(cell, [box]);
    }
    return pending.length > 0;
  };
}

/** Groups with the same name share collision space. Symbols with the same ID at the same location avoid collisions as a whole. */
export function placeSymbolLayers(layers: readonly Layer[], viewport: Viewport): void {
  type Candidate = { priority: number; symbols: { layer: Layer; index: number; boxes: SymbolBounds[] }[] };
  const groups = new Map<string | Layer, Map<string, Candidate>>();
  const visible = new Map<Layer, Map<number, number>>();
  for (const layer of layers) {
    if (!layer.getCollisionSymbols) continue;
    visible.set(layer, new Map());
    const key = layer.collisionGroup ?? layer;
    const group = groups.get(key) ?? new Map<string, Candidate>();
    groups.set(key, group);
    for (const { index, position, bounds, alternatives, priority, featureId } of layer.getCollisionSymbols(viewport)) {
      const box = projectSymbol(position, bounds, viewport);
      if (!box) continue;
      const symbolKey = layer.collisionGroup !== undefined && featureId !== undefined
        ? JSON.stringify([featureId, ...position]) : JSON.stringify([layer.id, index]);
      const candidate = group.get(symbolKey) ?? { priority, symbols: [] };
      group.set(symbolKey, candidate);
      candidate.priority = Math.max(priority, candidate.priority);
      const boxes = [box, ...(alternatives ?? []).map((alternative) => projectSymbol(position, alternative, viewport)!)];
      candidate.symbols.push({ layer, index, boxes });
    }
  }
  for (const group of groups.values()) {
    const reserve = symbolGrid(viewport);
    for (const { symbols } of [...group.values()].sort((a, b) => b.priority - a.priority)) {
      const length = Math.max(...symbols.map(({ boxes }) => boxes.length));
      for (let index = 0; index < length; index++) {
        if (!reserve(symbols.map(({ boxes }) => boxes[index] ?? boxes[0]))) continue;
        for (const symbol of symbols) visible.get(symbol.layer)!.set(symbol.index, index < symbol.boxes.length ? index : 0);
        break;
      }
    }
  }
  for (const [layer, indexes] of visible) layer.applyCollisionSymbols?.(indexes, viewport);
}

export function pickSymbol(
  positions: Float32Array,
  bounds: readonly (SymbolBounds | undefined)[],
  pixel: [number, number],
  viewport: Viewport,
  transforms?: Float32Array,
): number | null {
  let nearest: number | null = null;
  let nearestDistance = Infinity;
  for (let index = 0; index < bounds.length; index++) {
    const box = bounds[index];
    if (!box) continue;
    const coordinates: [number, number] = [positions[index * 2], positions[index * 2 + 1]];
    if ((viewport.projectDepth?.(coordinates) ?? 0) > 1) continue;
    const [x, y] = viewport.project(coordinates);
    const offset = index * 4;
    const dx = (pixel[0] - x) / viewport.dpr - (transforms?.[offset] ?? 0);
    const dy = (pixel[1] - y) / viewport.dpr - (transforms?.[offset + 1] ?? 0);
    const cosine = transforms?.[offset + 2] ?? 1;
    const sine = transforms?.[offset + 3] ?? 0;
    const localX = cosine * dx + sine * dy;
    const localY = -sine * dx + cosine * dy;
    const distance = dx * dx + dy * dy;
    if (localX >= box[0] && localY >= box[1] && localX <= box[2] && localY <= box[3] && distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  }
  return nearest;
}

import { Buffer, type Device } from '@luma.gl/core';
import type { DataTable, FeatureId } from '../../source';
import { parseColor } from '../../utils/color';
import type { FeatureState } from '../layer';
import { resolveAccessor, type AccessorValue, type ColorValue } from './attributes';

interface PaintState {
  visible?: boolean;
  color?: ColorValue;
}

/** Updates the color channel of vertices or instances while keeping geometry buffers. Each feature occupies a contiguous span. */
export class FeatureStyles {
  private readonly ids?: readonly (FeatureId | undefined)[];
  private rows?: Map<FeatureId, number[]>;
  private readonly states = new Map<FeatureId, PaintState>();
  private readonly highlights = new Map<FeatureId, PaintState>();
  private offsets: Uint32Array = new Uint32Array();
  private colors = new Float32Array();
  private buffer?: Buffer;

  constructor(data: DataTable, getId: AccessorValue<FeatureId> | undefined, private readonly baseColors: Float32Array, private readonly opacity: number) {
    this.ids = getId === undefined ? data.featureIds : resolveAccessor(data, getId);
  }

  idAt(index: number): FeatureId {
    return this.ids?.[index] ?? index;
  }

  hasStableId(id: FeatureId): boolean {
    return this.ids?.includes(id) ?? false;
  }

  visibleAt(index: number): boolean {
    return this.states.get(this.idAt(index))?.visible !== false;
  }

  build(device: Device, offsets: Uint32Array): Buffer {
    this.offsets = offsets;
    this.colors = new Float32Array(offsets[offsets.length - 1] * 4);
    for (let index = 0; index < offsets.length - 1; index++) this.paint(index);
    this.buffer = device.createBuffer({ data: this.colors, usage: Buffer.VERTEX | Buffer.COPY_DST });
    return this.buffer;
  }

  detach(): void {
    this.buffer = undefined;
  }

  set(updates: ReadonlyMap<FeatureId, FeatureState | null>, paint: 'fill' | 'stroke', highlight = false): void {
    if (updates.size === 0) return;
    const states = highlight ? this.highlights : this.states;
    const length = this.baseColors.length / 4;
    if (this.ids && !this.rows) {
      this.rows = new Map();
      for (let index = 0; index < length; index++) {
        const id = this.idAt(index);
        const group = this.rows.get(id);
        if (group) group.push(index);
        else this.rows.set(id, [index]);
      }
    }
    let first = Infinity;
    let last = 0;
    for (const [id, state] of updates) {
      let rows = this.rows?.get(id);
      if (!this.rows && typeof id === 'number' && Number.isInteger(id) && id >= 0 && id < length) rows = [id];
      if (!rows) continue;
      if (state === null) {
        if (!states.delete(id)) continue;
      } else {
        const color = state[paint];
        states.set(id, { visible: state.visible, color: Array.isArray(color) ? [...color] : color });
      }
      if (!this.buffer) continue;
      for (const index of rows) {
        this.paint(index);
        first = Math.min(first, this.offsets[index]);
        last = Math.max(last, this.offsets[index + 1]);
      }
    }
    if (first < last) this.buffer?.write(this.colors.subarray(first * 4, last * 4), first * 4 * Float32Array.BYTES_PER_ELEMENT);
  }

  private paint(index: number): void {
    const id = this.idAt(index);
    const state = this.states.get(id);
    const color = this.highlights.get(id)?.color ?? state?.color;
    const [r, g, b, a] = color === undefined
      ? this.baseColors.subarray(index * 4, index * 4 + 4)
      : parseColor(color);
    // Negative alpha is reserved for the hidden state; the fragment shader skips both color and depth writes.
    const alpha = state?.visible === false ? -1 : color === undefined ? a : a * this.opacity;
    for (let offset = this.offsets[index] * 4; offset < this.offsets[index + 1] * 4; offset += 4) {
      this.colors[offset] = r;
      this.colors[offset + 1] = g;
      this.colors[offset + 2] = b;
      this.colors[offset + 3] = alpha;
    }
  }
}

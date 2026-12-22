import type { FeatureCollection } from '../../source';

export class DrawHistory {
  private readonly past: FeatureCollection[] = [];
  private readonly future: FeatureCollection[] = [];

  constructor(private maxSize = 100) {}

  setMaxSize(maxSize = 100): void {
    this.maxSize = maxSize;
    const excess = this.past.length - Math.max(1, maxSize);
    if (excess > 0) this.past.splice(0, excess);
  }

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  get canRedo(): boolean {
    return this.future.length > 0;
  }

  record(data: FeatureCollection): void {
    this.past.push(structuredClone(data));
    if (this.past.length > Math.max(1, this.maxSize)) this.past.shift();
    this.future.length = 0;
  }

  undo(current: FeatureCollection): FeatureCollection | undefined {
    const previous = this.past.pop();
    if (!previous) return undefined;
    this.future.push(structuredClone(current));
    return structuredClone(previous);
  }

  redo(current: FeatureCollection): FeatureCollection | undefined {
    const next = this.future.pop();
    if (!next) return undefined;
    this.past.push(structuredClone(current));
    return structuredClone(next);
  }
}

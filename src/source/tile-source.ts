/** Canonical XYZ coordinates supplied to a tile loader. */
export interface TileCoordinates {
  readonly z: number;
  readonly x: number;
  readonly y: number;
}

/** Resolve null for a missing tile, or reject on a load failure. */
export type TileLoader<T> = (tile: TileCoordinates, signal: AbortSignal) => Promise<T | null>;

export interface TileSourceOptions<T> {
  maxCacheSize: number;
  maxConcurrentRequests?: number;
  cancelInvisibleRequests?: boolean;
  load(id: string, signal: AbortSignal): Promise<T>;
  invalidate(): void;
  onError?(id: string, error: unknown): void;
}

/** Shares tile request, cancellation and LRU cache lifecycles. */
export class TileSource<T> {
  private readonly cache = new Map<string, T>();
  private readonly inflight = new Map<string, AbortController>();
  private visible = new Set<string>();

  constructor(private readonly options: TileSourceOptions<T>) {}

  setVisible(ids: Iterable<string>): void {
    this.visible = new Set(ids);
    if (this.options.cancelInvisibleRequests) {
      for (const [id, controller] of this.inflight) {
        if (this.visible.has(id)) continue;
        controller.abort();
        this.inflight.delete(id);
      }
    }
    this.evict();
  }

  has(id: string): boolean {
    return this.cache.has(id);
  }

  get(id: string): T | undefined {
    const value = this.cache.get(id);
    if (value === undefined) return undefined;
    this.cache.delete(id);
    this.cache.set(id, value);
    return value;
  }

  ensure(id: string, maxConcurrentRequests = this.options.maxConcurrentRequests ?? Infinity): void {
    if (this.cache.has(id) || this.inflight.has(id)) return;
    if (this.inflight.size >= maxConcurrentRequests) return;
    const controller = new AbortController();
    this.inflight.set(id, controller);
    this.options.load(id, controller.signal)
      .then((value) => {
        if (controller.signal.aborted) return;
        this.cache.delete(id);
        this.cache.set(id, value);
        this.evict();
        if (this.options.maxConcurrentRequests === undefined) this.options.invalidate();
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted ||
            (error instanceof DOMException && error.name === 'AbortError')) return;
        this.options.onError?.(id, error);
      })
      .finally(() => {
        if (this.inflight.get(id) !== controller) return;
        this.inflight.delete(id);
        if (this.options.maxConcurrentRequests !== undefined) this.options.invalidate();
      });
  }

  clear(): void {
    for (const controller of this.inflight.values()) controller.abort();
    this.inflight.clear();
    this.cache.clear();
    this.visible.clear();
  }

  private evict(): void {
    while (this.cache.size > this.options.maxCacheSize) {
      const oldest = [...this.cache.keys()].find((id) => !this.visible.has(id));
      if (!oldest) return;
      this.cache.delete(oldest);
    }
  }
}

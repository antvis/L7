import { TileSource, type TileLoader } from '../../source';
import { assert } from '../../utils';
import { decodeMvtTile, tileFromId, type DecodedMvtTile } from '../utils';

export interface MvtSourceOptions {
  /** XYZ PBF URL template or a loader returning PBF bytes. */
  tiles: string | TileLoader<ArrayBuffer | Uint8Array>;
  /** A property with a stable ID across tiles, optionally specified per source layer. */
  promoteId?: string | Record<string, string>;
  minTileZoom?: number;
  maxTileZoom?: number;
  maxCacheSize?: number;
}

interface Subscriber {
  invalidate(): void;
  visible: readonly string[];
}

/** Loads and decodes XYZ vector tiles once for all layers using this source. */
class MvtSource {
  readonly minTileZoom: number;
  readonly maxTileZoom: number;
  private readonly subscribers = new Set<Subscriber>();
  private readonly cache: TileSource<DecodedMvtTile>;

  constructor(options: MvtSourceOptions) {
    assert(typeof options?.tiles === 'string' || typeof options?.tiles === 'function', 'MVT source requires a tiles URL template or loader', TypeError);
    this.minTileZoom = options.minTileZoom ?? 0;
    this.maxTileZoom = options.maxTileZoom ?? 20;
    this.cache = new TileSource({
      maxCacheSize: options.maxCacheSize ?? 64,
      cancelInvisibleRequests: true,
      load: (id, signal) => this.loadTile(id, options, signal),
      invalidate: () => {
        for (const subscriber of this.subscribers) subscriber.invalidate();
      },
      onError: (id, error) => console.warn('[l7] MVT tile load failed:', id, error),
    });
  }

  has(id: string): boolean {
    return this.cache.has(id);
  }

  get(id: string): DecodedMvtTile | undefined {
    return this.cache.get(id);
  }

  /** Track the tiles needed by one layer without cancelling requests from another. */
  subscribe(invalidate: () => void) {
    const subscriber: Subscriber = { invalidate, visible: [] };
    this.subscribers.add(subscriber);
    return {
      get visible() { return subscriber.visible; },
      request: (requested: readonly string[], displayed: readonly string[]) => {
        if (!requested.length && !displayed.length && !subscriber.visible.length) return;
        subscriber.visible = [...requested, ...displayed];
        this.updateVisible();
        for (const id of requested) this.cache.ensure(id);
      },
      release: () => {
        this.subscribers.delete(subscriber);
        if (this.subscribers.size) this.updateVisible();
        else this.cache.clear();
      },
    };
  }

  private updateVisible(): void {
    this.cache.setVisible([...this.subscribers].flatMap(({ visible }) => visible));
  }

  private async loadTile(id: string, { tiles, promoteId }: MvtSourceOptions, signal: AbortSignal): Promise<DecodedMvtTile> {
    const tile = tileFromId(id);
    let bytes: ArrayBuffer | Uint8Array | null;
    if (typeof tiles === 'function') {
      bytes = await tiles(tile, signal);
    } else {
      const url = tiles.replace('{z}', String(tile.z)).replace('{x}', String(tile.x)).replace('{y}', String(tile.y));
      const response = await fetch(url, { signal });
      assert(response.ok, `HTTP ${response.status} ${response.statusText}`);
      bytes = await response.arrayBuffer();
    }
    signal.throwIfAborted();
    if (bytes === null) return new Map();
    return decodeMvtTile(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), tile, promoteId);
  }
}

const sources = new WeakMap<MvtSourceOptions, MvtSource>();

/** Share a cache only among layers that use the same data options object. */
export function resolveMvtSource(data: MvtSourceOptions): MvtSource {
  let source = sources.get(data);
  if (!source) {
    source = new MvtSource(data);
    sources.set(data, source);
  }
  return source;
}

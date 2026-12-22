import type { Feature, FeatureCollection, FeatureId } from '../../source';

let nextDrawId = 1;

function clone<T>(value: T): T {
  return structuredClone(value);
}

function isFeatureCollection(value: Feature | FeatureCollection): value is FeatureCollection {
  return 'features' in value;
}

function validateFeature(feature: Feature): void {
  if (!['Point', 'MultiPoint', 'LineString', 'MultiLineString', 'Polygon', 'MultiPolygon'].includes(feature.geometry.type)) {
    throw new Error(`[l7] Unsupported geometry: ${feature.geometry.type}`);
  }
}

export class DrawStore {
  private features: Feature[] = [];

  constructor(data?: FeatureCollection) {
    if (data) this.set(data);
  }

  add(input: Feature | FeatureCollection): FeatureId[] {
    const additions = clone(isFeatureCollection(input) ? input.features : [input]);
    const ids = new Set(this.features.map((feature) => feature.id));
    for (const feature of additions) {
      validateFeature(feature);
      feature.type = 'Feature';
      feature.properties ??= {};
      feature.id ??= this.createId(ids);
      if (ids.has(feature.id)) throw new Error(`[l7] Duplicate feature ID: ${String(feature.id)}`);
      ids.add(feature.id);
    }
    this.features.push(...additions);
    return additions.map((feature) => feature.id!);
  }

  get(id: FeatureId): Feature | undefined {
    const feature = this.features.find((item) => item.id === id);
    return feature ? clone(feature) : undefined;
  }

  getAll(): FeatureCollection {
    return { type: 'FeatureCollection', features: clone(this.features) };
  }

  set(data: FeatureCollection): void {
    const next = new DrawStore();
    next.add(data);
    this.features = next.features;
  }

  update(feature: Feature): void {
    validateFeature(feature);
    const index = this.features.findIndex((item) => item.id === feature.id);
    if (index < 0) throw new Error(`[l7] Feature not found: ${String(feature.id)}`);
    this.features[index] = clone(feature);
  }

  delete(ids: FeatureId | readonly FeatureId[]): Feature[] {
    const targets = new Set<FeatureId>(Array.isArray(ids) ? ids : [ids]);
    const deleted = this.features.filter((feature) => targets.has(feature.id!));
    this.features = this.features.filter((feature) => !targets.has(feature.id!));
    return clone(deleted);
  }

  deleteAll(): void {
    this.features = [];
  }

  setProperty(id: FeatureId, property: string, value: unknown): Feature {
    const index = this.features.findIndex((item) => item.id === id);
    if (index < 0) throw new Error(`[l7] Feature not found: ${String(id)}`);
    const next = clone(this.features[index]);
    next.properties ??= {};
    next.properties[property] = clone(value);
    this.features[index] = next;
    return clone(next);
  }

  /** Internal read-only access. Do not mutate the returned features. */
  getFeatures(): readonly Feature[] {
    return this.features;
  }

  get length(): number {
    return this.features.length;
  }

  private createId(ids: Set<FeatureId | undefined>): FeatureId {
    let id = `draw-${nextDrawId++}`;
    while (ids.has(id)) id = `draw-${nextDrawId++}`;
    return id;
  }
}

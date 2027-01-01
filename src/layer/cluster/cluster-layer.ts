import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import Supercluster from 'supercluster';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable, FeatureCollection, FeatureId } from '../../source';
import type { Layer, LayerContext, PickInfo, PickableLayerOptions } from '../layer';
import {
  extractPositions,
  OVER_BLEND,
  projectionUniforms,
  resolveColorsFrom,
  resolveFloatsFrom,
  resolveLayerId,
  resolveOpacity,
  resolvePickable,
  resolveVisible,
  SPRITE_FRAGMENT,
  SPRITE_VERTEX,
  type AccessorValue,
  type ColorValue,
} from '../utils';
import { getProperties } from '../../utils';
import { pickPoint } from '../point/pick';
import { ResourceTracker } from '../utils/resource-tracker';

// Minimal read surface of supercluster cluster/leaf features
interface Feature {
  id?: FeatureId;
  geometry: { coordinates: [number, number] };
  properties: Record<string, unknown> | null;
}

const WORLD_BBOX: [number, number, number, number] = [-180, -85, 180, 85];

export interface ClusterOptions extends PickableLayerOptions {
  /** Cluster distance (512-pixel tile grid), defaults to 40; does not affect point draw size. */
  clusterRadius?: number;
  /** Maximum zoom for clustering (points render individually beyond it), defaults to 16 */
  maxClusterZoom?: number;
  /** Minimum number of points to form a cluster, defaults to 2 */
  minPoints?: number;
  /** Point draw radius (CSS px), defaults to 5; cluster features receive isCluster / pointCount, leaves receive original properties. */
  radius?: AccessorValue<number>;
  /** Hex color or RGBA 0-1 tuple, defaults to #1890ff; mapped per feature as above */
  fill?: AccessorValue<ColorValue>;
  /** Outline color, defaults to black; uses the same properties as fill. */
  stroke?: AccessorValue<ColorValue>;
  /** Outline width in CSS pixels, defaults to 0. */
  strokeWidth?: AccessorValue<number>;
}

/**
 * Cluster point layer: supercluster hierarchical clustering; clusters split/merge automatically on zoom
 * (re-clustering + GPU buffer rebuild on integer zoom changes).
 */
export class ClusterLayer implements Layer {
  readonly id: string;
  readonly data: DataTable;
  readonly visible: boolean;
  readonly pickable: boolean;
  onHover?: (info: PickInfo | null) => void;
  onClick?: (info: PickInfo) => void;
  private readonly index: Supercluster;
  private readonly maxZoom: number;
  private readonly radiusOption: AccessorValue<number>;
  private readonly colorOption: AccessorValue<ColorValue>;
  private readonly opacity: number;
  private readonly strokeOption?: { color: AccessorValue<ColorValue>; width: AccessorValue<number> };
  private stroke?: { colors: Float32Array; widths: Float32Array };
  private features: Feature[] = [];
  private positions: Float32Array = new Float32Array(0);
  private sizes: Float32Array = new Float32Array(0);
  private colors: Float32Array = new Float32Array(0);
  private clusteredZoom = -1;
  private readonly modelResources = new ResourceTracker();
  private device: Device | null = null;
  private model: Model | null = null;

  constructor(data: DataTable, options: ClusterOptions = {}) {
    this.id = resolveLayerId(options, 'cluster-layer');
    this.data = data;
    this.visible = resolveVisible(options);
    this.pickable = resolvePickable(options);
    this.onHover = options.onHover;
    this.onClick = options.onClick;
    this.maxZoom = options.maxClusterZoom ?? 16;
    this.radiusOption = options.radius ?? 5;
    this.colorOption = options.fill ?? '#1890ff';
    this.opacity = resolveOpacity(options);
    if (options.strokeWidth !== undefined && options.strokeWidth !== 0) {
      this.strokeOption = { color: options.stroke ?? '#000000', width: options.strokeWidth };
    }

    // DataTable → GeoJSON features fed to supercluster
    const positions = extractPositions(data);
    const features: unknown[] = [];
    for (let i = 0; i < data.length; i++) {
      features.push({
        type: 'Feature',
        id: data.featureIds?.[i],
        geometry: { type: 'Point', coordinates: [positions[i * 2], positions[i * 2 + 1]] },
        properties: getProperties(data, i) ?? {},
      });
    }
    this.index = new Supercluster({
      radius: options.clusterRadius ?? 40,
      maxZoom: this.maxZoom,
      minPoints: options.minPoints ?? 2,
    });
    this.index.load(features as never[]);

    // Aggregate at zoom 0 during construction (the first draw re-clusters at the actual zoom)
    this.applyClusters(0);
  }

  build({ device }: LayerContext): void {
    this.modelResources.destroy();
    this.device = device;
    this.model = this.createModel(device);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const vp = viewport as WebMercatorViewport;
    const zoom = this.clusterZoom(vp.zoom);
    if (zoom !== this.clusteredZoom) this.applyClusters(zoom);
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(vp);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickPoint(
      this.positions, pixel, viewport, this.sizes, 'circle', undefined, 'nearest', undefined, 1, this.stroke?.widths,
    );
  }

  getFeatureProperties(index: number): Record<string, unknown> | null {
    return this.features[index].properties;
  }

  /** Input ID of a single point; a cluster has none. */
  getFeatureId(index: number): FeatureId | undefined {
    const { id, properties } = this.features[index];
    return properties?.isCluster ? undefined : id;
  }

  /** Cluster centers and their properties at a map zoom, for overlays such as count labels. */
  getClusters(zoom: number): FeatureCollection {
    const level = this.clusterZoom(zoom);
    const features = level === this.clusteredZoom ? this.features : this.readClusters(level);
    return {
      type: 'FeatureCollection',
      features: features.flatMap(({ geometry, properties }) => properties?.isCluster ? [{
        geometry: { type: 'Point', coordinates: [...geometry.coordinates] },
        properties: { ...properties },
      }] : []),
    };
  }

  destroy(): void {
    this.modelResources.destroy();
    this.model = null;
    this.device = null;
  }

  private clusterZoom(zoom: number): number {
    // Supercluster stores unclustered points at maxZoom + 1.
    return Math.max(0, Math.min(this.maxZoom + 1, Math.floor(zoom)));
  }

  private readClusters(zoom: number): Feature[] {
    return (this.index.getClusters(WORLD_BBOX, zoom) as unknown as Feature[]).map(
      (feature) => {
        const properties = feature.properties ?? {};
        const rest = { ...properties };
        const cluster = rest.cluster;
        const clusterId = rest.cluster_id;
        const pointCount = rest.point_count;
        delete rest.cluster;
        delete rest.cluster_id;
        delete rest.point_count;
        delete rest.point_count_abbreviated;
        return {
          ...feature,
          properties: cluster
            ? { ...rest, isCluster: true, clusterId, pointCount }
            : { ...rest, isCluster: false },
        };
      },
    );
  }

  /** Rebuilds the render data for the current cluster zoom. */
  private applyClusters(zoom: number): void {
    this.clusteredZoom = zoom;
    this.features = this.readClusters(zoom);
    const n = this.features.length;
    this.positions = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const [lng, lat] = this.features[i].geometry.coordinates;
      this.positions[i * 2] = lng;
      this.positions[i * 2 + 1] = lat;
    }
    const properties = (index: number) => this.features[index].properties;
    const radii = resolveFloatsFrom(properties, n, this.radiusOption);
    for (let index = 0; index < radii.length; index++) {
      radii[index] = radii[index] * 2;
    }
    this.sizes = radii;
    this.colors = resolveColorsFrom(properties, n, this.colorOption, this.opacity);
    if (this.strokeOption) {
      this.stroke = {
        widths: resolveFloatsFrom(properties, n, this.strokeOption.width),
        colors: resolveColorsFrom(properties, n, this.strokeOption.color, this.opacity),
      };
    }
    // Integer zoom change → GPU buffer rebuild
    this.modelResources.destroy();
    this.model = null;
    if (this.device) this.model = this.createModel(this.device);
  }

  private createModel(device: Device): Model | null {
    if (this.positions.length === 0) return null;
    const { stroke } = this;
    return this.modelResources.add(new Model(device, {
      id: this.id,
      vs: SPRITE_VERTEX,
      fs: SPRITE_FRAGMENT,
      defines: stroke ? { POINT_STROKE: true } : undefined,
      topology: 'point-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
        ...(stroke ? [
          { name: 'a_stroke_width', format: 'float32' },
          { name: 'a_stroke_color', format: 'float32x4' },
        ] as const : []),
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.modelResources.add(device.createBuffer({ data: this.positions })),
        a_size: this.modelResources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.modelResources.add(device.createBuffer({ data: this.colors })),
        ...(stroke && {
          a_stroke_width: this.modelResources.add(device.createBuffer({ data: stroke.widths })),
          a_stroke_color: this.modelResources.add(device.createBuffer({ data: stroke.colors })),
        }),
      },
      parameters: OVER_BLEND,
    }));
  }
}

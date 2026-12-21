import { Model } from '@luma.gl/engine';
import type { Device, RenderPass } from '@luma.gl/core';
import Supercluster from 'supercluster';
import type { Viewport, WebMercatorViewport } from '../../engine';
import type { DataTable } from '../../source';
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

// supercluster 簇/叶子特征的最小读取面
interface Feature {
  geometry: { coordinates: [number, number] };
  properties: Record<string, unknown> | null;
}

const WORLD_BBOX: [number, number, number, number] = [-180, -85, 180, 85];

export interface ClusterOptions extends PickableLayerOptions {
  /** 聚类半径（屏幕像素 @512 世界网格，supercluster 语义），默认 40 */
  clusterRadiusPixels?: number;
  /** 聚类的最大 zoom（超过则逐点渲染），默认 16 */
  maxClusterZoom?: number;
  /** 形成聚类所需的最少点数，默认 2 */
  minPoints?: number;
  /** 点半径（px），默认 5；簇要素收到 isCluster / pointCount，叶子收到原始属性 */
  radius?: AccessorValue<number>;
  /** 十六进制颜色或 RGBA 0-1 元组，默认 #1890ff；同上按要素映射 */
  fill?: AccessorValue<ColorValue>;
}

/**
 * 聚合点图层：supercluster 分层聚类，缩放时簇自动分裂/合并
 * （整数 zoom 变更时重聚 + 重建 GPU 缓冲）。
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

    // DataTable → GeoJSON features 喂给 supercluster
    const positions = extractPositions(data);
    const features: unknown[] = [];
    for (let i = 0; i < data.length; i++) {
      features.push({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [positions[i * 2], positions[i * 2 + 1]] },
        properties: getProperties(data, i) ?? {},
      });
    }
    this.index = new Supercluster({
      radius: options.clusterRadiusPixels ?? 40,
      maxZoom: this.maxZoom,
      minPoints: options.minPoints ?? 2,
    });
    this.index.load(features as never[]);

    // 构造期先按 zoom 0 聚合（首帧 draw 会按实际 zoom 重聚）
    this.applyClusters(0);
  }

  build({ device }: LayerContext): void {
    this.modelResources.destroy();
    this.device = device;
    this.model = this.createModel(device);
  }

  draw(renderPass: RenderPass, viewport: Viewport): void {
    const vp = viewport as WebMercatorViewport;
    // supercluster 在 maxZoom + 1 层存放原始点，更高层级复用这组数据。
    const zoom = Math.max(0, Math.min(this.maxZoom + 1, Math.floor(vp.zoom)));
    if (zoom !== this.clusteredZoom) this.applyClusters(zoom);
    const model = this.model;
    if (!model) return;
    (model as Model & { props: { uniforms: Record<string, unknown> } }).props.uniforms =
      projectionUniforms(vp);
    model.draw(renderPass);
  }

  pick(pixel: [number, number], viewport: Viewport): number | null {
    return pickPoint(this.positions, pixel, viewport, this.sizes);
  }

  getFeatureProperties(index: number): Record<string, unknown> | null {
    return this.features[index].properties;
  }

  destroy(): void {
    this.modelResources.destroy();
    this.model = null;
    this.device = null;
  }

  /** 取指定 zoom 的簇并重建渲染数据。 */
  private applyClusters(zoom: number): void {
    this.clusteredZoom = zoom;
    this.features = (this.index.getClusters(WORLD_BBOX, zoom) as unknown as Feature[]).map(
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
    const n = this.features.length;
    this.positions = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const [lng, lat] = this.features[i].geometry.coordinates;
      this.positions[i * 2] = lng;
      this.positions[i * 2 + 1] = lat;
    }
    const radii = resolveFloatsFrom((i) => this.features[i].properties, n, this.radiusOption);
    for (let index = 0; index < radii.length; index++) {
      radii[index] = radii[index] * 2;
    }
    this.sizes = radii;
    this.colors = resolveColorsFrom(
      (i) => this.features[i].properties,
      n,
      this.colorOption,
      this.opacity,
    );
    // 整数 zoom 变更 → GPU 缓冲重建
    this.modelResources.destroy();
    this.model = null;
    if (this.device) this.model = this.createModel(this.device);
  }

  private createModel(device: Device): Model | null {
    if (this.positions.length === 0) return null;
    return this.modelResources.add(new Model(device, {
      id: this.id,
      vs: SPRITE_VERTEX,
      fs: SPRITE_FRAGMENT,
      topology: 'point-list',
      bufferLayout: [
        { name: 'a_pos', stepMode: 'vertex', format: 'float32x2' },
        { name: 'a_size', stepMode: 'vertex', format: 'float32' },
        { name: 'a_color', stepMode: 'vertex', format: 'float32x4' },
      ],
      vertexCount: this.positions.length / 2,
      attributes: {
        a_pos: this.modelResources.add(device.createBuffer({ data: this.positions })),
        a_size: this.modelResources.add(device.createBuffer({ data: this.sizes })),
        a_color: this.modelResources.add(device.createBuffer({ data: this.colors })),
      },
      parameters: OVER_BLEND,
    }));
  }
}

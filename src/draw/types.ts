import type { ControlPosition, CustomControlButton } from '../component/control';
import type { ColorValue } from '../layer';
import type { Feature, FeatureCollection, Position } from '../source';

export type DrawMode =
  | 'select'
  | 'point'
  | 'line'
  | 'polygon'
  | 'rectangle'
  | 'circle'
  | 'static';

export type DrawGeometryMode = Exclude<DrawMode, 'select' | 'static'>;
export type DrawModeState = 'ready' | 'drawing';
export type DrawInteraction = 'click-move' | 'click-drag' | 'click-move-or-drag';
export type DrawValidationPhase = 'provisional' | 'commit' | 'finish';
export type DrawVisibility = 'normal' | 'active';

export interface DrawValidationContext {
  mode: DrawGeometryMode;
  phase: DrawValidationPhase;
}

export type DrawValidationResult = boolean | {
  valid: boolean;
  reason?: string;
};

export interface DrawModeOptions {
  minPoints?: number;
  maxPoints?: number;
  continueDrawing?: boolean;
  interaction?: DrawInteraction;
  /** 圆或正多边形的边数，默认 64，最小为 3。 */
  steps?: number;
  /** 拖拽创建线/面时的采样规则。 */
  dragSample?: {
    /** 两次采样的最小 CSS 像素距离，默认 12。 */
    distance?: number;
    /** 两次采样的最小毫秒间隔，默认 40。 */
    interval?: number;
  };
  validate?: (
    feature: Feature,
    context: DrawValidationContext,
  ) => DrawValidationResult;
}

export interface DrawConstraintOptions {
  /** 是否允许线/面自相交，默认 true。 */
  allowSelfIntersection?: boolean;
  minLength?: number;
  maxLength?: number;
  minArea?: number;
  maxArea?: number;
  minRadius?: number;
  maxRadius?: number;
  /** 禁止与指定图形相交。 */
  preventIntersectionWith?: FeatureCollection | Feature[];
  /** 要求全部坐标位于指定 Polygon/MultiPolygon 内且不进入孔。 */
  containWithin?: Feature;
}

export interface DrawEditOptions {
  draggable?: boolean;
  coordinates?: {
    draggable?: boolean;
    midpoints?: boolean;
    deletable?: boolean;
  };
}

export interface DrawDistanceOptions {
  enabled?: boolean;
  showSegment?: boolean;
  showTotal?: boolean;
  showWhen?: readonly DrawVisibility[];
  format?: (meters: number) => string;
}

export interface DrawAreaOptions {
  enabled?: boolean;
  showWhen?: readonly DrawVisibility[];
  format?: (squareMeters: number) => string;
}

export type DrawControlButton =
  | 'select'
  | 'point'
  | 'line'
  | 'polygon'
  | 'rectangle'
  | 'circle'
  | 'undo'
  | 'redo'
  | 'delete'
  | 'clear';

export type DrawControlItem = DrawControlButton | CustomControlButton;

export interface DrawHistoryOptions {
  /** 最多保存的历史快照数，默认 100。 */
  maxSize?: number;
}

export interface DrawSnappingOptions {
  toCoordinate?: boolean;
  toLine?: boolean;
  toMidpoint?: boolean;
  toDegree?: {
    degree: number;
    backTracking?: boolean;
  };
  toCustom?: (position: Position) => Position | null;
  showGuides?: boolean;
  coordinateTolerance?: number;
  lineTolerance?: number;
  filter?: (feature: Feature) => boolean;
  /** 默认只吸附当前绘制数据，也可提供外部或动态数据。 */
  data?: 'draw' | FeatureCollection | Feature[] | ((position: Position) => FeatureCollection | Feature[]);
}

export interface DrawHelperOptions {
  draw?: string;
  drawContinue?: string;
  drawFinish?: string;
  edit?: string;
}

export interface DrawStyleOptions {
  normalColor?: ColorValue;
  activeColor?: ColorValue;
  hoverColor?: ColorValue;
  draftColor?: ColorValue;
  normalFill?: ColorValue;
  activeFill?: ColorValue;
  hoverFill?: ColorValue;
  draftFill?: ColorValue;
  lineWidth?: number;
  pointRadius?: number;
  vertexColor?: ColorValue;
  midpointColor?: ColorValue;
  handleStrokeColor?: ColorValue;
  handleRadius?: number;
  midpointRadius?: number;
  measurementColor?: ColorValue;
  measurementHaloColor?: ColorValue;
  measurementFontSize?: number;
  snapColor?: ColorValue;
}

export interface DrawConfig {
  id: string;
  type: 'draw';
  data?: FeatureCollection;
  mode?: DrawMode;
  controls?: readonly DrawControlItem[] | false;
  visible?: boolean;
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  editable?: boolean;
  autoActive?: boolean;
  multiple?: boolean;
  maxCount?: number;
  pointerTolerance?: number;
  /** 是否响应触屏绘制与编辑，默认 true。 */
  touchEnabled?: boolean;
  /** 触屏命中容差，CSS 像素，默认 25。 */
  touchBuffer?: number;
  /** 是否允许 Shift + 空白拖拽框选，默认 true。 */
  boxSelect?: boolean;
  constraints?: DrawConstraintOptions;
  modeOptions?: Partial<Record<DrawGeometryMode, DrawModeOptions>>;
  edit?: DrawEditOptions;
  distance?: DrawDistanceOptions;
  area?: DrawAreaOptions;
  /** 普通状态图标颜色，默认继承控件文字颜色。 */
  iconColor?: string;
  /** 当前绘制模式的图标颜色，默认使用控件激活色。 */
  activeIconColor?: string;
  history?: false | DrawHistoryOptions;
  keyboard?: boolean;
  snapping?: false | DrawSnappingOptions;
  helper?: boolean | DrawHelperOptions;
  styles?: DrawStyleOptions;
  bbox?: boolean;
}

export type DrawUpdate = Partial<Omit<DrawConfig, 'id' | 'type'>>;

export type DrawEventName =
  | 'ready'
  | 'destroy'
  | 'modechange'
  | 'drawstart'
  | 'drawend'
  | 'drawabort'
  | 'create'
  | 'update'
  | 'delete'
  | 'clear'
  | 'change'
  | 'select'
  | 'deselect'
  | 'selectionchange'
  | 'snap'
  | 'unsnap'
  | 'dragstart'
  | 'dragging'
  | 'dragend'
  | 'vertexadd'
  | 'vertexremove'
  | 'error';

export interface DrawEventPayload {
  mode: DrawMode;
  data: FeatureCollection;
  action?: string;
  feature?: Feature;
  features?: Feature[];
  vertex?: Position;
  position?: Position;
  error?: Error;
  phase?: DrawValidationPhase;
}

export type DrawEventHandler = (event: DrawEventPayload) => void;

import type { ColorValue } from '../../layer';
import type { Feature, FeatureCollection, Position } from '../../source';
import type { ControlPosition, CustomControlButton } from '../control';

export type DrawMode =
  | 'select'
  | 'point'
  | 'line'
  | 'polygon'
  | 'rectangle'
  | 'circle'
  | 'static';

export type DrawGeometryMode = Exclude<DrawMode, 'select' | 'static'>;
export interface DrawDraft {
  readonly mode: DrawGeometryMode;
  readonly coordinates: readonly Position[];
  readonly pointer?: Position;
}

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
  /** Circle or regular polygon sides. Default: 64; minimum: 3. */
  steps?: number;
  /** Sampling for drag-drawn lines and polygons. */
  dragSample?: {
    /** Minimum sample spacing in CSS pixels. Default: 12. */
    distance?: number;
    /** Minimum time between samples in milliseconds. Default: 40. */
    interval?: number;
  };
  validate?: (
    feature: Feature,
    context: DrawValidationContext,
  ) => DrawValidationResult;
}

export interface DrawConstraintOptions {
  /** Allow lines and polygons to intersect themselves. Default: true. */
  allowSelfIntersection?: boolean;
  minLength?: number;
  maxLength?: number;
  minArea?: number;
  maxArea?: number;
  minRadius?: number;
  maxRadius?: number;
  /** Features that drawings must not intersect. */
  preventIntersectionWith?: FeatureCollection | Feature[];
  /** Drawing bounds as a Polygon or MultiPolygon, excluding holes. */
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
  /** Maximum history snapshots. Default: 100. */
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
  /** Optional external or dynamic snap targets. Defaults to drawn features. */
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
  /** Enable touch drawing and editing. Default: true. */
  touchEnabled?: boolean;
  /** Touch hit tolerance in CSS pixels. Default: 25. */
  touchBuffer?: number;
  /** Enable box selection by Shift-dragging empty space. Default: true. */
  boxSelect?: boolean;
  constraints?: DrawConstraintOptions;
  modeOptions?: Partial<Record<DrawGeometryMode, DrawModeOptions>>;
  edit?: DrawEditOptions;
  distance?: DrawDistanceOptions;
  area?: DrawAreaOptions;
  /** Icon color. Defaults to the control text color. */
  iconColor?: string;
  /** Active mode icon color. Defaults to the active control color. */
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

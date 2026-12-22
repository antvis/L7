import type { ColorValue } from '../../layer';
import type { Feature, FeatureCollection, Geometry, Position } from '../../source';
import type { ControlPosition, CustomControlButton } from '../control';

export type DrawMode =
  | 'edit'
  | 'select'
  | 'point'
  | 'line'
  | 'polygon'
  | 'rectangle'
  | 'circle'
  | 'static';

export type DrawGeometryMode = Exclude<DrawMode, 'edit' | 'select' | 'static'>;
export interface DrawDraft {
  readonly mode: DrawGeometryMode;
  readonly coordinates: readonly Position[];
  readonly pointer?: Position;
}

export type DrawModeState = 'ready' | 'drawing';
export type DrawGesture = 'click' | 'drag' | 'click-or-drag';
export type DrawValidationPhase = 'provisional' | 'commit' | 'finish';
export type DrawMeasureState = 'unselected' | 'selected' | 'draft';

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
  interaction?: DrawGesture;
  /** Circle sides. Default: 64; minimum: 3. */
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

type DrawPathOptions = Omit<DrawModeOptions, 'steps'>;
type DrawShapeOptions = Pick<DrawModeOptions, 'continueDrawing' | 'interaction' | 'validate'>;

export interface DrawModes {
  point?: Pick<DrawModeOptions, 'continueDrawing' | 'validate'>;
  line?: DrawPathOptions;
  polygon?: DrawPathOptions;
  rectangle?: DrawShapeOptions;
  circle?: DrawShapeOptions & Pick<DrawModeOptions, 'steps'>;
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
  preventIntersectionWith?: FeatureCollection;
  /** Drawing bounds as a Polygon or MultiPolygon, excluding holes. */
  containWithin?: Extract<Geometry, { type: 'Polygon' | 'MultiPolygon' }>;
}

export interface DrawDistanceOptions {
  showSegment?: boolean;
  showTotal?: boolean;
  showWhen?: readonly DrawMeasureState[];
  format?: (meters: number) => string;
}

export interface DrawAreaOptions {
  showWhen?: readonly DrawMeasureState[];
  format?: (squareMeters: number) => string;
}

export interface DrawMeasureOptions {
  distance?: false | DrawDistanceOptions;
  area?: false | DrawAreaOptions;
}

export type DrawControlButton = Exclude<DrawMode, 'static'> | 'undo' | 'redo' | 'delete' | 'clear';

export type DrawControlItem = DrawControlButton | CustomControlButton;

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
  /** Vertex and midpoint snap distance in CSS pixels. Default: 12. */
  coordinateTolerance?: number;
  /** Edge snap distance in CSS pixels. Default: 10. */
  lineTolerance?: number;
  filter?: (feature: Feature) => boolean;
  /** Optional external or dynamic snap targets. Defaults to drawn features. */
  data?: FeatureCollection | ((position: Position) => FeatureCollection);
}

export interface DrawHintOptions {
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
  handleStrokeColor?: ColorValue;
  handleRadius?: number;
  midpointColor?: ColorValue;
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
  visible?: boolean;
  buttons?: readonly DrawControlItem[];
  position?: ControlPosition;
  offsetX?: number;
  offsetY?: number;
  iconColor?: string;
  activeIconColor?: string;
  /** Enable Draw keyboard shortcuts. Default: true. */
  keyboard?: boolean;
  autoSelect?: boolean;
  maxCount?: number;
  constraints?: DrawConstraintOptions;
  modeOptions?: DrawModes;
  measure?: DrawMeasureOptions;
  /** Maximum history snapshots. Default: 100; zero disables history. */
  history?: number;
  snapping?: false | DrawSnappingOptions;
  hints?: false | DrawHintOptions;
  styles?: DrawStyleOptions;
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

export type DrawAction =
  | 'create'
  | 'add'
  | 'set'
  | 'delete'
  | 'clear'
  | 'propertychange'
  | 'undo'
  | 'redo'
  | 'move'
  | 'changeCoordinates'
  | 'addVertex'
  | 'removeVertex';

export interface DrawEventPayload {
  mode: DrawMode;
  data: FeatureCollection;
  action?: DrawAction;
  feature?: Feature;
  features?: Feature[];
  vertex?: Position;
  position?: Position;
  error?: Error;
  phase?: DrawValidationPhase;
}

export type DrawEventHandler = (event: DrawEventPayload) => void;

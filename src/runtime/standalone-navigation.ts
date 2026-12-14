import type { StandaloneCameraProvider, StandaloneInteractionOptions } from '../basemap';
import type { CameraState, RenderViewport } from '../engine';
import { centerForAnchor } from '../utils/camera';
import { eventPixel, isMapControlTarget } from '../utils/dom';
import { FrameScheduler } from './frame-scheduler';

type Pixel = [number, number];
type Gesture = 'pan' | 'move-globe' | 'rotate' | 'touch' | 'idle';
type Movement = { from: Pixel[]; to: Pixel[]; gesture: Gesture };

export class StandaloneNavigation {
  private readonly events = new AbortController();
  private readonly frame = new FrameScheduler(() => this.flush());
  private readonly suspensions = new Set<symbol>();
  private readonly pointers = new Map<number, Pixel>();
  private readonly previousTouchAction: string;
  private readonly touchEnabled: boolean;
  private gesture: Gesture = 'idle';
  private touchStart: Pixel[] = [];
  private touchMode: 'pitch' | 'zoom' | undefined;
  private touching = false;
  private moved = false;
  private pending?: Movement;
  private tap?: { pixel: Pixel; time: number };
  private lastTouchZoom = -Infinity;

  constructor(
    private readonly container: HTMLElement,
    private readonly canvas: HTMLCanvasElement,
    private readonly provider: StandaloneCameraProvider,
    private readonly getViewport: () => RenderViewport | null,
    private readonly options: StandaloneInteractionOptions,
  ) {
    this.previousTouchAction = container.style.touchAction;
    const { signal } = this.events;
    this.touchEnabled = options.dragPan !== false || options.touchZoomRotate !== false || options.touchPitch !== false
      || options.doubleClickZoom !== false;
    if (this.touchEnabled) container.style.touchAction = options.cooperativeGestures ? 'pan-x pan-y' : 'none';
    container.addEventListener('pointerdown', this.onDown, { signal });
    container.addEventListener('pointermove', this.onMove, { signal });
    container.addEventListener('pointerup', this.onUp, { signal });
    container.addEventListener('pointercancel', this.onCancel, { signal });
    container.addEventListener('lostpointercapture', this.onCancel, { signal });
    container.addEventListener('click', this.onClick, { signal, capture: true });
    if (options.dragRotate !== false) container.addEventListener('contextmenu', this.onContextMenu, { signal });
    if (options.scrollZoom !== false) container.addEventListener('wheel', this.onWheel, { signal, passive: false });
    if (options.doubleClickZoom !== false) container.addEventListener('dblclick', this.onDoubleClick, { signal });
    if (options.cooperativeGestures && this.touchEnabled) {
      container.addEventListener('touchmove', this.onTouchMove, { signal, passive: false });
    }
  }

  suspend(): () => void {
    const token = Symbol();
    this.suspensions.add(token);
    this.resetGesture();
    this.frame.renderNow();
    return () => { this.suspensions.delete(token); };
  }

  destroy(): void {
    this.events.abort();
    this.frame.destroy();
    this.resetGesture();
    this.suspensions.clear();
    this.container.style.touchAction = this.previousTouchAction;
  }

  private resetGesture(): void {
    for (const id of this.pointers.keys()) {
      if (this.container.hasPointerCapture(id)) this.container.releasePointerCapture(id);
    }
    this.pointers.clear();
    this.gesture = 'idle';
    this.touchStart = [];
    this.touchMode = undefined;
    this.touching = false;
    this.moved = false;
    this.pending = undefined;
    this.tap = undefined;
    this.lastTouchZoom = -Infinity;
  }

  private get dpr(): number {
    return this.getViewport()?.dpr ?? 1;
  }

  private ignores(event: Event): boolean {
    return this.suspensions.size > 0 || event.defaultPrevented || isMapControlTarget(event.target, this.container);
  }

  private pixel(event: MouseEvent): Pixel {
    return eventPixel(event, this.container, this.canvas);
  }

  private readonly onDown = (event: PointerEvent): void => {
    if (this.ignores(event)) return;
    const touch = event.pointerType === 'touch';
    if (touch && !this.touchEnabled) return;
    if (this.pointers.size && (!touch || !this.touching || this.pointers.size === 2)) return;
    const rotate = event.button === 2 || (event.button === 0 && event.ctrlKey);
    if (!touch && (rotate ? this.options.dragRotate === false : event.button !== 0)) return;
    this.frame.renderNow();
    if (!this.pointers.size) {
      this.moved = false;
      this.touching = touch;
      this.gesture = rotate ? 'rotate' : this.options.dragPan === false || (touch && this.options.cooperativeGestures)
        ? 'idle' : 'pan';
      if (!touch && this.gesture === 'idle') return;
      if (!touch && this.gesture === 'pan' && event.shiftKey && this.getViewport()?.projection === 'globe') {
        this.gesture = 'move-globe';
      }
    } else {
      this.gesture = 'touch';
      this.touchMode = undefined;
      this.moved = true;
      this.tap = undefined;
    }
    this.pointers.set(event.pointerId, this.pixel(event));
    if (this.gesture === 'touch') this.touchStart = [...this.pointers.values()];
    if (!touch || !this.options.cooperativeGestures || this.pointers.size > 1) {
      this.container.setPointerCapture(event.pointerId);
    }
  };

  private readonly onMove = (event: PointerEvent): void => {
    const last = this.pointers.get(event.pointerId);
    if (!last || this.gesture === 'idle') return;
    const pixel = this.pixel(event);
    if (!this.moved && Math.hypot(pixel[0] - last[0], pixel[1] - last[1]) < 3 * this.dpr) return;
    this.moved = true;
    if (this.pending && this.pending.gesture !== this.gesture) this.frame.renderNow();
    const from = this.pending?.from ?? [...this.pointers.values()];
    this.pointers.set(event.pointerId, pixel);
    this.pending = { from, to: [...this.pointers.values()], gesture: this.gesture };
    this.frame.invalidate();
  };

  private finish(event: PointerEvent): boolean {
    if (!this.pointers.delete(event.pointerId)) return false;
    if (this.pointers.size) {
      this.gesture = this.options.dragPan === false || this.options.cooperativeGestures ? 'idle' : 'pan';
    }
    return true;
  }

  private readonly onCancel = (event: PointerEvent): void => {
    if (this.finish(event)) this.tap = undefined;
  };

  private readonly onUp = (event: PointerEvent): void => {
    const start = this.pointers.get(event.pointerId);
    if (!this.finish(event) || !this.touching || this.options.doubleClickZoom === false) return;
    const pixel = this.pixel(event);
    if (this.moved || this.pointers.size || (start && Math.hypot(pixel[0] - start[0], pixel[1] - start[1]) > 10 * this.dpr)) {
      this.tap = undefined;
      return;
    }
    const now = performance.now();
    if (this.tap && now - this.tap.time < 300
        && Math.hypot(pixel[0] - this.tap.pixel[0], pixel[1] - this.tap.pixel[1]) < 24 * this.dpr) {
      this.tap = undefined;
      this.moved = true;
      this.lastTouchZoom = now;
      this.zoomBy(1, pixel);
    } else {
      this.tap = { pixel, time: now };
    }
  };

  private readonly onClick = (event: MouseEvent): void => {
    if (!this.moved || event.detail === 0 || this.ignores(event)) return;
    this.moved = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  private readonly onContextMenu = (event: MouseEvent): void => {
    if (!this.ignores(event)) event.preventDefault();
  };

  private readonly onTouchMove = (event: TouchEvent): void => {
    if (this.pointers.size === 2 && (this.options.touchZoomRotate !== false || this.options.touchPitch !== false)
        && !this.ignores(event)) event.preventDefault();
  };

  private readonly onWheel = (event: WheelEvent): void => {
    if (this.ignores(event) || (this.options.cooperativeGestures && !event.ctrlKey && !event.metaKey)) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? this.container.clientHeight : 1;
    this.zoomBy(-event.deltaY * unit * 0.002, this.pixel(event));
  };

  private readonly onDoubleClick = (event: MouseEvent): void => {
    if (this.ignores(event) || performance.now() - this.lastTouchZoom < 300) return;
    event.preventDefault();
    this.zoomBy(event.shiftKey ? -1 : 1, this.pixel(event));
  };

  private zoomBy(delta: number, pixel: Pixel): void {
    this.frame.renderNow();
    const { zoom } = this.provider.getCameraState();
    const next = Math.max(-10, Math.min(24, zoom + delta));
    if (next !== zoom) this.changeCamera({ zoom: next }, pixel, pixel);
  }

  private flush(): void {
    const movement = this.pending;
    this.pending = undefined;
    if (!movement) return;
    const { from, to, gesture } = movement;
    if (gesture === 'touch') {
      this.moveTouch(from, to);
    } else if (gesture === 'pan') {
      this.changeCamera({}, from[0], to[0]);
    } else if (gesture === 'move-globe') {
      const viewport = this.getViewport();
      if (viewport?.projection !== 'globe') return;
      const { width, height, dpr } = viewport;
      const { globeOffset: [x, y] = [0, 0] } = this.provider.getCameraState();
      const limitX = width / (2 * dpr);
      const limitY = height / (2 * dpr);
      this.provider.setCameraState({
        globeOffset: [
          Math.max(-limitX, Math.min(limitX, x + (to[0][0] - from[0][0]) / dpr)),
          Math.max(-limitY, Math.min(limitY, y + (to[0][1] - from[0][1]) / dpr)),
        ],
      });
    } else if (gesture === 'rotate') {
      const { bearing, pitch } = this.provider.getCameraState();
      this.changeCamera({
        bearing: bearing + (to[0][0] - from[0][0]) * 0.35 / this.dpr,
        pitch: pitch - (to[0][1] - from[0][1]) * 0.35 / this.dpr,
      });
    }
  }

  private moveTouch(from: Pixel[], [c, d]: Pixel[]): void {
    const [a, b] = this.touchMode ? from : this.touchStart;
    if (!this.touchMode) {
      const first = Math.hypot(c[0] - a[0], c[1] - a[1]);
      const second = Math.hypot(d[0] - b[0], d[1] - b[1]);
      if (Math.max(first, second) < 5 * this.dpr || (Math.min(first, second) < 2 * this.dpr
          && Math.max(first, second) < 16 * this.dpr)) return;
    }
    const { zoom, bearing, pitch } = this.provider.getCameraState();
    const fromLength = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const toLength = Math.hypot(d[0] - c[0], d[1] - c[1]);
    const fromAngle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const toAngle = Math.atan2(d[1] - c[1], d[0] - c[0]);
    const rotation = toAngle - fromAngle;
    const angle = Math.atan2(Math.sin(rotation), Math.cos(rotation));
    const dy1 = c[1] - a[1];
    const dy2 = d[1] - b[1];
    const vertical = Math.min(Math.abs(dy1), Math.abs(dy2));
    const parallel = dy1 * dy2 > 0 && vertical > Math.max(
      Math.abs(c[0] - a[0]), Math.abs(d[0] - b[0]), Math.abs(toLength - fromLength), Math.abs(angle) * fromLength,
    );
    if (!this.touchMode) {
      if (parallel && this.options.touchPitch !== false) this.touchMode = 'pitch';
      else if (this.options.touchZoomRotate !== false) this.touchMode = 'zoom';
    }
    if (this.touchMode === 'pitch') {
      this.changeCamera({ pitch: pitch - (dy1 + dy2) * 0.2 / this.dpr });
    } else if (this.touchMode === 'zoom' && fromLength > 0 && toLength > 0) {
      this.changeCamera({
        zoom: Math.max(-10, Math.min(24, zoom + Math.log2(toLength / fromLength))),
        bearing: bearing - angle * 180 / Math.PI,
      }, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2]);
    }
  }

  private changeCamera(patch: Partial<CameraState>, from?: Pixel, to?: Pixel): void {
    const camera = this.provider.getCameraState();
    const next = { ...camera, ...patch };
    next.pitch = Math.max(0, Math.min(85, next.pitch));
    const viewport = this.getViewport();
    if (viewport && from && to) {
      const updated = Object.keys(patch).length
        ? this.provider.createViewport(viewport.width, viewport.height, viewport.dpr, next) : viewport;
      Object.assign(next, centerForAnchor(viewport, updated, from, to, next));
    }
    if (next.longitude !== camera.longitude || next.latitude !== camera.latitude || next.zoom !== camera.zoom
        || next.pitch !== camera.pitch || next.bearing !== camera.bearing) this.provider.setCameraState(next);
  }
}

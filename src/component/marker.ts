import type { Map } from '../map';
import { BaseComponent } from './base';
import { createMarkerPin, type MarkerIcon } from './utils';

export type { MarkerIcon } from './utils';

export type MarkerAnchor = 'center' | 'top' | 'bottom' | 'left' | 'right'
  | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface MarkerClickEvent {
  coordinates: [number, number];
  originalEvent: MouseEvent;
}

export interface MarkerDragEvent {
  coordinates: [number, number];
  originalEvent: PointerEvent;
}

export interface MarkerDragEndEvent extends MarkerDragEvent {
  cancelled: boolean;
}

export interface MarkerConfig {
  id: string;
  type: 'marker';
  coordinates: [number, number];
  element?: HTMLElement;
  icon?: MarkerIcon;
  color?: string;
  /** Built-in pin width in CSS pixels. */
  size?: number;
  anchor?: MarkerAnchor;
  offsetX?: number;
  offsetY?: number;
  visible?: boolean;
  draggable?: boolean;
  onClick?: (event: MarkerClickEvent) => void;
  onDragStart?: (event: MarkerDragEvent) => void;
  onDrag?: (event: MarkerDragEvent) => void;
  onDragEnd?: (event: MarkerDragEndEvent) => void;
}

export type MarkerUpdate = Partial<Omit<MarkerConfig, 'id' | 'type'>>;

interface Drag {
  id: number;
  target: Element;
  start: [number, number];
  coordinates: [number, number];
  grab: [number, number];
  resume?: () => void;
}

const DRAG_THRESHOLD = 3;

export class Marker extends BaseComponent<MarkerConfig> {
  private readonly events = new AbortController();
  private drag?: Drag;
  private suppressClick = false;

  constructor(private readonly map: Map, private readonly overlay: HTMLElement, config: MarkerConfig) {
    super(config);
    this.host.className = 'l7-marker';
    overlay.append(this.host);
    this.setElement();
    this.configure();
    this.refresh();

    const { signal } = this.events;
    this.host.addEventListener('click', this.onClick, { signal, capture: true });
    this.host.addEventListener('keydown', this.onKeyDown, { signal });
    this.host.addEventListener('pointerdown', this.onDown, { signal });
    this.host.addEventListener('pointermove', this.onMove, { signal });
    this.host.addEventListener('pointerup', (event) => this.finish(event, false), { signal });
    for (const type of ['pointercancel', 'lostpointercapture'] as const) {
      this.host.addEventListener(type, (event) => this.finish(event, true), { signal });
    }
    this.host.addEventListener('dragstart', (event) => {
      if (this.drag) event.preventDefault();
    }, { signal });
  }

  protected onUpdate(previous: MarkerConfig): void {
    const { draggable, visible, element, icon, color, size } = this.config;
    if (!draggable || visible === false || previous.element !== element) {
      this.releaseDrag();
    }
    if (element !== previous.element || (!element && (icon !== previous.icon || color !== previous.color || size !== previous.size))) {
      this.setElement();
    }
    this.configure();
    this.refresh();
  }

  refresh(): void {
    const { coordinates, visible = true, offsetX = 0, offsetY = 0 } = this.config;
    const point = this.map.project(coordinates);
    this.host.hidden = !visible || !point;
    if (point) {
      this.host.style.left = `${point[0] + offsetX}px`;
      this.host.style.top = `${point[1] + offsetY}px`;
    }
  }

  destroy(): void {
    this.events.abort();
    this.releaseDrag();
    super.destroy();
  }

  private setElement(): void {
    const { element, icon, color, size } = this.config;
    this.host.replaceChildren(element ?? createMarkerPin(icon, color, size));
  }

  private configure(): void {
    const { anchor = 'bottom', draggable, element, onClick } = this.config;
    this.host.dataset.anchor = anchor;
    this.host.toggleAttribute('data-draggable', !!draggable);
    this.host.toggleAttribute('data-clickable', !!onClick);
    if (!element && onClick) {
      this.host.tabIndex = 0;
      this.host.setAttribute('role', 'button');
      this.host.setAttribute('aria-label', 'Map marker');
    } else {
      this.host.removeAttribute('tabindex');
      this.host.removeAttribute('role');
      this.host.removeAttribute('aria-label');
    }
  }

  private readonly onClick = (event: MouseEvent): void => {
    if (this.suppressClick && event.detail !== 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
    } else {
      this.config.onClick?.({ coordinates: [...this.config.coordinates], originalEvent: event });
    }
  };

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.target !== this.host || this.config.element || !this.config.onClick) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) this.host.click();
  };

  private pointerPixel(event: PointerEvent): [number, number] {
    const rect = this.overlay.getBoundingClientRect();
    return [
      (event.clientX - rect.left) * this.overlay.clientWidth / rect.width,
      (event.clientY - rect.top) * this.overlay.clientHeight / rect.height,
    ];
  }

  private readonly onDown = (event: PointerEvent): void => {
    if (!event.isPrimary || event.button !== 0 || this.drag) return;
    this.suppressClick = false;
    if (!this.config.draggable || this.host.hidden) return;
    const point = this.map.project(this.config.coordinates);
    if (!point) return;
    const start = this.pointerPixel(event);
    // Capture on the pressed element so a click still reaches custom DOM controls.
    const target = event.target instanceof Element ? event.target : this.host;
    target.setPointerCapture(event.pointerId);
    this.drag = {
      id: event.pointerId, target, start, coordinates: [...this.config.coordinates],
      grab: [start[0] - point[0], start[1] - point[1]],
    };
  };

  private readonly onMove = (event: PointerEvent): void => {
    const drag = this.drag;
    if (!drag || drag.id !== event.pointerId) return;
    const [x, y] = this.pointerPixel(event);
    if (!drag.resume) {
      if (Math.hypot(x - drag.start[0], y - drag.start[1]) < DRAG_THRESHOLD) return;
      drag.resume = this.map.suspendGestures();
      this.suppressClick = true;
      this.host.setAttribute('data-dragging', '');
      this.config.onDragStart?.({ coordinates: [...drag.coordinates], originalEvent: event });
      if (this.drag !== drag) return;
    }
    const point = this.map.unproject([x - drag.grab[0], y - drag.grab[1]]);
    const [previousX, previousY] = this.config.coordinates;
    if (!point || (point[0] === previousX && point[1] === previousY)) return;
    this.update({ coordinates: point });
    this.config.onDrag?.({ coordinates: [...point], originalEvent: event });
  };

  private finish(event: PointerEvent, cancelled: boolean): void {
    if (this.drag?.id !== event.pointerId) return;
    const drag = this.releaseDrag();
    if (!drag?.resume) return;
    if (cancelled) this.update({ coordinates: drag.coordinates });
    this.config.onDragEnd?.({ coordinates: [...this.config.coordinates], originalEvent: event, cancelled });
  }

  private releaseDrag(): Drag | undefined {
    const drag = this.drag;
    if (!drag) return;
    this.drag = undefined;
    this.host.removeAttribute('data-dragging');
    if (drag.target.hasPointerCapture(drag.id)) drag.target.releasePointerCapture(drag.id);
    drag.resume?.();
    return drag;
  }
}

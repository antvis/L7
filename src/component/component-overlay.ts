import type { Map } from '../map';
import type { AnchoredOverlay } from './anchored-overlay';
import type { ControlPosition, MapControl } from './control';
import { componentStyles, mountHTML, type UIRendering } from './utils';

type Component = AnchoredOverlay | MapControl;

interface MountedComponent {
  update(): void;
  remove(): void;
}

export class ComponentOverlay {
  private readonly root = document.createElement('div');
  private readonly stacks = new globalThis.Map<ControlPosition, HTMLElement>();
  private readonly mounted = new globalThis.Map<Component, MountedComponent>();

  constructor(private readonly map: Map, private readonly mode: UIRendering) {
    this.root.className = 'l7-ui';
    const style = document.createElement('style');
    style.textContent = componentStyles;
    this.root.append(style);
    this.map.getContainer().append(this.root);
    for (const type of ['pointerdown', 'mousedown', 'click', 'dblclick', 'contextmenu', 'touchstart', 'wheel']) {
      this.root.addEventListener(type, (event) => event.stopPropagation());
    }
  }

  contains(target: EventTarget | null): boolean {
    return target instanceof Node && this.root.contains(target);
  }

  addOverlay(overlay: AnchoredOverlay, type: 'marker' | 'popup'): void {
    if (this.mounted.has(overlay)) return;
    overlay.remove();
    const host = document.createElement('div');
    host.className = `l7-ui-anchor l7-ui-${type}`;
    host.hidden = true;
    this.root.append(host);
    const stop = mountHTML(host, overlay.getElement(), this.mode);
    this.mounted.set(overlay, {
      update: () => overlay.updatePosition(),
      remove: () => {
        stop?.();
        host.remove();
        overlay.detach();
      },
    });
    overlay.attach(this.map, host, () => this.remove(overlay));
  }

  addControl(control: MapControl, position: ControlPosition, ready: boolean): void {
    if (this.mounted.has(control)) return;
    const element = control.onAdd(this.map);
    let stack = this.stacks.get(position);
    if (!stack) {
      stack = document.createElement('div');
      stack.className = `l7-ui-stack l7-ui-${position}`;
      this.stacks.set(position, stack);
      this.root.append(stack);
    }
    const host = document.createElement('div');
    stack.append(host);
    const stop = mountHTML(host, element, this.mode);
    this.mounted.set(control, {
      update: () => control.onUpdate?.(this.map),
      remove: () => {
        stop?.();
        host.remove();
        control.onRemove?.();
      },
    });
    if (ready) control.onUpdate?.(this.map);
  }

  remove(component: Component): void {
    const entry = this.mounted.get(component);
    if (!entry) return;
    this.mounted.delete(component);
    entry.remove();
  }

  update(): void {
    for (const entry of this.mounted.values()) entry.update();
  }

  destroy(): void {
    for (const component of this.mounted.keys()) this.remove(component);
    this.root.remove();
  }
}

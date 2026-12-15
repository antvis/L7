import type { Popup } from '../component/popup';
import type { FeatureHighlight, Layer, PickInfo } from '../layer';
import type { FeatureId } from '../source';

export interface FeatureInteractionOptions {
  /** 显示在悬停提示中的属性字段，或返回提示文本的函数。 */
  tooltip?: string | ((info: PickInfo) => string | null | undefined);
  /** 启用悬停着色，并覆盖指针下要素的填色或描边。 */
  hover?: FeatureHighlight;
  /** 启用单选，并覆盖选中要素的填色或描边。 */
  selection?: FeatureHighlight;
}

export class FeatureInteraction {
  private hovered?: FeatureId;
  private selected?: FeatureId;

  constructor(
    private layer: Layer,
    private readonly options: FeatureInteractionOptions,
    private readonly popup?: Popup,
  ) {}

  move(info: PickInfo): void {
    if (this.options.hover) this.updateHighlights(info.featureId, this.selected);
    const { tooltip } = this.options;
    if (!this.popup || tooltip === undefined) return;
    const value = typeof tooltip === 'function' ? tooltip(info) : info.properties?.[tooltip];
    if (!info.coordinate || value == null || value === '') {
      this.hideTooltip();
      return;
    }
    const content = String(value);
    const { coordinates, content: previousContent, visible } = this.popup.options;
    if (!visible || content !== previousContent || info.coordinate.some((value, index) => value !== coordinates[index])) {
      this.popup.update({ coordinates: info.coordinate, content, visible: true });
    } else {
      this.popup.refresh();
    }
  }

  leave(): void {
    this.updateHighlights(undefined, this.selected);
    this.hideTooltip();
  }

  private hideTooltip(): void {
    if (this.popup?.options.visible) this.popup.update({ visible: false });
  }

  click(info: PickInfo | null): void {
    if (!this.options.selection) return;
    const id = info?.layer === this.layer ? info.featureId : undefined;
    this.updateHighlights(this.hovered, id === this.selected ? undefined : id);
  }

  clear(): void {
    this.updateHighlights(undefined, undefined);
  }

  replaceLayer(layer: Layer): void {
    const { selection } = this.options;
    const id = this.selected;
    if (id !== undefined && selection && this.layer.hasStableFeatureId?.(id) && layer.hasStableFeatureId?.(id)) {
      layer.setFeatureHighlights?.(new Map([[id, selection]]));
    } else {
      this.selected = undefined;
    }
    this.layer = layer;
  }

  private updateHighlights(hovered?: FeatureId, selected?: FeatureId): void {
    const previousHover = this.hovered;
    const previousSelection = this.selected;
    if (hovered === previousHover && selected === previousSelection) return;
    const { hover, selection } = this.options;
    this.hovered = hovered;
    this.selected = selected;
    const updates = new Map<FeatureId, FeatureHighlight | null>();
    for (const id of new Set([previousHover, previousSelection, hovered, selected])) {
      if (id === undefined) continue;
      const before = id === previousSelection ? selection : id === previousHover ? hover : undefined;
      const after = id === selected ? selection : id === hovered ? hover : undefined;
      if (before !== after) updates.set(id, after ?? null);
    }
    if (updates.size) this.layer.setFeatureHighlights?.(updates);
  }

  destroy(): void {
    this.popup?.destroy();
  }
}

import type { FeatureHighlight, Layer, PickInfo } from '../layer';
import type { FeatureId } from '../source';

export class FeatureInteraction {
  private hovered?: FeatureId;
  private selected?: FeatureId;

  constructor(
    private readonly layer: Layer,
    private readonly hoverStyle?: FeatureHighlight,
    private readonly selectionStyle?: FeatureHighlight,
  ) {}

  get hasHoverStyle(): boolean {
    return this.hoverStyle !== undefined;
  }

  move(id: FeatureId | undefined): void {
    if (this.hoverStyle) this.updateHighlights(id, this.selected);
  }

  leave(): void {
    this.updateHighlights(undefined, this.selected);
  }

  click(info: PickInfo | null): void {
    if (!this.selectionStyle) return;
    const id = info?.layer === this.layer ? info.featureId : undefined;
    this.updateHighlights(this.hovered, id === this.selected ? undefined : id);
  }

  restoreSelection(previous?: FeatureInteraction): void {
    const id = previous?.selected;
    if (id !== undefined && this.selectionStyle && previous?.layer.hasStableFeatureId?.(id) && this.layer.hasStableFeatureId?.(id)) {
      this.updateHighlights(undefined, id);
    }
  }

  private updateHighlights(hovered?: FeatureId, selected?: FeatureId): void {
    const previousHover = this.hovered;
    const previousSelection = this.selected;
    if (hovered === previousHover && selected === previousSelection) return;
    const { hoverStyle: hover, selectionStyle: selection } = this;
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
}

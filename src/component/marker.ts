import type { Map } from '../map';
import { AnchoredOverlay, type OverlayOptions, type OverlayCoordinates } from './anchored-overlay';

export interface MarkerOptions extends OverlayOptions {
  coordinates: OverlayCoordinates;
  element?: HTMLElement;
}

export class Marker extends AnchoredOverlay {
  constructor(options: MarkerOptions) {
    const element = options.element ?? document.createElement('span');
    if (!options.element) element.className = 'l7-marker-pin';
    super(element, options);
  }

  addTo(map: Map): this {
    map.addMarker(this);
    return this;
  }
}

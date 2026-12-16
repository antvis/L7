export interface ElevationScaleOptions {
  /** Multiplier for elevations relative to Z=0. Defaults to 1. */
  elevationScale?: number;
  transitions?: {
    /** Duration in milliseconds. Set from to animate the initial appearance. */
    elevationScale?: { duration: number; from?: number };
  };
}

/** Keeps the last drawn multiplier available to CPU picking and layer updates. */
export class ElevationScale {
  value: number;
  private target: number;
  private readonly duration: number;
  private from: number;
  private start?: number;
  private active: boolean;

  constructor({ elevationScale = 1, transitions }: ElevationScaleOptions) {
    const transition = transitions?.elevationScale;
    this.target = elevationScale;
    this.duration = transition?.duration ?? 0;
    this.from = transition?.from ?? elevationScale;
    this.active = this.duration > 0 && this.from !== this.target;
    this.value = this.active ? this.from : this.target;
  }

  inherit(previous: ElevationScale): void {
    if (previous.target === this.target && previous.duration === this.duration) {
      this.from = previous.from;
      this.value = previous.value;
      this.start = previous.start;
      this.active = previous.active;
      return;
    }
    this.restart(previous.value);
  }

  setTarget(target: number): void {
    if (target === this.target) return;
    this.target = target;
    this.restart(this.value);
  }

  private restart(from: number): void {
    this.from = from;
    this.start = undefined;
    this.active = this.duration > 0 && this.from !== this.target;
    this.value = this.active ? this.from : this.target;
  }

  sample(invalidate?: () => void): number {
    if (!this.active) return this.value;
    const now = performance.now();
    this.start ??= now;
    const progress = Math.min(1, (now - this.start) / this.duration);
    const eased = progress * progress * (3 - 2 * progress);
    this.active = progress < 1;
    this.value = this.active ? this.from + (this.target - this.from) * eased : this.target;
    if (this.active) invalidate?.();
    return this.value;
  }
}

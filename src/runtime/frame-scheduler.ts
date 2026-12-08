/** 按需调度渲染；空闲时不保留 requestAnimationFrame 循环。 */
export class FrameScheduler {
  private frameId = 0;
  private destroyed = false;

  constructor(private readonly render: () => void) {}

  readonly invalidate = (): void => {
    if (this.destroyed || this.frameId) return;
    this.frameId = requestAnimationFrame(this.flush);
  };

  renderNow(): void {
    if (this.destroyed) return;
    if (this.frameId) cancelAnimationFrame(this.frameId);
    this.frameId = 0;
    this.render();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.frameId) cancelAnimationFrame(this.frameId);
    this.frameId = 0;
  }

  private readonly flush = (): void => {
    this.frameId = 0;
    if (!this.destroyed) this.render();
  };
}

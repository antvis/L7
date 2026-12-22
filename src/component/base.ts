import type { Viewport } from '../engine';

export abstract class BaseComponent<Config extends { id: string; type: string }> {
  readonly id: string;
  readonly type: Config['type'];
  protected config: Config;
  protected readonly host = document.createElement('div');

  constructor(config: Config) {
    this.id = config.id;
    this.type = config.type;
    this.config = { ...config };
  }

  get options(): Readonly<Config> {
    return this.config;
  }

  /** @internal Called by Map after construction. */
  initialize(): void | Promise<void> {}

  update(patch: Partial<Omit<Config, 'id' | 'type'>>): void {
    const previous = this.config;
    this.config = { ...previous, ...patch, id: this.id, type: this.type };
    this.onUpdate(previous);
  }

  abstract refresh(viewport: Viewport): void;

  destroy(): void {
    this.host.remove();
  }

  protected abstract onUpdate(previous: Config): void;
}

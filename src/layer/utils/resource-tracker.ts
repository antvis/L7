interface Destroyable {
  destroy(): void;
}

/** Tracks GPU resources created by a layer and releases them in reverse creation order. */
export class ResourceTracker {
  private readonly resources: Destroyable[] = [];

  add<T extends Destroyable>(resource: T): T {
    this.resources.push(resource);
    return resource;
  }

  destroy(): void {
    for (let index = this.resources.length - 1; index >= 0; index--) {
      this.resources[index].destroy();
    }
    this.resources.length = 0;
  }
}

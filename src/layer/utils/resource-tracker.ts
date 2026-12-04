interface Destroyable {
  destroy(): void;
}

/** 记录图层创建的 GPU 资源，并按创建顺序的逆序释放。 */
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

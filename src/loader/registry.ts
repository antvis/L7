export interface LoaderRegistry {
  cog?: {
    fromUrl: unknown;
  };
  model?: {
    GLTFLoader: unknown;
    load: unknown;
  };
  pointCloud?: {
    LASLoader: unknown;
    PLYLoader: unknown;
    load: unknown;
  };
}

const KEY = Symbol.for('@antv/l7@3/loaders');

export function getLoaderRegistry(): LoaderRegistry {
  const scope = globalThis as typeof globalThis & {
    [key: symbol]: LoaderRegistry | undefined;
  };
  return scope[KEY] ??= {};
}

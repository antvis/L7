import type { load } from '@loaders.gl/core';
import type { GLTFLoader } from '@loaders.gl/gltf';
import type { ModelNode } from '@luma.gl/engine';
import type { createScenegraphsFromGLTF, postProcessGLTF } from '@luma.gl/engine/gltf';

export interface LoaderRegistry {
  cog?: {
    fromUrl: unknown;
  };
  model?: {
    load: typeof load;
    GLTFLoader: typeof GLTFLoader;
    ModelNode: typeof ModelNode;
    createScenegraphsFromGLTF: typeof createScenegraphsFromGLTF;
    postProcessGLTF: typeof postProcessGLTF;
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

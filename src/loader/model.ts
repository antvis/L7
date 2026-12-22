import { load } from '@loaders.gl/core';
import { GLTFLoader } from '@loaders.gl/gltf';
import { ModelNode } from '@luma.gl/engine';
import { createScenegraphsFromGLTF, postProcessGLTF } from '@luma.gl/engine/gltf';
import { getLoaderRegistry } from './registry';

getLoaderRegistry().model = { load, GLTFLoader, ModelNode, createScenegraphsFromGLTF, postProcessGLTF };

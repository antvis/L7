import { load } from '@loaders.gl/core';
import { GLTFLoader } from '@loaders.gl/gltf';
import { getLoaderRegistry } from './registry';

getLoaderRegistry().model = { load, GLTFLoader };

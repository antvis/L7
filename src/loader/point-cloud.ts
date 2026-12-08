import { load } from '@loaders.gl/core';
import { LASLoader } from '@loaders.gl/las';
import { PLYLoader } from '@loaders.gl/ply';
import { getLoaderRegistry } from './registry';

getLoaderRegistry().pointCloud = { load, LASLoader, PLYLoader };

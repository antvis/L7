import { fromUrl } from 'geotiff';
import { getLoaderRegistry } from './registry';

getLoaderRegistry().cog = { fromUrl };

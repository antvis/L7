import type { GeoTIFFImage } from 'geotiff';
import { getLoaderRegistry } from '../../loader';
import { assert } from '../../utils/assert';

type GeoTIFF = Awaited<ReturnType<(typeof import('geotiff'))['fromUrl']>>;
type FromUrl = (typeof import('geotiff'))['fromUrl'];

export interface CogImageData {
  bounds: [west: number, south: number, east: number, north: number];
  width: number;
  height: number;
  pixels: Uint8Array;
}

export interface CogRasterData extends Omit<CogImageData, 'pixels'> {
  /** Bands are laid out row by row from north to south; each band holds width × height values. */
  bands: readonly ArrayLike<number>[];
  noData?: number | null;
}

export interface TerrainData {
  bounds: [west: number, south: number, east: number, north: number];
  width: number;
  height: number;
  elevations: ArrayLike<number>;
}

function targetSize(width: number, height: number, maxSize: number): [number, number] {
  const scale = Math.min(1, maxSize / Math.max(width, height));
  return [Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale))];
}

async function selectImage(tiff: GeoTIFF, base: GeoTIFFImage, targetWidth: number): Promise<GeoTIFFImage> {
  if (base.getWidth() === targetWidth) return base;
  const count = await tiff.getImageCount();
  let selected = base;
  for (let index = 1; index < count; index++) {
    const candidate = await tiff.getImage(index);
    if (
      Math.abs(candidate.getWidth() - targetWidth) <
      Math.abs(selected.getWidth() - targetWidth)
    ) {
      selected = candidate;
    }
  }
  return selected;
}

async function openCog(url: string, maxSize: number, signal?: AbortSignal, blockSize = 64 * 1024) {
  const dependency = getLoaderRegistry().cog;
  assert(dependency, 'Import "@antv/l7/loaders/cog" before loading a COG URL');
  assert(Number.isSafeInteger(blockSize) && blockSize > 0, 'COG blockSize must be a positive integer');
  const fromUrl = dependency.fromUrl as FromUrl;
  // geotiff.js forwards block options to its source, but fromUrl's type omits them.
  const options: Parameters<FromUrl>[1] & { blockSize: number } = { blockSize };
  const tiff = await fromUrl(url, options, signal);
  const base = await tiff.getImage();
  const [width, height] = targetSize(base.getWidth(), base.getHeight(), maxSize);
  const image = await selectImage(tiff, base, width);
  return { base, image, width, height, bounds: base.getBoundingBox() as CogImageData['bounds'] };
}

/** COG → RGBA imagery ready for GPU upload. */
export async function loadCogImage(
  url: string,
  maxSize: number,
  signal?: AbortSignal,
  blockSize?: number,
): Promise<CogImageData> {
  const { image, width, height, bounds } = await openCog(url, maxSize, signal, blockSize);
  const rgb = await image.readRGB({
    width,
    height,
    interleave: true,
    resampleMethod: 'bilinear',
    signal,
  });
  const channels = Math.max(3, Math.floor(rgb.length / (width * height)));
  const pixels = new Uint8Array(width * height * 4);
  for (let index = 0; index < width * height; index++) {
    pixels[index * 4] = rgb[index * channels];
    pixels[index * 4 + 1] = rgb[index * channels + 1];
    pixels[index * 4 + 2] = rgb[index * channels + 2];
    pixels[index * 4 + 3] = channels > 3 ? rgb[index * channels + 3] : 255;
  }
  return {
    bounds,
    width,
    height,
    pixels,
  };
}

export async function loadCogRaster(
  url: string,
  maxSize: number,
  samples: number[],
  signal?: AbortSignal,
  blockSize?: number,
): Promise<CogRasterData> {
  const { base, image, width, height, bounds } = await openCog(url, maxSize, signal, blockSize);
  const bands = await image.readRasters({ samples, width, height, resampleMethod: 'nearest', signal });
  return { bounds, width, height, bands, noData: image.getGDALNoData() ?? base.getGDALNoData() };
}

/** First band of a WGS84 COG → regular DEM grid. */
export async function loadCogTerrain(
  url: string,
  maxSize: number,
  signal?: AbortSignal,
): Promise<TerrainData> {
  const { image, width, height, bounds } = await openCog(url, maxSize, signal);
  const raster = await image.readRasters({
    samples: [0],
    width,
    height,
    interleave: true,
    resampleMethod: 'bilinear',
    signal,
  });
  const noData = image.getGDALNoData();
  const elevations = Float32Array.from(raster, (value) =>
    Number.isFinite(value) && value !== noData ? value : 0,
  );
  return {
    bounds,
    width,
    height,
    elevations,
  };
}

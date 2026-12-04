import type { GeoTIFFImage } from 'geotiff';

type GeoTIFF = Awaited<ReturnType<(typeof import('geotiff'))['fromUrl']>>;

export interface CogImageData {
  bounds: [west: number, south: number, east: number, north: number];
  width: number;
  height: number;
  pixels: Uint8Array;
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

async function selectImage(tiff: GeoTIFF, targetWidth: number): Promise<GeoTIFFImage> {
  const count = await tiff.getImageCount();
  let selected = await tiff.getImage();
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

function toBounds(values: number[]): CogImageData['bounds'] {
  return [values[0], values[1], values[2], values[3]];
}

/** WGS84 COG → 可直接上传 GPU 的 RGBA 影像。 */
export async function loadCogImage(
  url: string,
  maxSize: number,
  signal?: AbortSignal,
): Promise<CogImageData> {
  const { fromUrl } = await import('geotiff');
  const tiff = await fromUrl(url, {}, signal);
  const base = await tiff.getImage();
  const [width, height] = targetSize(base.getWidth(), base.getHeight(), maxSize);
  const image = await selectImage(tiff, width);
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
    bounds: toBounds(base.getBoundingBox()),
    width,
    height,
    pixels,
  };
}

/** WGS84 COG 第一波段 → 规则 DEM 网格。 */
export async function loadCogTerrain(
  url: string,
  maxSize: number,
  signal?: AbortSignal,
): Promise<TerrainData> {
  const { fromUrl } = await import('geotiff');
  const tiff = await fromUrl(url, {}, signal);
  const base = await tiff.getImage();
  const [width, height] = targetSize(base.getWidth(), base.getHeight(), maxSize);
  const image = await selectImage(tiff, width);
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
    bounds: toBounds(base.getBoundingBox()),
    width,
    height,
    elevations,
  };
}

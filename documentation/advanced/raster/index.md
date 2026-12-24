# Raster and imagery

L7 loads satellite imagery, DEM elevation and raster tiles directly on the map, with band math and pixel queries. This page helps you pick the right layer for your data; full options live in [Layer configuration](https://l7.antv.vision/documentation/layers/configuration/index.md).

## Pick a layer by data

| Data | Layer | Typical use |
| --- | --- | --- |
| COG / GeoTIFF file | `cog` | Static imagery for small to mid areas, band math |
| XYZ / WMTS raster tiles | `raster-tile` | Large-area imagery basemaps, streaming |
| DEM elevation file | `terrain` | 3D terrain from a single elevation grid |
| Terrain tile service | `terrain-tile` | Large-area 3D terrain |

## Single-file imagery: COG

Register the optional COG loader, then pass a URL:

```typescript
import '@antv/l7/loaders/cog';

await map.addLayer({
  id: 'imagery',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/6mT-SaNkjVcAAAAAT3AAAAgAetugAQFr',
});
map.fitBounds([[6.68, 45.58], [7.04, 46.08]], { padding: 20 });
```

## Band math and pixel queries

`analysis` supports single-band selection plus two-band `add`, `subtract`, `multiply`, `divide` and `normalizedDifference`; `domain` controls the color mapping. `queryPixel` reads a pixel by map coordinates:

```typescript
const raster = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: 'https://mdn.alipayobjects.com/afts/file/nxYfSZmAcsEAAAAAVIAAAAgAetugAQFr',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});
console.log(raster.queryPixel([130.565, 47.004])?.value);
```

## Raster tiles: streaming large areas

Point image services or your own tiles at an XYZ template. When a WMTS tile matrix matches the XYZ grid, map `TILEMATRIX={z}`, `TILECOL={x}` and `TILEROW={y}` in the template:

```typescript
await map.addLayer({
  id: 'tiles',
  type: 'raster-tile',
  data: 'https://example.com/tiles/{z}/{x}/{y}.png',
});
```

## Limits

- **Coordinates**: data extent must match the basemap (Web Mercator or WGS84); L7 does not reproject.
- **Decode limit**: COG decoding caps the long edge at 2048 pixels by default (`maxSize`); preprocess very large imagery into COG or tiles on the server.
- **Band math**: non-RGBA data only; RGBA imagery renders directly.

See also [Read a WGS84 COG](https://l7.antv.vision/examples/cog-file/index.md), [Landsat vegetation index](https://l7.antv.vision/examples/raster-ndvi/index.md) and [WMTS raster tiles](https://l7.antv.vision/examples/raster-tile-wmts/index.md).

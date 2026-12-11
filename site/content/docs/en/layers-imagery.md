# Imagery and tiles

Use `bitmap` for one georeferenced image, `raster-tile` or `mvt` for a tile service, and `cog` for Cloud Optimized GeoTIFF imagery.

## Overlay one image

Replace `/lake.png` with your image URL and enter its actual bounds in `[west, south, east, north]` order. For an image that needs to fit four independent corners, pass an object with `topLeft`, `topRight`, `bottomRight`, and `bottomLeft` coordinates.

```javascript
await map.addLayer({
  id: 'lake-image',
  type: 'bitmap',
  image: '/lake.png',
  bounds: [120.11, 30.22, 120.17, 30.27],
  opacity: 0.65,
});
```

## Use XYZ tiles

- For raster tiles, `raster-tile` accepts one URL template or an array of templates as `data`. Include `{z}`, `{x}`, and `{y}`. With multiple templates, L7 rotates through them. `minTileZoom` and `maxTileZoom` describe the source’s zoom levels, defaulting to 0 through 20. `maxCacheSize` defaults to 128 tiles.
- For vector tiles, `mvt` takes an MVT PBF URL template as `data`. Optional `sourceLayer` selects one or more layer names within the tile. Style points with `pointRadius` and `pointFill`, lines with `lineStrokeWidth` and `lineStroke`, and polygons with `polygonFill`.

```javascript
await map.addLayer({
  id: 'road-tiles',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf',
  sourceLayer: 'roads',
  lineStroke: '#45748b',
  lineStrokeWidth: 2,
  onClick: ({ properties }) => console.log(properties),
});
```

Use the template and `sourceLayer` names provided by your service. If your tiles just provide a street or imagery background, you can put them in the [basemap SDK](/documentation/basemaps/providers/) style.

For a raster overlay, provide an XYZ template.

```javascript
await map.addLayer({ id: 'imagery-tiles', type: 'raster-tile', data: '/tiles/{z}/{x}/{y}.png' });
```

## Read a COG

`cog` accepts a WGS84 COG URL as `data`, for example `'/lake.tif'`. `maxSize` caps the long side of the decoded image at 2,048 pixels by default. If you have already decoded the image, pass `{ bounds, width, height, pixels }` with RGBA pixels in a `Uint8Array`. To build a mesh with elevations and apply an image as a texture, use a [terrain layer](/documentation/layers/3d/).

Before using a COG URL, install `geotiff` and add `import '@antv/l7/loaders/cog';` once in the application entry. Decoded inputs do not need it. See [data formats](/documentation/data/formats/) for the complete dependency mapping.

See [data formats](/documentation/data/formats/) for CORS and Range requirements when loading imagery or tiles.

```javascript
await map.addLayer({ id: 'relief', type: 'cog', data: '/example-data/alps-relief.tif' });
```

## Analyze bands and query pixels

Set `analysis` to select a `band`, use `add`, `subtract`, `multiply`, or `divide`, or compute a `normalizedDifference`. Band indices are zero-based. The grayscale `domain` defaults to `[-1, 1]` for normalized differences and `[0, 255]` otherwise. NoData and division by zero appear transparent.

Put the [Landsat sample](/example-data/landsat-8-vegetation.tif) in `public/example-data/`, or open the [vegetation index and pixel query example](/examples/raster-ndvi/).

```typescript
const layer = await map.addLayer({
  id: 'ndvi',
  type: 'cog',
  data: '/example-data/landsat-8-vegetation.tif',
  analysis: { operation: 'normalizedDifference', bands: [2, 1] },
});

map.setCamera({ longitude: 130.565, latitude: 47.004, zoom: 10 });
console.log(layer.queryPixel([130.565, 47.004])?.value);
```

The sample uses band index 2 for near-infrared and 1 for red. Check the band order when using another file. You can also pass decoded raster data as `bounds`, `width`, `height`, `bands`, and an optional `noData` value. Each band lists its cells row by row from north to south.

`queryPixel` uses longitude and latitude to look up a cell in the current decoded grid and return its column, row, and RGBA. On analysis layers it also returns the selected bands and computed value. A query outside the image returns `null`, and an invalid cell has a `null` value. Set `bounds` to the image extent in the map's coordinate system to use that extent for rendering and queries.

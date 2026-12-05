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

- For raster tiles, `raster-tile` accepts one URL template or an array of templates as `data`. Include `{z}`, `{x}`, and `{y}`. With multiple templates, L7 rotates through them. `minZoom` and `maxZoom` describe the source’s zoom levels, defaulting to 0 through 20. `maxCacheSize` defaults to 128 tiles.
- For vector tiles, `mvt` takes an MVT PBF URL template as `data`. Optional `sourceLayer` selects one or more layer names within the tile. Style points with `getPointRadius` and `getPointColor`, lines with `getLineWidth` and `getLineColor`, and polygons with `getFillColor`.

```javascript
await map.addLayer({
  id: 'road-tiles',
  type: 'mvt',
  data: '/tiles/{z}/{x}/{y}.pbf',
  sourceLayer: 'roads',
  getLineColor: '#45748b',
  getLineWidth: 2,
  onClick: ({ properties }) => console.log(properties),
});
```

Use the template and `sourceLayer` names provided by your service. If your tiles just provide a street or imagery background, you can put them in the [basemap SDK](/documentation/basemaps/providers/) style.

## Read a COG

`cog` accepts a WGS84 COG URL as `data`, for example `'/lake.tif'`. `maxSize` caps the long side of the decoded image at 2,048 pixels by default. If you have already decoded the image, pass `{ bounds, width, height, pixels }` with RGBA pixels in a `Uint8Array`. To build a mesh with elevations and apply an image as a texture, use a [terrain layer](/documentation/layers/3d/).

See [data formats](/documentation/data/formats/) for CORS and Range requirements when loading imagery or tiles.

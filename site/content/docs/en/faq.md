# Troubleshooting

If the map is blank, data appears in the wrong place, or a request fails, check the container, the dataset, and the current view.

## Why is the map blank?

1. Make sure `container` points to a mounted element with nonzero width and height.
2. Check the browser console. Await `map.ready` for initialization errors and `map.addLayer(...)` for data or layer build errors.
3. Verify WebGL 2 support. If you use an external basemap, try the `none` view and local coordinates from the [quick start](/documentation/quickstart/) to check the overlay on its own.

```javascript
console.log(map.getContainer().getBoundingClientRect());
await map.ready.catch(console.error);
```

## Why is my layer invisible after adding it?

Check that `center` is near your data. Geographic coordinates are ordered `[longitude, latitude]`. Use [`fitBounds`](/documentation/basemaps/camera/) to frame your data if needed. Then check visibility, opacity, overlapping layers, and masks. For GeoJSON, check whether any features remain after filtering and whether their geometry matches the layer. See [the data guide](/documentation/data/).

```javascript
console.log(map.getLayer('places')?.visible, map.getCenter(), map.getZoom());
```

## Why is a remote file or tile failing to load?

Inspect the failing request in the browser’s Network panel. Check its URL, status, cross-origin headers, and response. A GeoJSON URL should return JSON, and tile templates should resolve to actual XYZ addresses. Also check the basemap SDK’s credentials and style. See [data formats](/documentation/data/formats/) and [basemap providers](/documentation/basemaps/providers/).

```javascript
const response = await fetch('/places.geojson');
console.log(response.status, response.headers.get('content-type'));
```

## Why are features offset from the basemap?

Check that your source data and basemap use the same coordinate system. With AMap, verify whether your data is WGS84 or GCJ-02. If the offset only appears when interacting with the map, check whether you passed CSS pixels to `map.pick`, which expects physical pixels. See [picking](/documentation/advanced/picking/).

## Where can I report an issue?

Prepare a small reproducible example with the `@antv/l7` version, browser, layer type, and any console errors. If the data can be shared, reduce it to a handful of features and submit it to [GitHub Issues](https://github.com/antvis/L7/issues).

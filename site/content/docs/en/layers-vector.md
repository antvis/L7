# Vector layers and labels

Point layers show positions, line layers connect paths, and polygon layers fill regions. Icons and text also use point coordinates as anchors.

## Points, lines, arcs, and polygons

| `type` | GeoJSON geometry | Common options |
| --- | --- | --- |
| `point` | `Point` | `getRadius` is the radius, defaulting to 5 CSS pixels. `getFillColor` sets the fill. |
| `line` | `LineString`, `MultiLineString` | `getWidth` defaults to 1 pixel. `getColor` sets the line color. |
| `arc` | `LineString`, `MultiLineString` | Joins consecutive coordinates using great-circle segments. `getWidth` and `getColor` work as for lines. |
| `polygon` | `Polygon`, `MultiPolygon` | `getFillColor` sets the fill. `getElevation` is the extrusion height in meters. Extrusion is enabled when height is supplied. Use `extruded: false` for a flat fill. |

For a route between cities, make a `LineString` with two endpoints and use `arc`. For a road traced with its actual shape, use `line`. To color districts by a value, configure a [field and scale](/documentation/layers/style/) for `getFillColor`.

`routes` is a nonempty `LineString` collection. See [layer configurations](/api/layer-types/) for each type’s full options.

```javascript
await map.addLayer({ id: 'routes', type: 'arc', data: routes, getWidth: 2 });
```

## Icons and text

- `icon` accepts a single image via `iconUrl`. For a sprite atlas, use `iconAtlas`, `iconMapping`, and `getIcon`. The mapping supplies `x`, `y`, `width`, and `height` in atlas pixels for each icon name, with optional `anchorX` and `anchorY`. `getSize` specifies the on-screen icon height, defaulting to 16 pixels.
- `text` requires `getText`. `getSize` defaults to 14 pixels. Use `fontFamily` and `fontWeight` for typography, and `getColor` and `outlineColor` for the text and outline.

The example below reuses `points` from [converting rows to GeoJSON](/documentation/data/). Add labels after the point layer so they appear on top. For dense data, use [clustering](/documentation/layers/aggregation/) to display fewer points, or filter labels in your app.

```javascript
await map.addLayer({
  id: 'place-labels',
  type: 'text',
  data: points,
  getText: { field: 'name' },
  getSize: 16,
  getColor: '#163047',
  outlineColor: '#ffffff',
});
```

## Clip layers to an area

`mask` takes polygons and uses `targetIds` to identify the layers to clip. The default `clipMode: 'inside'` keeps content within the polygons. Use `'outside'` to keep the exterior. Omit `targetIds` to dim the exterior instead, and use `color` to set the dimming color. For a target with multiple masks, L7 uses the first visible mask it finds.

An empty mask keeps none of the target in `inside` mode and all of it in `outside` mode. Without targets, an empty mask does not dim the map.

```javascript
await map.addLayer({
  id: 'west-lake-mask',
  type: 'mask',
  data: boundary,
  targetIds: ['places'],
  clipMode: 'inside',
});
```

Here `boundary` is a [polygon collection](/documentation/data/) and `places` is an existing layer ID. Clipping also affects [picking](/documentation/advanced/picking/) on the target layer.

Change the endpoints or colors in the [great-circle routes example](/examples/arcs/) to see how the paths change.

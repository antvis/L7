# Built-in views and basemaps

The `map` option of `Map` controls how coordinates are projected, how the view moves, and whether there is a basemap behind your layers.

## Choose a view

| `map` input | Use it for | Coordinates |
| --- | --- | --- |
| `{ type: 'none' }`, or omit `map` | Plot geographic data or display only your own layers | `[longitude, latitude]` in a Web Mercator view |
| `{ type: 'cartesian' }` | Draw floor plans, exhibits, and other local data | `[x, y]`, with X pointing right and Y up |
| `{ type: 'globe' }` | Show intercontinental routes or worldwide distributions | `[longitude, latitude]` projected onto a sphere |
| Basemap factory or existing instance | Overlay data on a street, imagery, or terrain basemap | Follows the SDK’s coordinate conventions |
| Custom `CameraProvider` | Synchronize L7 with an existing camera | Set by the provider, with Web Mercator as the default |

The three built-in views accept `center`, `zoom`, `bearing`, and `pitch` and support panning and wheel zoom. The default center is `[0, 0]`. The default zoom is `3` for `none` and `0` for `cartesian` and `globe`.

## Set a background without a basemap

The `none` canvas is transparent by default. Set `backgroundColor` to a hex color or a 0–1 RGBA tuple to fill the canvas and include the color in exported PNGs. Use container CSS for a page-only background; CSS backgrounds are not exported.

```javascript
const map = new Map({ container: 'map', map: { type: 'none', backgroundColor: '#20242b' } });
```

## Draw a floor plan with planar coordinates

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'cartesian', maxBounds: [[0, 0], [600, 400]], metersPerUnit: 0.02 },
});

await map.ready;
map.fitBounds([[0, 0], [600, 400]], { padding: 24 });
```

Use `[x, y]` for [GeoJSON overlays](/documentation/data/). At `zoom: 0` one world unit is one CSS pixel, and each zoom step doubles the scale. Negative zoom levels let you fit larger plans.

Use a `bitmap` layer with `bounds: [minX, minY, maxX, maxY]` to place a floor plan image. Its dimensions in pixels and its world bounds are independent. To align top-left-origin image annotations `[u, v]` with the image, map them to `[minX + u / width * (maxX - minX), maxY - v / height * (maxY - minY)]`. Pass the plan extent to `fitBounds` to frame it. Use `maxBounds` to limit where the camera center can move.

Omit `metersPerUnit` for arbitrary local units. Set it to a positive number to enable the physical scale bar and convert metre-based layer heights and offsets to world units. To migrate V2 SIMPLE data, pass the original XY coordinates directly and use `fitBounds` to restore the framing. Geographic XYZ, MVT and DEM tile grids require a geographic view.

## Keep a fixed longitude range

By default, `none` projects longitude to the nearest world copy. For a fixed world map, set `wrapLongitude: false` and split geometries that cross the antimeridian at ±180°. This option applies to `none`.

```javascript
const map = new Map({ container: 'map', map: { type: 'none', wrapLongitude: false } });
```

In standalone views, drag with the primary mouse button or one finger to pan. Right-drag or Ctrl-drag to rotate and tilt. Use the wheel or double-click to zoom. On touchscreens, pinch to zoom, twist to rotate, slide two fingers vertically together to tilt, or double-tap to zoom.

In the built-in `globe` view, hold Shift and drag with the primary mouse button to move the globe across the canvas. Set an initial offset with `map: { type: 'globe', globeOffset: [120, 0] }`, or call `map.setCamera({ globeOffset: [0, 0] })` to recenter the globe. The offset uses CSS pixels, positive to the right and down. Setting `dragPan: false` disables the gesture.

Set `interactive: false` in the `map` configuration to disable all gestures. To disable individual gestures, set `dragPan`, `dragRotate`, `scrollZoom`, `doubleClickZoom`, `touchZoomRotate`, or `touchPitch` to `false`. `doubleClickZoom` covers mouse double-clicks and touch double-taps.

Set `cooperativeGestures: true` on scrollable pages to keep unmodified wheel scrolling and one-finger swipes available to the page. Hold Ctrl or ⌘ to zoom with the wheel, or use two fingers to drag the map on touchscreens. Add `data-l7-no-gesture` to a custom overlay, such as a playback panel, to keep its input separate from map gestures.

To add streets and labels, see [basemap providers](/documentation/basemaps/providers/). To set the view or convert a point to pixels, see [camera and coordinate conversion](/documentation/basemaps/camera/).

Try the [floor plan](/examples/floor-plan/) and [globe-to-Chamonix flight](/examples/globe-to-city/) examples.

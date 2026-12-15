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

## Globe atmosphere

Set `atmosphere: true` on the built-in `globe` view for a halo that blends smoothly across the edge of the Earth and fades outward. Pass a style object to customize it. Omit it or set it to `false` to turn it off.

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'globe', atmosphere: { color: '#76b8ff', thickness: 0.04, opacity: 0.65 } },
});
```

`thickness` is the halo width as a fraction of the on-screen globe radius and defaults to 0.04. Edge `opacity` defaults to 0.65 and `color` defaults to `#76b8ff`. The halo fades out as Globe transitions to Mercator.

For layout adjustments in the built-in `globe` view, set an initial screen offset with `map: { type: 'globe', globeOffset: [120, 0] }`. Call `map.setCamera({ globeOffset: [0, 0] })` to recenter the globe. The offset uses CSS pixels, positive to the right and down.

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

## Desktop and mobile gestures

`none` (Mercator without a basemap), `cartesian` (planar coordinates), and `globe` (standalone globe) share the same gestures. All interactions below are enabled by default. Set individual options to `false` in the `map` configuration, or set `interactive: false` to disable them all.

| Option | Desktop | Mobile touchscreen |
| --- | --- | --- |
| `dragPan` | Primary-button drag to pan | One- or two-finger drag to pan |
| `dragRotate` | Right-drag or Ctrl+primary drag to rotate and tilt | — |
| `scrollZoom` | Scroll with the mouse wheel or trackpad to zoom | — |
| `doubleClickZoom` | Double-click to zoom in, Shift+double-click to zoom out | Double-tap to zoom in |
| `boxZoom` | Shift+primary drag to zoom to a box, Escape to cancel | — |
| `keyboard` | Focus the map, then use arrows to pan, Shift+arrows to rotate or tilt, and `+`, `=`, or `-` to zoom. Hold Shift to zoom by two levels. | — |
| `touchZoomRotate` | — | Pinch to zoom and twist to rotate |
| `touchPitch` | — | Slide two fingers up or down together to tilt |

Set `cooperativeGestures: true` on scrollable pages. Unmodified scrolling and one-finger swipes stay with the page. Hold Ctrl or ⌘ while scrolling to zoom the map, drag with two fingers to pan, or slide three fingers vertically to tilt. Two-finger pinch and twist remain available.

Add `data-l7-no-gesture` to custom overlays such as playback controls so their input does not trigger map gestures. Configure gestures on external basemap instances through their respective SDKs.

To add streets and labels, see [basemap providers](/documentation/basemaps/providers/). To set the view or convert a point to pixels, see [camera and coordinate conversion](/documentation/basemaps/camera/).

Try the [floor plan](/examples/floor-plan/) and [globe-to-Chamonix flight](/examples/globe-to-city/) examples.

# Built-in views and basemaps

The `map` option of `Map` controls how coordinates are projected, how the view moves, and whether there is a basemap behind your layers.

## Choose a view

| `map` input | Use it for | Coordinates |
| --- | --- | --- |
| `{ type: 'none' }`, or omit `map` | Plot geographic data or display only your own layers | `[longitude, latitude]` in a Web Mercator view |
| `{ type: 'simple' }` | Draw floor plans, exhibits, and other local data | `[x, y]`, with X pointing right and Y up |
| `{ type: 'globe' }` | Show intercontinental routes or worldwide distributions | `[longitude, latitude]` projected onto a sphere |
| Basemap factory or existing instance | Overlay data on a street, imagery, or terrain basemap | Follows the SDK’s coordinate conventions |
| Custom `CameraProvider` | Synchronize L7 with an existing camera | Set by the provider, with Web Mercator as the default |

The three built-in views accept `center`, `zoom`, `bearing`, and `pitch` and support panning and wheel zoom. The default center is `[0, 0]`. The default zoom is `3` for `none` and `0` for `simple` and `globe`.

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
  map: { type: 'simple' },
});

await map.ready;
map.fitBounds([[0, 0], [600, 400]], { padding: 24 });
```

Put your room outlines in [GeoJSON polygons](/documentation/data/) using the same planar coordinates. With `simple` at `zoom: 0`, one coordinate unit corresponds to one CSS pixel. If your image coordinates increase downwards, flip Y first, for example with `y = imageHeight - y`.

## Keep a fixed longitude range

By default, `none` projects longitude to the nearest world copy. For a fixed world map, set `wrapLongitude: false` and split geometries that cross the antimeridian at ±180°. This option applies to `none`.

```javascript
const map = new Map({ container: 'map', map: { type: 'none', wrapLongitude: false } });
```

In standalone views, drag with the primary mouse button or one finger to pan. Right-drag or Ctrl-drag to rotate and tilt. Use the wheel or double-click to zoom. On touchscreens, pinch to zoom, twist to rotate, slide two fingers vertically together to tilt, or double-tap to zoom.

Set `interactive: false` in the `map` configuration to disable all gestures. To disable individual gestures, set `dragPan`, `dragRotate`, `scrollZoom`, `doubleClickZoom`, `touchZoomRotate`, or `touchPitch` to `false`. `doubleClickZoom` covers mouse double-clicks and touch double-taps.

Set `cooperativeGestures: true` on scrollable pages to keep unmodified wheel scrolling and one-finger swipes available to the page. Hold Ctrl or ⌘ to zoom with the wheel, or use two fingers to drag the map on touchscreens. Add `data-l7-no-gesture` to a custom overlay, such as a playback panel, to keep its input separate from map gestures.

To add streets and labels, see [basemap providers](/documentation/basemaps/providers/). To set the view or convert a point to pixels, see [camera and coordinate conversion](/documentation/basemaps/camera/).

Try the [floor plan](/examples/floor-plan/) and [interactive globe](/examples/globe/) examples.

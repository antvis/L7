# Basemap configuration

Configure L7's Mercator, Cartesian, and globe views, or connect MapLibre, Mapbox, Tianditu, AMap, Baidu Maps, Tencent Maps, or Google Maps as a basemap.

Give the `#map` container a height before running the examples. SDK tables cover only options relevant to L7 integration. See [Basemaps](https://l7.antv.vision/documentation/basemaps/index.md) for instance reuse and teardown.

## No basemap (Mercator)

Use Web Mercator without a background map. Choose it for thematic maps, data-only views, or prototypes that do not need a basemap SDK. Omitting `map` selects this view.

**Minimal example**

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'none', backgroundColor: '#20242b' } });
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `type` | `'none'` | - | Required in the `map` options object. Also the default when `map` is omitted. |
| `center` | `[number, number]` | `[0, 0]` | Initial `[longitude, latitude]` in degrees. |
| `zoom` | `number` | `3` | Initial zoom on the Mercator scale. |
| `bearing`, `pitch` | `number` | `0` | Initial bearing and pitch in degrees. |
| `backgroundColor` | `ColorValue` | Transparent | Canvas fill. Use a hex color or RGBA channels in the range 0–1; the fill appears in PNG exports. |
| `wrapLongitude` | `boolean` | `true` | Project to the nearest world copy. For a fixed world, use `false` and split geometries that cross ±180°. |
| `interactive` | `boolean` | `true` | Disable all built-in gestures when `false`; camera methods still work. |
| `dragPan` | `boolean` | `true` | Drag with the primary mouse button or one finger to pan. |
| `dragRotate` | `boolean` | `true` | Right-drag or Ctrl-drag to rotate and tilt. |
| `scrollZoom` | `boolean` | `true` | Scroll the wheel to zoom. |
| `doubleClickZoom` | `boolean` | `true` | Double-click or double-tap to zoom. |
| `touchZoomRotate` | `boolean` | `true` | Pinch or twist with two fingers to zoom or rotate. |
| `touchPitch` | `boolean` | `true` | Drag both fingers vertically together to tilt. |
| `cooperativeGestures` | `boolean` | `false` | Set `true` to let ordinary wheel and one-finger gestures scroll the page. Use Ctrl/Cmd with the wheel to zoom or drag with two fingers to pan. |

[No-basemap example](https://l7.antv.vision/examples/basemap-none/index.md).

## Cartesian view

Draw floor plans or other local data on an orthographic XY plane. Choose it when the source data is measured in local units rather than longitude and latitude, such as indoor layouts or venue diagrams.

**Minimal example**

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'cartesian', metersPerUnit: 0.02 },
});

await map.ready;
map.fitBounds([[0, 0], [600, 400]], { padding: 24 });
```

**Configuration**

Pass these options in the `map` field of `new Map({ container, map: { ... } })`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `type` | `'cartesian'` | - | Required. Selects the local plane. |
| `center` | `[number, number]` | `[0, 0]` | Initial local `[x, y]` center. X points right and Y up. |
| `zoom` | `number` | `0` | At zero, one local unit is one CSS pixel. Each additional step doubles the scale. Use negative zooms to frame larger plans. |
| `bearing`, `pitch` | `number` | `0` | Camera bearing and pitch in degrees. |
| `metersPerUnit` | `number` | - | Meters per local unit; must be finite and positive. For example, `0.02` means 2 cm per unit. Enables the physical [scale bar](https://l7.antv.vision/documentation/components/configuration/index.md#scale) and converts meter-based layer heights to local units. |
| `maxBounds` | `[[number, number], [number, number]]` | Unrestricted | Limits the camera center to `[[minX, minY], [maxX, maxY]]`. Does not clip layers or frame the view. |
| `interactive` | `boolean` | `true` | Disable all built-in gestures when `false`; camera methods still work. |
| `dragPan` | `boolean` | `true` | Drag with the primary mouse button or one finger to pan. |
| `dragRotate` | `boolean` | `true` | Right-drag or Ctrl-drag to rotate and tilt. |
| `scrollZoom` | `boolean` | `true` | Scroll the wheel to zoom. |
| `doubleClickZoom` | `boolean` | `true` | Double-click or double-tap to zoom. |
| `touchZoomRotate` | `boolean` | `true` | Pinch or twist with two fingers to zoom or rotate. |
| `touchPitch` | `boolean` | `true` | Drag both fingers vertically together to tilt. |
| `cooperativeGestures` | `boolean` | `false` | Set `true` to let ordinary wheel and one-finger gestures scroll the page. Use Ctrl/Cmd with the wheel to zoom or drag with two fingers to pan. |

After the map is ready, use [`map.resetCameraClippingRange(bounds)`](https://l7.antv.vision/documentation/map/index.md#resetcameraclippingrange) to fit the depth range to a small 3D scene.

### Place and frame a floor plan

Use local `[x, y]` coordinates in [GeoJSON](https://l7.antv.vision/documentation/data/geojson/index.md). Place a floor plan in a [bitmap layer](https://l7.antv.vision/documentation/layers/configuration/index.md#bitmap) with `bounds: [minX, minY, maxX, maxY]`, then use [`map.fitBounds`](https://l7.antv.vision/documentation/map/index.md#fitbounds) to frame the same extent. Image size and world bounds are independent. Map top-left-origin image annotations `[u, v]` to `[minX + u / width * (maxX - minX), maxY - v / height * (maxY - minY)]`.

You can reuse the original XY coordinates when migrating L7 2.x SIMPLE data. Geographic XYZ, MVT and DEM tiles require a geographic view. See the [floor plan example](https://l7.antv.vision/examples/floor-plan/index.md).

## Globe view

Project longitude and latitude onto a sphere. Use this view for intercontinental routes, global point distributions, or terrain seen from orbit, especially when the data crosses the antimeridian.

**Minimal example**

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'globe', center: [120.15, 30.25] } });
await map.ready;
```

The view starts without imagery; add a [raster tile layer](https://l7.antv.vision/documentation/layers/configuration/index.md#raster-tile) to see the surface. The globe is not limited to Earth: drape a full Moon mosaic with a [bitmap layer](https://l7.antv.vision/documentation/layers/configuration/index.md#bitmap) to render the Moon; see the [Moon example](https://l7.antv.vision/examples/scene-moon/index.md). The globe view supports a `lighting` option: pass the sub-solar point as [longitude, latitude] to render day/night shading with a soft terminator, updatable at runtime via `map.setLighting()`.

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `type` | `'globe'` | - | Required. Selects the spherical view. |
| `lighting` | `GlobeLightingOptions` | - | Globe lighting, see [Globe lighting](#globe-lighting). |
| `center` | `[number, number]` | `[0, 0]` | Initial `[longitude, latitude]` in degrees. |
| `zoom` | `number` | `0` | Initial zoom on the globe scale. |
| `bearing`, `pitch` | `number` | `0` | Initial bearing and pitch in degrees. |
| `interactive` | `boolean` | `true` | Disable all built-in gestures when `false`; camera methods still work. |
| `dragPan` | `boolean` | `true` | Drag with the primary mouse button or one finger to pan. |
| `dragRotate` | `boolean` | `true` | Right-drag or Ctrl-drag to rotate and tilt. |
| `scrollZoom` | `boolean` | `true` | Scroll the wheel to zoom. |
| `doubleClickZoom` | `boolean` | `true` | Double-click or double-tap to zoom. |
| `touchZoomRotate` | `boolean` | `true` | Pinch or twist with two fingers to zoom or rotate. |
| `touchPitch` | `boolean` | `true` | Drag both fingers vertically together to tilt. |
| `cooperativeGestures` | `boolean` | `false` | Set `true` to let ordinary wheel and one-finger gestures scroll the page. Use Ctrl/Cmd with the wheel to zoom or drag with two fingers to pan. |

Use [`map.setProjection`](https://l7.antv.vision/documentation/map/index.md#setprojection) to switch to Mercator without removing layers, or [`map.flyTo`](https://l7.antv.vision/documentation/map/index.md#flyto) to animate the change. [`map.project`](https://l7.antv.vision/documentation/map/index.md#project) returns `null` for points on the far side. See the [interactive globe example](https://l7.antv.vision/examples/globe-to-city/index.md).

### Globe atmosphere

Set `atmosphere: true` on the built-in `globe` view for a halo that blends smoothly across the edge of the Earth and fades outward. Pass a style object to customize it. Omit it or set it to `false` to turn it off.

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'globe', atmosphere: { color: '#76b8ff', thickness: 0.04, opacity: 0.65 } },
});
```

`thickness` is the halo width as a fraction of the on-screen globe radius and defaults to 0.04. Edge `opacity` defaults to 0.65 and `color` defaults to `#76b8ff`. The halo fades out as Globe transitions to Mercator.

For layout adjustments in the built-in `globe` view, set an initial screen offset with `map: { type: 'globe', globeOffset: [120, 0] }`. Call `map.setCamera({ globeOffset: [0, 0] })` to recenter the globe. The offset uses CSS pixels, positive to the right and down.

### Globe lighting

The built-in `globe` view renders day/night shading and a soft terminator from the sub-solar point. Pass `lighting` in the `map` configuration, or update it at runtime with [`map.setLighting`](https://l7.antv.vision/documentation/map/index.md#setlighting):

```javascript
const map = new Map({
  container: 'map',
  map: { type: 'globe', lighting: { sun: [90, 0] } },
});
```

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `sun` | `[number, number]` | - | Required. The sub-solar point as `[longitude, latitude]` in degrees. |
| `ambient` | `number` | `0.06` | Minimum brightness of the night side, from 0 to 1. |
| `softness` | `number` | `0.12` | Width of the terminator transition, at least 0.01. Larger values soften the terminator. |

Call `map.setLighting(null)` to turn lighting off. Lighting renders only in the built-in `globe` view; other views ignore it. See the [Moon example](https://l7.antv.vision/examples/scene-moon/index.md).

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

## MapLibre GL

Draw L7 layers above a MapLibre GL basemap. Use it when you want to bring your own map style or tile service, or keep the basemap in an open-source SDK.

**Minimal example**

Install `maplibre-gl`. The public demo style below does not need a key.

```javascript
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://demotiles.maplibre.org/style.json',
    center: [120.148, 30.249],
    zoom: 5,
  }),
});
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `container` | `HTMLElement` | - | Use the element received by the L7 factory. |
| `style` | `string \| StyleSpecification` | - | SDK style URL or object with sources, layers and labels. Credentials depend on the style and its tile sources. |
| `center` | `[number, number]` | SDK default | Optional initial `[longitude, latitude]` in degrees. |
| `zoom` | `number` | SDK default | Optional initial SDK zoom. L7 uses the same zoom scale. |

Use an SDK raster source for background XYZ tiles, or a [raster tile layer](https://l7.antv.vision/documentation/layers/configuration/index.md#raster-tile) to manage them as L7 data. See the [MapLibre example](https://l7.antv.vision/examples/maplibre-basic/index.md).

## Mapbox GL JS

Overlay L7 layers on a Mapbox GL JS map. Use it when your project already relies on Mapbox styles, imagery, or an existing Mapbox map.

**Minimal example**

Install `mapbox-gl` and provide a Mapbox access token.

```javascript
import { Map } from '@antv/l7';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new mapboxgl.Map({
    container,
    accessToken: 'YOUR_MAPBOX_TOKEN',
    style: 'mapbox://styles/mapbox/streets-v12',
  }),
});
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `container` | `HTMLElement` | - | Use the element received by the L7 factory. |
| `accessToken` | `string` | - | Required for the Mapbox-hosted style shown above. |
| `style` | `string \| StyleSpecification` | - | Mapbox GL style URL or object. |
| `center` | `[number, number]` | SDK default | Optional initial `[longitude, latitude]` in degrees. |
| `zoom` | `number` | SDK default | Optional initial SDK zoom. L7 uses the same zoom scale. |
| `preserveDrawingBuffer` | `boolean` | SDK default | Set `true` in the SDK to enable [`map.exportImage()`](https://l7.antv.vision/documentation/map/index.md#exportimage). |

[Mapbox streets example](https://l7.antv.vision/examples/mapbox-streets/index.md).

## Tianditu

### Connect the Tianditu JavaScript API

Pass an initialized `T.Map` directly to L7, or construct it in a factory using the container supplied by L7. Load the JavaScript API 4.0 with your developer key as described in the [official guide](https://lbs.tianditu.gov.cn/api/js4.0/guide.html).

```javascript
import { Map } from '@antv/l7';

const basemap = new T.Map(document.getElementById('map'));
basemap.centerAndZoom(new T.LngLat(116.391, 39.916), 14);

const map = new Map({ map: basemap });
await map.ready;
```

Use the SDK's default Mercator projection (`EPSG:900913`) and pass layer coordinates as `[longitude, latitude]`. L7 zoom is one level below SDK zoom. Destroying L7 removes its listeners and leaves the SDK instance under your application's control.

L7 follows the SDK’s zoom animation with a CSS transform so the basemap and overlays move together.

The [Tianditu SDK example](https://l7.antv.vision/examples/tianditu-sdk/index.md) uses an L7 point layer to show earthquake magnitude and depth, with native `T.Marker` markers for M7+ events. Click either symbol to inspect an event.

### Load Tianditu tiles with MapLibre GL

Install `maplibre-gl` and provide a Tianditu developer key.

```typescript
import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({ container, style: tdtStyle('YOUR_TOKEN') }),
});
await map.ready;
```

### `tdtStyle`

`tdtStyle(tk: string, type?: 'vector' | 'image' | 'terrain')`

Pass `tk` and `type` to `tdtStyle()` and the remaining options to MapLibre GL.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `tk` | `string` | - | Required. Tianditu developer key. |
| `type` | `'vector' \| 'image' \| 'terrain'` | `vector` | Choose `vector` for streets, `image` for satellite imagery, or `terrain` for raster relief, not a 3D mesh. All presets include labels. |
| `container` | `HTMLElement` | - | Use the element supplied by the L7 factory in `MapLibreMap`. |
| `style` | `StyleSpecification` | - | Pass the MapLibre v8 style returned by `tdtStyle()` to the SDK. |
| `center` | `[number, number]` | SDK default | Optional initial `[longitude, latitude]` in degrees. |
| `zoom` | `number` | SDK default | Optional initial MapLibre zoom. L7 uses the same scale. |

## AMap

**China compliance**. Use AMap streets and place names as context for store locations, traffic, or city operations in China, or add L7 overlays to an existing AMap application.

**Minimal example**

Load the AMap JS API with the official [`@amap/amap-jsapi-loader`](https://www.npmjs.com/package/@amap/amap-jsapi-loader) package.

```javascript
import { Map } from '@antv/l7';
import AMapLoader from '@amap/amap-jsapi-loader';

// Keys applied after 2021-12-02 also need a security code. See AMap's docs.
window._AMapSecurityConfig = { securityJsCode: 'YOUR_SECURITY_CODE' };

const AMap = await AMapLoader.load({ key: 'YOUR_AMAP_KEY', version: '2.0' });

const map = new Map({
  container: 'map',
  map: (container) => new AMap.Map(container, {
    center: [120.148, 30.249], zoom: 12, viewMode: '3D',
  }),
});
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `key` | `string` | - | Use the app’s browser key when loading the AMap SDK. |
| `container` | `HTMLElement` | - | First argument to `AMap.Map`; supplied by the L7 factory. |
| `center` | `[number, number]` | - | Initial `[longitude, latitude]`. In China, overlay data must use the same GCJ-02 coordinate system as the basemap. |
| `zoom` | `number` | - | Initial SDK zoom. L7 zoom is SDK zoom minus `1`. |
| `viewMode` | `'2D' \| '3D'` | - | Use `3D` for tilted views. |

If the SDK is already loaded by other means, `window.AMap` works the same way. See the [AMap example](https://l7.antv.vision/examples/amap-basic/index.md).

## Baidu Maps

**China compliance**. Use Baidu Maps WebGL (`BMapGL`) when a project already uses a Baidu basemap or its overlay data is in BD-09 coordinates.

**Minimal example**

Load the Baidu Maps WebGL SDK with the official [`@baidumap/jsapi-loader`](https://www.npmjs.com/package/@baidumap/jsapi-loader) package.

```javascript
import { Map } from '@antv/l7';
import BMapLoader from '@baidumap/jsapi-loader';

const BMapGL = await BMapLoader.load({ ak: 'YOUR_BAIDU_AK', version: 'gl' });

const map = new Map({ container: 'map', map: (container) => {
  const { Map: BaiduMap, Point } = BMapGL;
  const basemap = new BaiduMap(container);
  basemap.centerAndZoom(new Point(116.397, 39.918), 12);
  return basemap;
} });
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `ak` | `string` | - | Baidu browser key used to load the WebGL SDK. |
| `container` | `HTMLElement` | - | The argument to `BMapGL.Map` comes from the L7 factory. |
| `center` | `BMapGL.Point` | - | Pass `new BMapGL.Point(lng, lat)` to `centerAndZoom`. Overlay data uses BD-09. |
| `zoom` | `number` | - | Second argument to `centerAndZoom`. L7 zoom is SDK zoom minus `1.75`. |

[Baidu Maps example](https://l7.antv.vision/examples/baidu-basic/index.md). If the SDK is already loaded by other means, `window.BMapGL` works the same way.

## Tencent Maps

**China compliance**. Use Tencent Maps JavaScript API GL (`TMap`) when a domestic application already uses a Tencent basemap and you want to add data visualizations such as routes or points of interest.

**Minimal example**

Load the Tencent GL SDK with your browser key first.

```javascript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: (container) => new window.TMap.Map(container, {
  center: new window.TMap.LatLng(30.249, 120.148),
  zoom: 12,
}) });
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `key` | `string` | - | Tencent browser key used to load the GL SDK. |
| `container` | `HTMLElement` | - | First argument to `TMap.Map`; supplied by the L7 factory. |
| `center` | `TMap.LatLng` | - | Initial `LatLng(lat, lng)`. L7 overlays still take `[longitude, latitude]`, in GCJ-02. |
| `zoom` | `number` | - | Initial SDK zoom. L7 zoom is SDK zoom minus `1`. |

[Tencent Maps example](https://l7.antv.vision/examples/tencent-basic/index.md).

## Google Maps

Draw L7 layers above a Google Maps JavaScript API map and follow its camera. Use it when a project already uses Google Maps for street or satellite context.

**Minimal example**

Load the Maps JavaScript API with the official [`@googlemaps/js-api-loader`](https://www.npmjs.com/package/@googlemaps/js-api-loader) package.

```javascript
import { Map } from '@antv/l7';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

setOptions({ key: 'YOUR_GOOGLE_MAPS_KEY' });
const { Map: GoogleMap } = await importLibrary('maps');

const map = new Map({ container: 'map', map: (container) => new GoogleMap(container, {
  center: { lat: 37.8199, lng: -122.4783 },
  zoom: 14,
  mapTypeId: 'satellite',
}) });
await map.ready;
```

**Configuration**

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `key` | `string` | - | Browser key used to load the Maps JavaScript API. |
| `container` | `HTMLElement` | - | First argument to `google.maps.Map`; supplied by the L7 factory. |
| `center` | `{ lat: number; lng: number }` | - | Initial center. L7 overlay coordinates use `[longitude, latitude]`; match the basemap coordinate system. |
| `zoom` | `number` | - | Initial SDK zoom. L7 zoom is SDK zoom minus `1`. |
| `mapTypeId` | `string` | SDK default | Optional SDK basemap type. The example uses `satellite`. |

Bearing and pitch depend on the SDK rendering mode. See the [Google Maps example](https://l7.antv.vision/examples/google-maps-basic/index.md). If the API is already loaded by other means, `window.google.maps` works the same way.

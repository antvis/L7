# Map setup

## Choose the view

| Need | `Map` option `map` |
| --- | --- |
| Render geographic layers without a basemap | `{ type: 'none', center: [lng, lat], zoom }`. Omitting `map` also selects `none`. |
| Render a floor plan or local XY data | `{ type: 'simple', center: [x, y], zoom }`. Y points up. Convert image coordinates with `y = imageHeight - imageY` when needed. |
| Render global routes or distributions on a sphere | `{ type: 'globe', center: [lng, lat], zoom }`. Check that the layer supports the projection. |
| Use a third-party basemap | `(container) => sdkMap` or an async factory returning the SDK map. For an already mounted SDK map, use `new Map({ map: existingMap })` and L7 obtains its container. |

Set `wrapLongitude: false` on `none` for a fixed world extent. Split cross-dateline geometries when using that option. [Basemap configuration](https://l7.antv.vision/documentation/basemaps/configuration/)

## View and basemap compatibility

| Choice | Coordinates | Geographic context | Best fit | Main constraint |
| --- | --- | --- | --- | --- |
| `none` | `[lng, lat]` | None | Credential-free geographic overlays and isolated layer tests | No roads, labels, or imagery |
| `simple` | `[x, y]` | None | Floor plans, diagrams, and local planar data | Not geographic; one unit is one meter for the scale component |
| `globe` | `[lng, lat]` | Built-in sphere | Global routes and distributions | Confirm that every selected layer supports the projection |
| MapLibre | `[lng, lat]` | SDK style | Open or custom vector/raster basemaps | Web Mercator, style asset CORS, and separate SDK lifecycle |
| AMap | GCJ-02 in mainland China | SDK style or imagery | China-focused roads, labels, traffic, and imagery | Key, security code, allowed domain, coordinate alignment, and zoom offset |

## Configure the basemap SDK

Install `maplibre-gl` alongside L7. Create the MapLibre map in the factory and use `await map.ready` before calling L7 camera methods.

```javascript
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [14, 48],
    zoom: 4,
  }),
});

await map.ready;
map.fitBounds([[2, 44], [16, 52]], { padding: 24 });
```

- **Custom XYZ tiles** use an SDK `raster` source in the MapLibre style.
- **Mapbox GL JS** uses the same factory pattern with `mapbox-gl`, its CSS, and your public access token and style.
- **Tianditu** uses MapLibre with `style: tdtStyle(key, 'vector')` from `@antv/l7`. `image` and `terrain` are also supported presets.
- **AMap** uses a factory returning `new AMap.Map(container, options)` after the app loads the SDK with its key and security settings. Align the overlay with the SDK's GCJ-02 coordinates for mainland China. An AMap SDK zoom of 12 corresponds to L7 zoom 11.
- **Baidu Maps** uses `new BMapGL.Map(container)` followed by `centerAndZoom(new BMapGL.Point(lng, lat), zoom)`. Use BD-09 for overlays. L7 zoom is SDK zoom minus 1.75. [Beijing example](https://l7.antv.vision/examples/baidu-basic/)
- **Tencent Maps** uses `new TMap.Map(container, { center: new TMap.LatLng(lat, lng), zoom })`. Use GCJ-02 for overlays. L7 zoom is SDK zoom minus 1. [West Lake example](https://l7.antv.vision/examples/tencent-basic/)
- **Google Maps** uses `new google.maps.Map(container, { center: { lat, lng }, zoom })`. Match the basemap's coordinates. L7 zoom is SDK zoom minus 1. [Golden Gate example](https://l7.antv.vision/examples/google-maps-basic/)

The application manages SDK credentials, attribution, and lifecycle. Access the SDK instance via `map.instance` after `await map.ready` if needed. When removing both maps, call `map.destroy()` first, then the SDK's teardown method. [Basemap providers](https://l7.antv.vision/documentation/basemaps/)

### Use AMap in a standalone page

Set the security configuration before loading AMap. Load both SDKs after the map container. Frontend keys and security codes remain visible to browser users, so use placeholders in reusable examples and restrict the key's allowed domains in the AMap console.

```html
<div id="map" style="height: 400px"></div>

<script>
  window._AMapSecurityConfig = { securityJsCode: 'YOUR_SECURITY_CODE' };
</script>
<script src="https://webapi.amap.com/maps?v=2.0&key=YOUR_KEY"></script>
<script src="https://unpkg.com/@antv/l7@alpha/dist/l7.min.js"></script>
<script type="module">
  const map = new window.L7.Map({
    container: 'map',
    map: (container) => new window.AMap.Map(container, {
      center: [120.148, 30.249],
      zoom: 12,
      viewMode: '3D',
      mapStyle: 'amap://styles/normal',
    }),
  });

  await map.ready;
</script>
```

Common vector styles include `normal`, `dark`, `light`, `whitesmoke`, `fresh`, `grey`, `macaron`, and `darkblue`, prefixed with `amap://styles/`. Rotate styles in visual tests instead of creating many copies of the same basemap. Satellite imagery is an SDK tile layer, not a `mapStyle`; combine the SDK's satellite and road-network layers when labels are required.

Use the SDK's terminology when initializing its camera: AMap `rotation` corresponds to L7 `bearing`. Set `viewMode: '3D'` before using pitch. After `await map.ready`, prefer L7 camera methods for application-level updates so overlays and the basemap move together.

### Keep coordinates aligned

- Match the provider's coordinate system. Convert source data once during preparation before adding L7 layers.
- Do not convert local `simple` coordinates or blindly convert data outside mainland China. Record the coordinate system at the data boundary when the source is ambiguous.
- If roads and labels look correct but every L7 feature has a similar offset, check the coordinate system before changing camera, bounds, or layer styles.

### Manage multiple SDK-backed maps

An SDK basemap plus its L7 overlay can consume multiple WebGL contexts. Do not mount dozens of maps simultaneously. Paginate or virtualize the gallery, keep only a small visible set active, and use four to six maps per page as a conservative starting point before measuring the target browser.

Destroy maps before removing their containers. Preserve the SDK instance first because L7 owns only its overlay lifecycle.

```javascript
await map.ready;
const sdkMap = map.instance;

map.destroy();
sdkMap?.destroy?.();
```

### Switch basemaps

- Within one provider, use the SDK's style API through `map.instance`; keep the L7 map and its layers mounted.
- To change providers or move between local XY and geographic views, save camera state and serializable layer configurations, destroy the existing map and any SDK basemap, then recreate and restore the map.
- Reattach runtime callbacks, function accessors, typed arrays, and other `LayerConfig` values that are not JSON-safe.
- Check coordinate compatibility when switching providers or moving between geographic and planar views.

### Switch geographic projections

On an L7 built-in `none` (Web Mercator) or `globe` view, call `map.setProjection('mercator')` or `map.setProjection('globe')` after `await map.ready`. The argument type `GeographicProjection` is exported by `@antv/l7`. Use `map.getProjection()` to read the active projection (`'mercator'`, `'globe'`, or `'simple'`). `setProjection` does not support `simple` views or external providers; external basemaps manage projection through their SDKs.

```javascript
// Use with a built-in none or globe map.
await map.ready;
map.setProjection(map.getProjection() === 'globe' ? 'mercator' : 'globe');
```

Keep the map and its layers mounted. L7 preserves camera settings subject to the target projection's bounds, including clamping latitude to the Mercator limit when switching back. `polygon`, `mask`, `bitmap`, and `cog` adapt on redraw. [XYZ tile layers](layers.md#use-xyz-tiles-on-a-globe) keep their URLs and reuse cached tiles; check projection compatibility for other layers.

### Diagnose basemap failures

| Symptom | Check first |
| --- | --- |
| Entire map is blank | Container size, SDK load, credentials or allowed domain, then WebGL 2 |
| Basemap is visible but L7 is missing | Rejected layer promise, features left after filtering, matching geometry, camera coverage, and layer zoom bounds |
| Every overlay has a similar offset | Check WGS84, GCJ-02, or BD-09 alignment before changing the camera |
| One style or imagery mode is blank | SDK style or tile-layer configuration, asset responses, and CORS |
| Early maps work but later maps are blank | WebGL context exhaustion, maps left mounted, or incomplete SDK teardown |
| Export omits the basemap | Canvas readability, tile CORS, load completion, and provider-specific drawing-buffer requirements |

## Camera and framework lifecycle

- Use `map.setCenter([lng, lat])` or `map.setCamera({ longitude, latitude, zoom, bearing, pitch })`. Pass `[[west, south], [east, north]]` and optional CSS-pixel `{ padding }` to `map.fitBounds`. In `simple`, use the corresponding XY pairs.
- `map.project()` and `map.unproject()` use CSS pixels relative to the container. Handle `null`, for example when projecting a point behind the globe or unprojecting a pixel outside it.
- In React or Vue, initialize in a mounted effect or lifecycle hook, reuse the map while data changes, and clean up on unmount. Guard async work against unmount or effect restart, including React Strict Mode. [React and Vue examples](https://l7.antv.vision/documentation/frameworks/)
- `await map.exportImage()` returns a PNG `Blob` for a built-in view or a basemap with a readable canvas. Wait for tiles to load and enable `preserveDrawingBuffer` for Mapbox GL. [Map API](https://l7.antv.vision/documentation/map/)

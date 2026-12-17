# Basemaps

`new Map({ container, map })` accepts the built-in views below, a basemap SDK instance or factory, or a public `CameraProvider`. A basemap supplies context; keep a business image or dataset that needs its own style, mask, or order in an L7 [layer](layers.md).

| View | When to use it |
| --- | --- |
| `none` (default) | Web Mercator overlays without roads, labels, or imagery. Use `wrapLongitude: false` for a fixed world and split features crossing the antimeridian. |
| `cartesian` | Floor plans or local `[x, y]` with Y up. At zoom 0 one local unit is one CSS pixel. Set `metersPerUnit` for a physical scale bar and conversion of meter-based heights. |
| `globe` | Geographic data on a sphere. L7's `mvt` and `raster-tile` can use the same XYZ source as in Mercator. |

## SDK maps

Pass a factory `(container) => sdkMap` (async is allowed), or use `new Map({ map: existingMap })` for an already mounted instance. Keep the provider the user selected, use its SDK and CSS where needed, and use authorized assets and credentials. Match the overlay coordinate system rather than compensating with the camera.

| Provider | Integration detail |
| --- | --- |
| MapLibre GL | Create the SDK map with `container` and an accessible style; import its stylesheet. L7 shares its zoom scale. |
| Mapbox GL JS | Use its SDK, style, and access token. Set `preserveDrawingBuffer: true` when PNG export is required. |
| Tianditu | Pass `tdtStyle(key, type)` from `@antv/l7` to MapLibre. Types: `vector`, `image`, `terrain` (raster relief, not a 3D mesh). |
| AMap | Load the SDK with `@amap/amap-jsapi-loader` (`AMapLoader.load({ key, version })`; keys applied after 2021-12-02 also need `window._AMapSecurityConfig`). Match GCJ-02 for mainland China overlays; L7 zoom is SDK zoom minus 1. |
| Baidu Maps | Load the WebGL SDK with `@baidumap/jsapi-loader` (`BMapLoader.load({ ak, version: 'gl' })`) and use BD-09 overlay coordinates. L7 zoom is SDK zoom minus 1.75. |
| Tencent Maps | SDK `LatLng` takes latitude first; overlay coordinates are `[lng, lat]` in GCJ-02. L7 zoom is SDK zoom minus 1. |
| Google Maps | Load the API with `@googlemaps/js-api-loader` (`setOptions({ key })` + `importLibrary('maps')`). SDK center uses `{ lat, lng }`. Match its coordinate system and pass `[lng, lat]` to L7. L7 zoom is SDK zoom minus 1. |

For an application-owned camera, provide `getCameraState`, `onCameraChange`, and `offCameraChange` and pass a separate container. Implement `setCameraState` if L7 needs to move the camera; notify listeners on changes. Use the full provider reference for a custom viewport or readable canvas.

Sources: [Basemap overview](https://l7.antv.vision/documentation/basemaps/index.md), [provider options](https://l7.antv.vision/documentation/basemaps/configuration/index.md).

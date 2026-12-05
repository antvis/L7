# Map

`Map` manages the viewport, layers, and components in a render container. Import `Map` from `@antv/l7` and call `new Map(options)`.

## MapOptions

| Field | Type | Description |
| --- | --- | --- |
| `container` | Container ID or `HTMLElement` | Supply this with a built-in view, factory, or `CameraProvider`. With an SDK instance, L7 gets the container from the instance. |
| `map` | `MapInput` | A `StandaloneBasemap`, `BasemapFactory`, SDK instance, or `CameraProvider`. Defaults to the `none` view. |

`StandaloneBasemap` selects `none`, `simple`, or `globe` via `type`, with optional `center`, `zoom`, `bearing`, and `pitch`. `NoneBasemap` also accepts `wrapLongitude`. A `BasemapFactory` takes the container `HTMLElement` and returns a `BasemapInstance` or a promise of one. The instance has the shape of a `MapLibreInstance` or a `GaodeInstance`. See [basemaps](/documentation/basemaps/).

## Instance lifecycle

| Member | Returns | Description |
| --- | --- | --- |
| `ready` | `Promise<void>` | Resolves when the adapter, renderer, and viewport are initialized. |
| `instance` | `unknown` | The external SDK instance after readiness. For a built-in view or custom `CameraProvider` it is `null`. |
| `getContainer()` | `HTMLElement` | Returns the map container. |
| `destroy()` | `void` | Releases the L7 canvas, layers, components, listeners, and rendering resources. The application owns SDK instance teardown. |

See the [layer API](/api/layers/) and [component API](/api/components/) for their respective methods.

## Camera and coordinates

| Member | Description |
| --- | --- |
| `getCamera(): CameraState` | Reads `longitude`, `latitude`, `zoom`, `bearing`, and `pitch`. |
| `setCamera(patch: Partial<CameraState>): void` | Updates the supplied camera fields. |
| `getCenter()` / `setCenter(center)` | Read or write the coordinate pair. For a planar view it is `[x, y]`. |
| `getZoom()` / `setZoom(zoom)` | Read or write the zoom level. |
| `getBearing()` / `setBearing(bearing)` | Read or write the bearing angle in degrees. |
| `getPitch()` / `setPitch(pitch)` | Read or write the pitch angle in degrees. |
| `fitBounds(bounds, options?)` | Fits a southwest and northeast pair. `options.padding` leaves CSS pixels along each edge and defaults to 0. |
| `project(coordinates)` / `unproject(pixel)` | Convert between map coordinates and container-relative CSS pixels. Return `null` if the viewport is unavailable or globe projection is invalid. |

Await `ready` before reading or writing the camera. See [camera and coordinate conversion](/documentation/basemaps/camera/) for examples.

## CameraProvider and tdtStyle

A `CameraProvider` implements `getCameraState()`, `onCameraChange(callback)`, and `offCameraChange(callback)`. Optional `setCameraState(patch)` handles camera updates. Optional `createViewport(width, height, dpr)` supplies a render viewport, with width and height in physical pixels. A `Viewport` supplies `width`, `height`, `dpr`, a projection marker, and `project` and `unproject`. A custom render viewport also supplies `viewProjectionMatrix` and `centerWorld`. The application manages the lifecycle of providers it passes in.

`tdtStyle(token, type?)` returns a MapLibre style with a Tianditu basemap and labels. `type` is `vector` (default), `image`, or `terrain`. See [basemap providers](/documentation/basemaps/providers/) for setup.

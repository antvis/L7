# Map

Import `Map` from `@antv/l7` to manage a basemap, camera, layers, and components in an existing HTML container.

## MapOptions

| Field | Usage |
| --- | --- |
| `container?: string \| HTMLElement` | A container ID or DOM element. Required unless you pass an existing basemap SDK instance. |
| `map?: MapInput` | [Choose a built-in view or connect an external map or camera](#map-inputs). |
| `tooltip?: (info: PickInfo) => string \| null \| undefined` | Returns plain text for a hovered hit. Return `null`, `undefined`, or an empty string to hide it. Does not enable picking on layers. |
| `onClick?: (event: MapPointerEvent) => void` | Map clicks, including empty space. |
| `onPointerMove?: (event: MapPointerEvent) => void` | Mouse movement on the map, including within a single feature. |

`MapPointerEvent` provides container-relative CSS coordinates in `pixel`, nullable map coordinates in `coordinate`, the hit in `pickInfo`, and the browser event in `originalEvent`. `pickInfo` is null when there is no hit.

`new Map(options)` returns the instance synchronously. The page needs a `#map` element with a height.

```typescript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [120.148, 30.249], zoom: 12 },
});
```

### `map` inputs

All three built-in views accept `center` (default `[0, 0]`), `bearing`, and `pitch` (both default `0°`). The default `zoom` depends on the view.

| Pass as `map` | Use it for | Configuration |
| --- | --- | --- |
| `{ type: 'none' }`, or omit `map` | A Web Mercator view without a basemap. `center` is `[longitude, latitude]`. | `zoom` defaults to `3`, `wrapLongitude` to `true`, and [canvas `backgroundColor`](/documentation/basemaps/#set-a-background-without-a-basemap) to transparent. |
| `{ type: 'cartesian' }` | A local plane, such as a floor plan. `center` is `[x, y]`. | `zoom` defaults to `0`. |
| `{ type: 'globe' }` | A 3D globe. `center` is `[longitude, latitude]`. | `zoom` defaults to `0`. |
| A factory function `(container) => …` | Create an external basemap in the L7 container. | Set options in the SDK constructor and return the map instance or a promise for it. |
| An existing SDK map instance | Overlay L7 on a map that is already mounted. | Configure it through its SDK. L7 uses the instance’s container. |
| A custom [`CameraProvider`](#cameraprovider) | Use an application-managed camera. | Pass the provider as `map` and set `container` on `new Map(...)`. |

Supported SDKs include MapLibre GL, Mapbox GL, AMap, Baidu Maps, Tencent Maps, and Google Maps. See [basemap setup examples](/documentation/basemaps/providers/).

## API overview

| API | Reference |
| --- | --- |
| `ready`, `instance`, `getContainer`, `destroy` | [Instance lifecycle](#instance-lifecycle) |
| `exportImage` | [Export a map](#export-a-map) |
| `getCamera`, `setCamera`, `getCenter`, `setCenter`, `getZoom`, `setZoom`, `getBearing`, `setBearing`, `getPitch`, `setPitch`, `fitBounds`, `project`, `unproject` | [Camera and coordinates](#camera-and-coordinates) |
| `flyTo` | [Camera flight](#flyto) |
| `getProjection`, `setProjection` | [Projection switching](#setprojection) |
| `subscribeView` | [Observe view changes](#subscribeview) |
| `suspendGestures` | [Temporarily pause gestures](#suspendgestures) |
| `addLayer`, `getLayer`, `updateLayer`, `setData`, `removeLayer`, `pick` | [Layer API](/api/layers/) |
| `addComponent`, `getComponent`, `updateComponent`, `removeComponent` | [Component API](/api/components/) |

## Instance lifecycle

### `ready`

`map.ready: Promise<void>`

Resolves after the camera, renderer, and viewport are initialized, and rejects if initialization fails. Await it before calling camera methods. `addLayer` and `addComponent` already wait for it.

```typescript
await map.ready;
```

### `instance`

`map.instance: unknown`

Read the supplied basemap SDK instance after initialization. Built-in views and custom camera providers return `null`.

```typescript
await map.ready;
console.log(map.instance);
```

### `getContainer`

`map.getContainer(): HTMLElement`

Returns the map container and can be called immediately after construction. With an external basemap instance, returns its container.

```typescript
const container = map.getContainer();
```

### `destroy`

`map.destroy(): void`

Releases L7 layers, components, canvases, and listeners. The application manages external SDK instances and camera providers it supplies.

```typescript
map.destroy();
```

## Export a map

### `exportImage`

`map.exportImage(): Promise<Blob>`

Returns a PNG at device-pixel resolution, composited from the basemap canvas and visible layers. Export works with built-in views and basemaps that expose a readable canvas, such as MapLibre GL, Mapbox GL, and AMap. Wait for the basemap and tiles to load. Mapbox GL requires `preserveDrawingBuffer`. DOM controls and popups stay on the page. See the [PNG export example](/examples/map-export-png/).

```typescript
const png = await map.exportImage();
console.log(png.type); // image/png
```

## Camera and coordinates

First await `map.ready`. `project` and `unproject` use CSS pixels. [Picking](/api/layers/#pick) uses physical pixels.

### `setProjection`

`map.setProjection(projection: 'mercator' | 'globe'): void`

Built-in `none` and `globe` views can switch between Web Mercator and a globe. L7 retains layers, cached tiles, and camera settings. When switching to Mercator, L7 clamps the center latitude to the valid Mercator range. `raster-tile` and `mvt` use the same XYZ URLs in both views. Polar coverage depends on the source tiles. External basemaps manage projection through their own SDKs.

```typescript
await map.ready;
map.setProjection('globe');
```

### `flyTo`

`map.flyTo(options: CameraFlightOptions): Promise<boolean>`

Animates the camera in L7’s built-in geographic views. Set `projection` to transition between Globe and Mercator. `zoom` uses the destination projection’s scale. The promise resolves to `true` on arrival or `false` if a new flight, camera update, gesture, or disposal interrupts it. The default duration is 1800 ms. Use 0 to move immediately. The globe flattens in the second half of a flight toward the city.

```typescript
await map.ready;
await map.flyTo({ projection: 'mercator', longitude: 6.8694, latitude: 45.9237, zoom: 12 });
```

### `subscribeView`

`map.subscribeView(listener: (view: MapViewState) => void): () => void`

Subscribe after `await map.ready`. The listener receives the current view immediately and receives updates when the camera, projection, viewport size, or DPR changes. Calls to `map.project()` use the same view.

`MapViewState` includes `camera`, `projection`, `width`, `height`, and `dpr`. Width and height are in CSS pixels. Call the returned function to unsubscribe.

```typescript
await map.ready;
const unsubscribe = map.subscribeView(({ camera }) => {
  console.log(camera.zoom);
});
map.setZoom(8);
unsubscribe();
```

### `suspendGestures`

`map.suspendGestures(): () => void`

Call after `await map.ready` to pause built-in gestures in standalone maps. Each call returns a release function. Gestures resume once all releases have been called. You can call the same release function more than once. Camera methods remain available. Third-party basemap SDKs manage their own gestures.

```typescript
const release = map.suspendGestures();
try {
  await editGeometry();
} finally {
  release();
}
```

### `getProjection`

`map.getProjection(): 'mercator' | 'globe' | 'cartesian'`

Returns the projection L7 layers use. See the [globe and Mercator example](/examples/camera-globe-cities/).

```typescript
await map.ready;
console.log(map.getProjection()); // 'mercator' for the initial 'none' view
```

### `getCamera`

`map.getCamera(): CameraState`

Reads `longitude`, `latitude`, `zoom`, `bearing` and `pitch`. Angles are in degrees. In a `cartesian` view, `longitude` and `latitude` represent X and Y.

```typescript
const camera = map.getCamera();
```

### `setCamera`

`map.setCamera(patch: Partial<CameraState>): void`

Updates the supplied fields. Use it to change several camera values together. Custom providers need `setCameraState` to accept writes.

```typescript
map.setCamera({ zoom: 13, pitch: 35 });
```

### `getCenter`

`map.getCenter(): [number, number]`

Returns the current `[longitude, latitude]`, or `[x, y]` in a `cartesian` view.

```typescript
const [longitude, latitude] = map.getCenter();
```

### `setCenter`

`map.setCenter(center: [number, number]): void`

Moves the center of the view. Use the same coordinate order as `getCenter`.

```typescript
map.setCenter([120.148, 30.249]);
```

### `getZoom`

`map.getZoom(): number`

Returns the L7 zoom level. See [basemap providers](/documentation/basemaps/providers/) for SDK zoom conversions.

```typescript
const zoom = map.getZoom();
```

### `setZoom`

`map.setZoom(zoom: number): void`

Sets the L7 zoom level.

```typescript
map.setZoom(12);
```

### `getBearing`

`map.getBearing(): number`

Reads the bearing in degrees.

```typescript
const bearing = map.getBearing();
```

### `setBearing`

`map.setBearing(bearing: number): void`

Rotates the view by setting its bearing in degrees. Use 0 to reset the bearing.

```typescript
map.setBearing(30);
```

### `getPitch`

`map.getPitch(): number`

Reads the pitch in degrees.

```typescript
const pitch = map.getPitch();
```

### `setPitch`

`map.setPitch(pitch: number): void`

Sets the pitch in degrees. Use 0 for a top-down view.

```typescript
map.setPitch(45);
```

### `fitBounds`

`map.fitBounds(bounds: [[number, number], [number, number]], options?: { padding?: number }): void`

Pass `[[west, south], [east, north]]` or `[x, y]` pairs in a `cartesian` view. `padding` applies to each side in CSS pixels and defaults to 0. The method recalculates center and zoom and resets bearing and pitch to 0.

```typescript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 24 });
```

### `project`

`map.project(coordinates: [number, number]): [number, number] | null`

Converts map coordinates to CSS pixels relative to the container’s top-left corner. Returns `null` before the viewport is ready or for a point on the far side of the globe.

```typescript
const pixel = map.project([120.148, 30.249]);
```

### `unproject`

`map.unproject(pixel: [number, number]): [number, number] | null`

Converts container-relative CSS pixels to map coordinates. Returns `null` before the viewport is ready or if the pixel lies outside the globe.

```typescript
const coordinates = map.unproject([100, 100]);
```

## CameraProvider and tdtStyle

### `CameraProvider`

Pass the application’s camera provider as `map` and supply `container`. Implement `getCameraState`, `onCameraChange`, and `offCameraChange`. Implement `setCameraState` to accept L7 camera updates, and notify listeners when the camera changes.

`createViewport(width, height, dpr)` is optional. Width and height are in physical pixels. A custom rendering viewport also provides `zoom`, `viewProjectionMatrix`, `centerWorld`, and `unitsPerMeter`. Optional `getCanvas()` supplies a basemap canvas for export.

```typescript
import { Map, type CameraProvider, type CameraState } from '@antv/l7';

let camera: CameraState = { longitude: 120.148, latitude: 30.249, zoom: 12, bearing: 0, pitch: 0 };
const listeners = new Set<(state: CameraState) => void>();
const provider: CameraProvider = {
  getCameraState: () => camera,
  onCameraChange: (listener) => { listeners.add(listener); },
  offCameraChange: (listener) => { listeners.delete(listener); },
  setCameraState(patch) {
    camera = { ...camera, ...patch };
    for (const listener of listeners) listener(camera);
  },
};
const customMap = new Map({ container: 'map', map: provider });
```

### `tdtStyle`

`tdtStyle(token: string, type?: 'vector' | 'image' | 'terrain')`

`token` is a Tianditu developer key. Returns a MapLibre v8 style object for the `MapLibreMap` `style` option. The default is `vector`, and all three styles include labels.

```typescript
import { tdtStyle } from '@antv/l7';

const style = tdtStyle('YOUR_TOKEN', 'image');
```

# Map

L7 `Map` API reference: configure a basemap, move the camera, add or update layers and components, pick features, and export PNG images.

## Minimal example

After [installing L7](https://l7.antv.vision/documentation/quickstart/index.md#install-l7), give the page a `#map` element with a height. Construction is synchronous; wait for `ready` before reading or changing the camera.

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map' });
await map.ready;
```

## MapOptions

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `container` | `string \| HTMLElement` | - | Container ID or DOM element. Required unless you pass an existing basemap SDK instance. |
| `map` | `MapInput` | `{ type: 'none' }` | [Choose a built-in view or connect an external map or camera](#map-inputs). |
| `attribution` | `AttributionOptions` | - | Shows attribution entries in a corner of built-in views. See [Attribution](#attribution). |
| `tooltip` | `(info: PickInfo) => string \| null \| undefined` | - | Returns plain text for a hovered hit. Return `null`, `undefined`, or an empty string to hide it. Does not enable picking on layers. |
| `onClick` | `(event: MapPointerEvent) => void` | - | Map clicks, including empty space. |
| `onPointerMove` | `(event: MapPointerEvent) => void` | - | Mouse movement on the map, including within a single feature. |

### `map` inputs

`MapInput` accepts a built-in view (`none`, `cartesian`, or `globe`), a basemap factory, an existing SDK map, or a custom `CameraProvider`. Omitting `map` selects `none`. See [Basemaps](https://l7.antv.vision/documentation/basemaps/configuration/index.md) for defaults, gestures and provider-specific setup.

### Pointer events

`MapPointerEvent.pixel` is the position in CSS pixels from the top left of the container. `coordinate` is the corresponding map position, or `null` if there is no intersection. `pickInfo` is `null` when no pickable feature is hit. `originalEvent` is the browser `MouseEvent`. For callbacks on an individual layer, see [picking](https://l7.antv.vision/documentation/advanced/picking/index.md).

## Attribution

`attribution` renders credit lines in a corner of built-in views (`none`, `cartesian`, `globe`). The control collapses to an info icon and expands on click. External basemap SDKs render their own attribution; this option does not apply to them.

```typescript
const map = new Map({
  container: 'map',
  attribution: {
    entries: [
      { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
      { label: 'Imagery © NASA' },
    ],
  },
});
```

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `entries` | `AttributionEntry[]` | - | Entries to display, rendered as given; deduplicate before passing. Nothing renders when empty or omitted. |
| `position` | `ControlPosition` | `bottom-right` | Dock at `top-left`, `top`, `top-right`, `bottom-left`, `bottom`, `bottom-right`, `left-top`, `left`, `left-bottom`, `right-top`, `right`, `right-bottom`. Positions starting with `left` or `right` are vertical; the others are horizontal. |
| `offsetX`, `offsetY` | `number` | `0` | Pixel offset from the docked corner. |
| `collapsible` | `boolean` | `true` | Collapse to an info icon; `false` keeps the panel always expanded. |

`AttributionEntry` is `{ label: string; url?: string }`. Entries with a `url` open in a new tab. Before public display, check basemap service terms and attribution requirements — see [Basemaps](https://l7.antv.vision/documentation/basemaps/index.md#connect-or-reuse-an-sdk-map).

## API overview

| API | Reference |
| --- | --- |
| `ready`, `instance`, `getContainer`, `destroy` | [Instance lifecycle](#instance-lifecycle) |
| `exportImage` | [Export a map](#export-a-map) |
| `getCamera`, `setCamera`, `resetView`, `getViewport`, `getCenter`, `setCenter`, `getZoom`, `setZoom`, `getBearing`, `setBearing`, `getPitch`, `setPitch`, `fitBounds`, `resetCameraClippingRange`, `project`, `unproject` | [Camera and coordinates](#camera-and-coordinates) |
| `flyTo` | [Camera flight](#flyto) |
| `getProjection`, `setProjection` | [Projection switching](#setprojection) |
| `setLighting`, `getLighting` | [Lighting](#setlighting) |
| `subscribeView` | [Observe view changes](#subscribeview) |
| `suspendGestures` | [Temporarily pause gestures](#suspendgestures) |
| `addLayer`, `getLayer`, `updateLayer`, `setData`, `setFeatureStates`, `removeLayer`, `pick` | [Map methods for layers](#map-methods-for-layers) |
| `addComponent`, `getComponent`, `updateComponent`, `removeComponent` | [Map methods for components](#map-methods-for-components) |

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

## Map methods for layers

The snippets use `map` and `places` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md). They use new layer IDs so they can run on the same map.

| Method | Purpose |
| --- | --- |
| [`addLayer`](#addlayer) | Builds and adds a layer |
| [`getLayer`](#getlayer) | Looks up a layer by ID |
| [`updateLayer`](#updatelayer) | Updates layer configuration |
| [`setData`](#setdata) | Replaces layer data |
| [`setFeatureStates`](#setfeaturestates) | Overrides feature color or visibility in a batch |
| [`removeLayer`](#removelayer) | Removes a layer |
| [`pick`](#pick) | Picks a feature at a canvas pixel |
| [Shared options](#shared-options) | Layer configuration, display, and serialization |

### `addLayer`

`map.addLayer(config: LayerConfig): Promise<Layer>`

Waits for map initialization and builds layers in call order. IDs must be unique. Set display options directly on the config. The Promise rejects if the layer fails to build. The overloads for [`CogLayerConfig`](https://l7.antv.vision/documentation/layers/configuration/index.md#querypixel) and [`TerrainTileLayerConfig`](https://l7.antv.vision/documentation/layers/configuration/index.md#setelevationscale) expose their specialized methods on the returned layer.

```typescript
await map.addLayer({ id: 'sample-places', type: 'point', data: places, zIndex: 10 });
```

For a custom `Layer` instance, use `map.addLayer(layer, display?)` to supply optional `LayerDisplayOptions`.

### `getLayer`

`map.getLayer(id: string): Layer | undefined`

Returns the current layer instance by ID. Returns `undefined` before the layer is added or after it is removed.

```typescript
const visible = map.getLayer('sample-places')?.visible;
```

### `updateLayer`

`map.updateLayer(id: string, patch: LayerUpdate): Promise<Layer>`

Shallow-merges config while retaining `id` and `type`. Supply complete replacement values for nested fields. It generally builds a new layer, then replaces the old instance in place after success. Display-only updates to `zIndex`, `minVisibleZoom`, and `maxVisibleZoom` update the existing layer without rebuilding it. The Promise rejects if the ID is missing or the update fails.

```typescript
const layer = await map.updateLayer('sample-places', { radius: 12 });
```

### `setData`

`map.setData(id: string, data: LayerDataInput): Promise<Layer>`

Replaces `data` on a configuration-based layer and returns the updated layer. The input depends on the layer type. For example, point layers accept `DataInput` and vector tiles use a URL template. Use `updateLayer(id, { image })` to replace bitmap imagery.

```typescript
await map.setData('sample-places', 'https://mdn.alipayobjects.com/afts/file/pIokSIptS-EAAAAAgFAAAAgAetugAQFr');
```

### `hover` and `selection`

Configure `hover` for temporary styling or `selection` for single selection in `addLayer()` or `updateLayer()`. Both accept `{ fill?, stroke? }` on pickable `point`, `polygon`, `line`, `arc`, and `mvt` layers with feature IDs. They support the same color channels as `setFeatureStates()`. On the same feature, the selection style takes precedence. Highlights do not overwrite overrides set through `setFeatureStates()`. For text hints, use the map's `tooltip` option.

### `setFeatureStates`

`map.setFeatureStates(layerId: string, updates: ReadonlyMap<FeatureId, FeatureState | null>): void`

Applies to `point`, `polygon`, `line`, `arc`, and `mvt`. Ordinary layers resolve IDs from `featureId`, the GeoJSON `feature.id`, or the row index, in that order. Points and polygons support `fill` overrides and `stroke` overrides when an outline is configured. Lines and arcs support `stroke`. Each entry replaces the override for its ID. Pass `null` to restore the base style. `visible: false` also excludes the feature from picking.

Use the hit’s `featureId` to update MVT feature state. Raw IDs are scoped to one tile and source layer. To share state across tiles, set [`data.promoteId`](https://l7.antv.vision/documentation/layers/configuration/index.md#mvt) to a stable ID field. Overrides belong to the current layer instance and are reapplied as tiles reload.

Add a point layer and override the first feature's fill. The example uses row index `0` because `places` has no explicit feature IDs.

```typescript
import type { FeatureId, FeatureState } from '@antv/l7';

await map.addLayer({ id: 'stateful-places', type: 'point', data: places, radius: 10, zIndex: 20 });
map.setFeatureStates('stateful-places', new globalThis.Map<FeatureId, FeatureState>([
  [0, { fill: '#f5222d' }],
]));
```

### `removeLayer`

`map.removeLayer(id: string): boolean`

Removes and destroys the layer by ID. Returns `true` when it was present and `false` when the ID is absent.

```typescript
const removed = map.removeLayer('sample-places');
```

### `pick`

`map.pick(pixel: [number, number]): PickInfo | null`

Uses CSS pixels relative to the top-left of the container, the same convention as `project` / `unproject`. Searches the stack from top to bottom for the first visible, pickable hit allowed by the mask. `PickInfo` contains `layer`, `featureIndex`, CSS coordinates `pixel`, nullable map coordinates `coordinate`, and nullable `properties`. It also includes `featureId` when the layer supplies one. Returns `null` if nothing is hit.

```typescript
await map.addLayer({ id: 'pickable-places', type: 'point', data: places, pickable: true });
const pixel = map.project([120.148, 30.249]);
if (pixel) {
  console.log(map.pick(pixel)?.properties);
}
```

### Shared options

`LayerConfig` is the union of the built-in layer configurations. Each config needs its own `id` and a `type`. See [Layer configuration](https://l7.antv.vision/documentation/layers/configuration/index.md) for the complete options for each type.

### `LayerDisplayOptions`

`LayerDisplayOptions` controls stacking (`zIndex`) and the visible zoom range (`minVisibleZoom`, `maxVisibleZoom`). Rendering, masks, and picking use the same visible range. Tile options `minTileZoom` and `maxTileZoom` control tile selection.

```typescript
await map.updateLayer('sample-places', { zIndex: 10, minVisibleZoom: 6, maxVisibleZoom: 18 });
```

### `LayerSpec`

`LayerSpec` describes JSON configuration with constants and field mappings. Runtime functions, callbacks, and `DataTable` use `LayerConfig`. Validate external JSON in your application before passing it to `addLayer`. See [serializable layers](https://l7.antv.vision/documentation/advanced/layer-spec/index.md).

```typescript
import type { LayerSpec } from '@antv/l7';

const spec: LayerSpec = { id: 'saved-places', type: 'point', data: '/places.geojson' };
const json = JSON.stringify(spec);
```

## Map methods for components

The examples use `map` from the [quick start](https://l7.antv.vision/documentation/quickstart/index.md). See [Component configuration](https://l7.antv.vision/documentation/components/configuration/index.md) for each type’s options, defaults, and examples.

| Method | Purpose |
| --- | --- |
| [`addComponent`](#addcomponent) | Adds a control, drawing editor, marker, popup, or scale |
| [`getComponent`](#getcomponent) | Looks up a component by ID |
| [`updateComponent`](#updatecomponent) | Updates component configuration |
| [`removeComponent`](#removecomponent) | Removes a component |

### `addComponent`

`map.addComponent(config: ControlConfig | DrawConfig | MarkerConfig | PopupConfig | ScaleConfig): Promise<Control | Draw | Marker | Popup | Scale>`

Waits for initialization and returns the new component. The Promise rejects for a duplicate ID.

The supported `type` values are `control`, `draw`, `marker`, `popup`, and `scale`. TypeScript infers the returned component type from `config.type`. See [Map drawing](https://l7.antv.vision/documentation/component/draw/index.md) for the full Draw guide and configuration reference.

```typescript
const control = await map.addComponent({ id: 'navigation', type: 'control' });
```

### `getComponent`

`map.getComponent(id: string): Control | Draw | Marker | Popup | Scale | undefined`

Looks up an instance by ID. Returns `undefined` before it is added or after it is removed. Read its configuration through `options`.

```typescript
console.log(map.getComponent('navigation')?.options);
```

### `updateComponent`

`map.updateComponent(id: string, patch: ControlUpdate | DrawUpdate | MarkerUpdate | PopupUpdate | ScaleUpdate): Promise<Control | Draw | Marker | Popup | Scale>`

Shallow-merges the patch and resolves to the same instance. Each update type allows changes to its config fields except `id` and `type`. Match the patch to the target component type. The Promise rejects if the ID is missing.

```typescript
await map.updateComponent('navigation', { visible: false });
```

### `removeComponent`

`map.removeComponent(id: string): boolean`

Removes the component and cleans up its DOM and listeners. Returns `true` when the ID exists and `false` otherwise.

```typescript
const removed = map.removeComponent('navigation');
```

## WebMCP

Use `@antv/l7/webmcp` to expose view, layer, and styling operations for the current map to a WebMCP-capable agent. See the [WebMCP guide](https://l7.antv.vision/documentation/advanced/webmcp/index.md) to register tools, test them in Chrome, and connect an agent.

## Export a map

### `exportImage`

`map.exportImage(): Promise<Blob>`

Returns a PNG at device-pixel resolution, composited from the basemap canvas and visible layers. Export works with built-in views and basemaps that expose a readable canvas, such as MapLibre GL, Mapbox GL, and AMap. Wait for the basemap and tiles to load. Mapbox GL requires `preserveDrawingBuffer`. DOM controls and popups stay on the page.

The result is a PNG `Blob`, not a Base64 string. To preview or download it, create a URL with `URL.createObjectURL(png)` and assign it to `img.src` or a download link's `href`. Call `URL.revokeObjectURL(url)` when you no longer need the URL. See the [PNG export example](https://l7.antv.vision/examples/map-export-png/index.md).

```typescript
const png = await map.exportImage();
console.log(png.type); // image/png
```

## Camera and coordinates

First await `map.ready`. `project`, `unproject`, and [picking](#pick) all use CSS pixels.

### `setProjection`

`map.setProjection(projection: 'mercator' | 'globe'): void`

Built-in `none` and `globe` views can switch between Web Mercator and a globe. L7 retains layers, cached tiles, and camera settings. When switching to Mercator, L7 clamps the center latitude to the valid Mercator range. `raster-tile` and `mvt` use the same XYZ URLs in both views. Polar coverage depends on the source tiles. External basemaps manage projection through their own SDKs.

```typescript
await map.ready;
map.setProjection('globe');
```

### `flyTo`

`map.flyTo(options: CameraFlightOptions): Promise<boolean>`

Animates the camera in L7’s built-in geographic views. `CameraFlightOptions` accepts any `CameraState` field plus optional `projection` and `duration`. Set `projection` to transition between Globe and Mercator; `zoom` uses the destination projection’s scale. The promise resolves to `true` on arrival or `false` if a new flight, camera update, gesture, or disposal interrupts it. The default duration is 1800 ms. Use 0 to move immediately.

Set `preloadOnly: true` to queue imagery for visible L7 raster tile layers along the route and at the destination while leaving the camera unchanged. Combine it with `duration: 0` to queue destination tiles only. The promise resolves to `true` once the requests are scheduled. Tile loading continues asynchronously.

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

For custom DOM overlays, add `data-l7-no-gesture` to keep input separate from built-in map gestures.

### `setLighting`

`map.setLighting(lighting: GlobeLightingOptions | null): void`

Updates the lighting of the built-in `globe` view. In `GlobeLightingOptions`, `sun` is the required sub-solar point as `[longitude, latitude]` in degrees; `ambient` sets the minimum brightness of the night side and defaults to 0.06; `softness` sets the width of the terminator transition and defaults to 0.12. Pass `null` to turn lighting off. Lighting renders only in the built-in `globe` view; other views ignore it. For the configuration form, see [basemap configuration](https://l7.antv.vision/documentation/basemaps/configuration/index.md#globe-lighting); for the effect, see the [Moon example](https://l7.antv.vision/examples/scene-moon/index.md).

```typescript
await map.ready;
map.setLighting({ sun: [90, 0] });
```

### `getLighting`

`map.getLighting(): GlobeLightingOptions | null`

Returns the current lighting options, or `null` when lighting is not set.

```typescript
await map.ready;
console.log(map.getLighting()); // { sun: [90, 0] }
```

### `getProjection`

`map.getProjection(): 'mercator' | 'globe' | 'cartesian'`

Returns the projection L7 layers use. See the [globe and Mercator example](https://l7.antv.vision/examples/camera-globe-cities/index.md).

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

### `resetView`

`map.resetView(): void`

Restores the camera saved when the map initialized without changing the projection. It backs the built-in `reset-view` button and requires a camera provider that supports updates. To move to an application-defined camera instead, use [`setCamera`](#setcamera).

```typescript
await map.addComponent({
  id: 'home-button', type: 'control',
  buttons: [{ id: 'home', label: 'Return to start', icon: 'Home', onClick: ({ map }) => map.resetView() }],
});
```

### `getViewport`

`map.getViewport(): Viewport`

Returns the current viewport after `map.ready`. Use [`getProjection`](#getprojection) if you only need the projection name. The viewport size and projection methods use device pixels; [`project`](#project) and [`unproject`](#unproject) on Map use CSS pixels.

Unlike `getViewport()`, [`subscribeView`](#subscribeview) notifies you when the view changes. Read the current viewport in that callback when implementing a custom overlay. For example, a Cartesian scale can use `metersPerUnit` to convert a 100 CSS-pixel segment to meters:

```typescript
await map.ready;
const unsubscribe = map.subscribeView(({ width, height }) => {
  const { projection, metersPerUnit } = map.getViewport();
  if (projection !== 'cartesian' || metersPerUnit === undefined) return;
  const a = map.unproject([width / 2, height / 2]);
  const b = map.unproject([width / 2 + 100, height / 2]);
  if (a && b) console.log(Math.hypot(b[0] - a[0], b[1] - a[1]) * metersPerUnit);
});
```

Call `unsubscribe()` when removing the custom overlay.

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

Returns the L7 zoom level. See [basemap providers](https://l7.antv.vision/documentation/basemaps/configuration/index.md) for SDK zoom conversions.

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

`map.fitBounds(bounds: [[number, number], [number, number]], options?: { padding?: number | number[], duration?: number }): Promise<boolean> | undefined`

Pass `[[west, south], [east, north]]` or `[x, y]` pairs in a `cartesian` view. `padding` follows CSS shorthand, in CSS pixels, and defaults to `0`. The method recalculates center and zoom and resets bearing and pitch to 0. Pass `duration` in milliseconds to fly smoothly to the fitted view instead of jumping; the returned promise resolves when the flight completes (or `false` if interrupted), and is `undefined` for an instant fit.

```typescript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 24 });
await map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: [24, 48], duration: 700 });
```

### `resetCameraClippingRange`

`map.resetCameraClippingRange(bounds: [[minX, minY, minZ], [maxX, maxY, maxZ]]): void`

Fits the near and far clipping planes of a built-in Cartesian view to the supplied scene box. X and Y use local coordinates and Z uses meters. Call after `map.ready` and pass a box that covers all geometry you want to keep visible. The view recomputes the clipping planes as the camera rotates or tilts. Use `fitBounds` to frame the scene.

```javascript
map.resetCameraClippingRange([[0, 0, 0], [60, 40, 3]]);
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

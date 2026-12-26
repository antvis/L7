# Basemap overview

Choose the view or basemap that L7 follows. The basemap provides geographic context; L7 layers draw your data above it.

## Minimal example

With a `#map` element that has a height, set `map` when constructing [`Map`](https://l7.antv.vision/documentation/map/index.md) to select the view. This example uses the built-in view without a basemap:

```typescript
import { Map } from '@antv/l7';

const map = new Map({ container: 'map', map: { type: 'none' } });
await map.ready;
```

## Choose a view or provider

| `map` input | Use it for | Example and configuration |
| --- | --- | --- |
| `{ type: 'none' }` or omit `map` | Show only L7 layers on Web Mercator | [No basemap](https://l7.antv.vision/documentation/basemaps/configuration/index.md#no-basemap-mercator) |
| `{ type: 'cartesian' }` | Draw a floor plan or other local XY data | [Cartesian view](https://l7.antv.vision/documentation/basemaps/configuration/index.md#cartesian-view) |
| `{ type: 'globe' }` | Show geographic data on a sphere | [Globe view](https://l7.antv.vision/documentation/basemaps/configuration/index.md#globe-view) |
| An SDK instance or a factory | Add streets, imagery or terrain | [Connect or reuse an SDK map](#connect-or-reuse-an-sdk-map) |
| A `CameraProvider` | Use an application-managed camera | [Custom CameraProvider](#custom-cameraprovider) |

If an image or tile set is data you want to style, reorder or hide as part of the visualization, use an L7 [layer](https://l7.antv.vision/documentation/layers/index.md) rather than putting it in the SDK style.

## Connect or reuse an SDK map

- **China compliance**: [Tianditu](https://l7.antv.vision/documentation/basemaps/configuration/index.md#tianditu) (JavaScript API or MapLibre), [AMap](https://l7.antv.vision/documentation/basemaps/configuration/index.md#amap), [Baidu Maps](https://l7.antv.vision/documentation/basemaps/configuration/index.md#baidu-maps), and [Tencent Maps](https://l7.antv.vision/documentation/basemaps/configuration/index.md#tencent-maps).
- **Other SDKs**: [MapLibre](https://l7.antv.vision/documentation/basemaps/configuration/index.md#maplibre-gl), [Mapbox](https://l7.antv.vision/documentation/basemaps/configuration/index.md#mapbox-gl-js), and [Google Maps](https://l7.antv.vision/documentation/basemaps/configuration/index.md#google-maps).

The China compliance label identifies domestic basemap services, not a compliance determination for your application. Before public display, check service terms and [attribution](https://l7.antv.vision/documentation/map/index.md#attribution) and confirm any map review and approval-number requirements under the [Regulations on Map Management](https://www.moj.gov.cn/pub/sfbgw/zcjd/201512/t20151214_390098.html).

Install `maplibre-gl` to try this with a public demo style. No key is required:

```typescript
import { Map } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({ container, style: 'https://demotiles.maplibre.org/style.json' }),
});
await map.ready;
```

The factory receives L7's container and can return a Promise. For an already mounted SDK map, use `new Map({ map: existingMap })`; L7 uses its container.

Read `map.instance` after `await map.ready` to access the SDK instance. The app manages SDK credentials, attribution, styles, gestures and lifecycle. To remove both maps, call `map.destroy()` first, then the SDK's teardown method. Match data coordinates to the SDK before overlaying layers.

## Custom CameraProvider

Keep L7 synchronized with a camera managed by your application. Use this for a custom renderer or view controller when you already have a camera and do not need an SDK adapter.

**Minimal example**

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
await customMap.ready;
```

**Configuration**

Pass the provider object as `map` and supply a separate L7 `container`.

| Option | Type | Default | Usage and notes |
| --- | --- | --- | --- |
| `getCameraState` | `() => CameraState` | - | Required. Returns the current camera state. |
| `onCameraChange` | `(callback: (state: CameraState) => void) => void` | - | Required. Subscribe to camera changes. |
| `offCameraChange` | `(callback: (state: CameraState) => void) => void` | - | Required. Unsubscribe the same callback. |
| `setCameraState` | `(patch: Partial<CameraState>) => void` | - | Optional. Required for L7 setters and built-in camera buttons. Notify listeners after writing. |
| `createViewport` | `NonNullable<CameraProvider['createViewport']>` | - | Optional. Receives `(width, height, dpr)`, with width and height in physical pixels. Returns a viewport with projection methods, `zoom`, `viewProjectionMatrix`, `centerWorld`, and `unitsPerMeter`. Omit it to use L7's default Web Mercator viewport. |
| `getCanvas` | `() => HTMLCanvasElement \| undefined` | - | Optional. Supplies a readable basemap canvas for PNG export. |
| `destroy` | `() => void` | - | Optional. Dispose a caller-owned provider in your app; L7 does not call this hook for a provider passed to `Map`. |

The app owns the provider. Notify subscribed listeners whenever the camera changes. See [Map](https://l7.antv.vision/documentation/map/index.md#getcamera) for the camera fields.

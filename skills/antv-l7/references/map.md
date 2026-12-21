# Map

## Standalone artifact

When there is no app to edit, use [the HTML starter](../assets/map.html). Place the matching L7 3.x `dist/l7.min.js` next to it and replace the sample data, view, and layers. The starter renders with only the local bundle; if the map fetches separate local data or tiles, serve the directory over local HTTP instead of opening it as a file. Do not claim external tiles or an SDK will work offline.

## In an application

Use the installed 3.x `@antv/l7` package, or follow the quick start for a new project. Mount a browser element with nonzero dimensions, such as `<div id="map" style="height: 400px"></div>`. This example uses WebGL 2 and no network assets.

```typescript
import { Map } from '@antv/l7';

const center: [number, number] = [120.148, 30.249];
const map = new Map({
  container: 'map',
  map: { type: 'none', center, zoom: 12 },
});
await map.ready;
```

Create `Map` after the container mounts. Reuse the instance when data changes and call `map.destroy()` on unmount. The app manages the lifetime of any external SDK map; destroy L7 first. Read `map.instance` after readiness to access that SDK map.

Show credit lines on built-in views with `attribution: { entries: [{ label, url? }], position?, offsetX?, offsetY?, collapsible? }`. Entries render as given; the control collapses to an info icon unless `collapsible: false`. External basemap SDKs render their own attribution.

## Camera and export

- Await `map.ready` before camera operations. For one point use `setCenter([lng, lat])` and `setZoom(zoom)`; for an extent use `fitBounds([[west, south], [east, north]], { padding: 24 })`. Cartesian bounds use XY pairs.
- Read `getCamera()` or pass a partial state to `setCamera({ longitude, latitude, zoom, bearing, pitch })`. `project` and `unproject` use container-relative CSS pixels and may return `null`.
- Built-in geographic views support `setProjection('mercator' | 'globe')` and animated `flyTo`. Use `subscribeView` to observe camera and viewport changes and call its returned function to unsubscribe. For built-in gestures, `suspendGestures()` returns the function that releases the pause.
- `await map.exportImage()` returns a PNG Blob containing the L7 layers and any readable basemap canvas. Wait for tiles and imagery. DOM controls, popups, and HTML legends are not included; capture the page or compose those separately when the requested image needs them.

Sources: [Quick start](https://l7.antv.vision/documentation/quickstart/index.md), [Map API](https://l7.antv.vision/documentation/map/index.md), [React and Vue](https://l7.antv.vision/documentation/frameworks/index.md).

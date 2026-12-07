# Map setup

## Choose the view

| Need | `Map` option `map` |
| --- | --- |
| Render geographic layers without a basemap | `{ type: 'none', center: [lng, lat], zoom }`. Omitting `map` also selects `none`. |
| Render a floor plan or local XY data | `{ type: 'simple', center: [x, y], zoom }`. Y points up. Convert image coordinates with `y = imageHeight - imageY` when needed. |
| Render global routes or distributions on a sphere | `{ type: 'globe', center: [lng, lat], zoom }`. Check that the layer supports the projection. |
| Use a third-party basemap | `(container) => sdkMap` or an async factory returning the SDK map. For an already mounted SDK map, use `new Map({ map: existingMap })` and L7 obtains its container. |

Set `wrapLongitude: false` on `none` for a fixed world extent. Split cross-dateline geometries when using that option. [Built-in views](https://l7.antv.vision/documentation/basemaps/)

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

The application manages SDK credentials, attribution, and lifecycle. Access the SDK instance via `map.instance` after `await map.ready` if needed. When removing both maps, call `map.destroy()` first, then the SDK's teardown method. [Basemap providers](https://l7.antv.vision/documentation/basemaps/providers/)

## Camera and framework lifecycle

- Use `map.setCenter([lng, lat])` or `map.setCamera({ longitude, latitude, zoom, bearing, pitch })`. Pass `[[west, south], [east, north]]` and optional CSS-pixel `{ padding }` to `map.fitBounds`. In `simple`, use the corresponding XY pairs.
- `map.project()` and `map.unproject()` use CSS pixels relative to the container. Handle `null`, for example when projecting a point behind the globe or unprojecting a pixel outside it.
- In React or Vue, initialize in a mounted effect or lifecycle hook, reuse the map while data changes, and clean up on unmount. Guard async work against unmount or effect restart, including React Strict Mode. [React and Vue examples](https://l7.antv.vision/documentation/frameworks/)
- For image export, wait for the basemap and tiles to load, then call `await map.exportImage()` for a PNG `Blob` of the basemap and visible L7 layers. Mapbox GL needs `preserveDrawingBuffer`, and external canvas contents must be readable. DOM controls and popups are outside the rendered canvas. [Map API](https://l7.antv.vision/api/map/)

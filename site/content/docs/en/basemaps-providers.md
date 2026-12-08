# Basemap providers

L7 draws application layers above the basemap and follows its center, zoom, bearing, and pitch. Your application manages the basemap style, credentials, and SDK lifecycle.

## MapLibre GL

Run `npm install maplibre-gl`. In the [quick start](/documentation/quickstart/) container, replace `new Map(…)` with the code below. The factory receives the HTML container from L7 and returns an SDK instance.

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
```

A MapLibre style includes tile sources, style layers, and labels. For an offline or internal basemap, configure your own XYZ tiles as an SDK `raster` source. To overlay tiles as application data, use an L7 [tile layer](/documentation/layers/imagery/).

## Mapbox GL, Tianditu, and AMap

| Service | Setup |
| --- | --- |
| Mapbox GL JS | Install `mapbox-gl` and import its CSS. Use its `Map` constructor in the factory above and pass your `accessToken` and `style`. |
| Tianditu | Use the MapLibre factory above and set `style` to `tdtStyle(token, 'vector')`. Import `tdtStyle` from `@antv/l7`. The `vector`, `image`, and `terrain` presets each include their labels. |
| AMap | Follow the SDK’s loading and credential setup. Use an async factory such as `async (container) => { const AMap = await loadAMap(); return new AMap.Map(container, options); }`, with `loadAMap` supplied by your app. Configure the SDK’s 3D mode for tilted views. |

AMap uses GCJ-02. Check the coordinate system of your data before overlaying it in China. For an equivalent view, the AMap SDK reports a zoom level one higher than L7, so SDK `zoom: 12` corresponds to `map.getZoom() === 11`.

### Mapbox GL JS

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
```

### Tianditu

Replace `style` in the MapLibre factory above.

```javascript
import { tdtStyle } from '@antv/l7';

const style = tdtStyle('YOUR_TIANDITU_KEY', 'vector');
```

### AMap

This example assumes the AMap SDK is already loaded and available on `window.AMap`.

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: (container) => new window.AMap.Map(container, {
    center: [120.148, 30.249], zoom: 12, viewMode: '3D',
  }),
});
```

## Baidu, Tencent, and Google Maps

Load the SDK with your browser key, then return an initialized map from the factory. Use the basemap’s coordinate system for overlay data.

| Service | Initialization | Layer coordinates | L7 zoom |
| --- | --- | --- | --- |
| Baidu Maps WebGL | Create `new BMapGL.Map(container)`, then call `centerAndZoom(new BMapGL.Point(lng, lat), zoom)`. See [Beijing’s Central Axis](/examples/baidu-basic/). | BD-09 | SDK zoom minus 1.75 |
| Tencent Maps JavaScript API GL | Use `new TMap.Map(container, { center: new TMap.LatLng(lat, lng), zoom })`. See [West Lake’s causeways](/examples/tencent-basic/). | GCJ-02 | SDK zoom minus 1 |
| Google Maps JavaScript API | Use `new google.maps.Map(container, { center: { lat, lng }, zoom })`. See [Golden Gate](/examples/google-maps-basic/). | Follow the basemap coordinates. The example uses WGS84. | SDK zoom minus 1 |

Bearing and pitch depend on the SDK’s rendering mode. The Google example uses top-down satellite imagery, and L7 layers follow the basemap’s zoom animation.

## Reuse an existing basemap

If your SDK map is already mounted, use `new Map({ map: existingMap })`. L7 gets its container from the instance. With a factory, use `map.instance` after `map.ready` resolves to access the SDK map. When removing both maps, call `map.destroy()` first and then use the SDK’s teardown method. If the basemap should stay on the page, only destroy the L7 overlay.

```javascript
const map = new Map({ map: existingMap });
await map.ready;
```

See the [Map API](/api/map/) and [camera guide](/documentation/basemaps/camera/) for camera methods.

For a runnable tile style, see the [XYZ raster basemap example](/examples/xyz/).

# Quick start

Use L7 to plot West Lake on a map.

## Install L7

In a browser project with an npm-based bundler such as Vite, install L7 3.0:

```sh
npm install @antv/l7@^3
```

Put the JavaScript snippets below in the same entry module. This example uses L7's built-in view and needs no basemap SDK or key.

## Prepare the container

Add an HTML element for the map and give it a height.

```html
<div id="map" style="height: 400px; background: #edf4f7"></div>
```

## Prepare the data

Represent West Lake as a GeoJSON `Point` in `[longitude, latitude]` order. Put it in a `FeatureCollection` to pass it to a point layer. See [GeoJSON and tabular data](https://l7.antv.vision/documentation/data/geojson/index.md) for other geometries.

```javascript
const coordinates = [120.148, 30.249];
const places = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates },
    properties: { name: 'West Lake' },
  }],
};
```

## Create the basemap view

Once the container is mounted, create a `Map` in a JavaScript module. This example uses the built-in `none` view, centered on West Lake. To add streets and labels, see [how to connect a basemap SDK](https://l7.antv.vision/documentation/basemaps/index.md#connect-or-reuse-an-sdk-map).

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: coordinates, zoom: 12 },
});
```

## Add a layer

Pass `places` to a `point` layer. Each layer needs a unique `id`. When the layer is added, a blue dot appears in the center of the map.

```javascript
await map.addLayer({
  id: 'places',
  type: 'point',
  data: places,
  radius: 10,
  fill: '#1677ff',
});
```

[Load the model extension](https://l7.antv.vision/documentation/data/index.md#optional-file-loaders) before adding any `model` layer, including an in-memory mesh. `cog`, `terrain`, and `point-cloud` need their loaders only for file URLs. If you load `l7.min.js` through a `<script>` tag, add the corresponding UMD file.

## Without a bundler

Without an npm toolchain (e.g. demos or classrooms), load the UMD build with a `<script>` tag and replace `import { Map } from '@antv/l7'` above with `const { Map } = L7`:

```html
<script src="https://unpkg.com/@antv/l7@3.0.0-rc.1/dist/l7.min.js"></script>
```

jsdelivr works too: `https://cdn.jsdelivr.net/npm/@antv/l7@3.0.0-rc.1/dist/l7.min.js`. Use the latest 3.x version from npm. File parsers such as `model` need their corresponding `l7-loaders-*.min.js`.

# Quick start

Use L7 to plot West Lake on a map.

## Prepare the container

Add an HTML element for the map and give it a height.

```html
<div id="map" style="height: 400px; background: #edf4f7"></div>
```

## Prepare the data

Represent West Lake as a GeoJSON `Point` in `[longitude, latitude]` order. Put it in a `FeatureCollection` to pass it to a point layer. See [GeoJSON and tabular data](/documentation/data/) for other geometries.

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

Once the container is mounted, create a `Map` in a JavaScript module. This example uses the built-in `none` view, centered on West Lake. To add streets and labels, see [basemap providers](/documentation/basemaps/providers/).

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

To add a `cog`, `terrain`, `model`, or `point-cloud` layer from a file URL, [enable the matching loader](/documentation/data/formats/). The standalone UMD build (`l7.min.js`) does not include these loaders. If you load only the UMD bundle through a `<script>` tag, pass decoded data to these layers instead.

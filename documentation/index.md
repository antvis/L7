# Introduction to L7

L7 is AntV’s geospatial visualization engine for the web. Use it to plot places, routes, and regions in the browser, or overlay satellite imagery, terrain, and 3D data.

- [**Quick start** Create a map and draw your first point layer.](https://l7.antv.vision/documentation/quickstart/index.md)
- [**Map** Configure the map and control its camera.](https://l7.antv.vision/documentation/map/index.md)
- [**Connect a basemap** Overlay data on MapLibre, AMap, Tianditu, Baidu, Tencent, or Google Maps.](https://l7.antv.vision/documentation/basemaps/index.md)
- [**Prepare data** Convert longitude and latitude columns to GeoJSON.](https://l7.antv.vision/documentation/data/geojson/index.md)
- [**Analyze spatial data** Measure, clip, and summarize GeoJSON before rendering it.](https://l7.antv.vision/documentation/analysis/index.md)
- [**Choose a layer** Find the layer types and the formats they accept.](https://l7.antv.vision/documentation/layers/index.md)

## Architecture

Your application uses `Map` to bring together layers, data, and map components. L7 renders with luma.gl and can synchronize its camera with an optional third-party basemap.

<!-- l7-architecture -->

## What goes into an L7 map

| Concept | Purpose | Example |
| --- | --- | --- |
| `Map` | Connects a canvas, camera, and interactions to an HTML container | Center the view on Hangzhou at street level |
| Basemap | Provides geographic context such as roads, boundaries, and labels | Load a style in MapLibre, or use a view built into L7 |
| Layer | Takes a dataset and decides how to draw it | Plot stations as points, routes as lines, and districts as filled areas |
| Component | Adds controls or information above the layers | Zoom buttons, scale bars, and a popup when a user clicks a point |

To map bus stops, put their coordinates and names in [GeoJSON](https://l7.antv.vision/documentation/data/geojson/index.md) and draw them with a [point layer](https://l7.antv.vision/documentation/layers/configuration/index.md#point). When a user clicks a stop, a [picking callback](https://l7.antv.vision/documentation/advanced/picking/index.md) returns its name so you can show it in a [popup](https://l7.antv.vision/documentation/components/configuration/index.md#popup).

For example, load a bus stop file on an existing map.

```javascript
await map.addLayer({ id: 'bus-stops', type: 'point', data: '/bus-stops.geojson' });
```

For an existing project, see the [2.x migration guide](https://l7.antv.vision/documentation/migration/index.md).

## `version`

`version: string` is the version of the loaded `@antv/l7` package. Include it when reporting a reproducible issue.

```typescript
import { version } from '@antv/l7';
console.log(version);
```

> These docs cover `Map` and configuration-based layers in L7 3.0.

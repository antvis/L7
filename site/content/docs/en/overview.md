# Introduction to L7

L7 is AntV’s geospatial visualization engine for the web. Use it to plot places, routes, and regions in the browser, or overlay satellite imagery, terrain, and 3D data.

- [**Quick start** Create a map and draw your first point layer.](/documentation/quickstart/)
- [**Prepare data** Convert longitude and latitude columns to GeoJSON.](/documentation/data/)
- [**Connect a basemap** Overlay data on MapLibre, AMap, Tianditu, Baidu, Tencent, or Google Maps.](/documentation/basemaps/providers/)
- [**Choose a layer** Find the layer types and the formats they accept.](/documentation/layers/)

## What goes into an L7 map

| Concept | Purpose | Example |
| --- | --- | --- |
| `Map` | Connects a canvas, camera, and interactions to an HTML container | Center the view on Hangzhou at street level |
| Basemap | Provides geographic context such as roads, boundaries, and labels | Load a style in MapLibre, or use a view built into L7 |
| Layer | Takes a dataset and decides how to draw it | Plot stations as points, routes as lines, and districts as filled areas |
| Component | Adds controls or information above the layers | Zoom buttons, scale bars, and a popup when a user clicks a point |

To map bus stops, put their coordinates and names in [GeoJSON](/documentation/data/) and draw them with a [point layer](/documentation/layers/vector/). When a user clicks a stop, a [picking callback](/documentation/advanced/picking/) returns its name so you can show it in a [popup](/documentation/components/). You can add a basemap later.

For example, load a bus stop file on an existing map.

```javascript
await map.addLayer({ id: 'bus-stops', type: 'point', data: '/bus-stops.geojson' });
```

For an existing project, see the [2.x migration guide](/documentation/migration/). Look up types, methods, and options in the [API reference](/api/).

> These docs cover `Map` and configuration-based layers in L7 3.0.

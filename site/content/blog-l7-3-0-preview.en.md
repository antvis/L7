# L7 3.0 is coming: Why we rebuilt it and what we kept

From multiple packages and chained calls to an API centered on `Map`: what we learned from L7 2.x and how 3.0 approaches basemap compliance, open-source collaboration, and migration.

AntV went open source in 2017. G2, G6, and L7 emerged as its tools for statistical charts, relationship graphs, and geospatial data. The original problem for L7 still stands: when location is part of the data, how do you put it back on a map that people can explore? The question we have to answer again is where L7 fits now that teams have so many ways to build maps.

## What AntV has been exploring with AI

AntV started by building visualization components for front-end developers. We're also exploring how AI assistants can help analyze data and turn the results into charts that people can inspect and interact with. That work spans four areas:

- **Website Q&A, example generation, and discoverability.** AntV has explored AI-assisted answers and code generation on its sites, alongside search and generative discovery improvements (SEO and GEO) and `llms.txt` indexes to help assistants find official APIs and examples.
- **Visualization and analysis for data assistants.** [GPT-Vis](https://gpt-vis.antv.vision/) presents visualizations in AI conversations, while [AVA](https://ava.antv.vision/zh/) provides analysis and visualization building blocks for data assistants.
- **Tools that agents can use.** A visualization MCP service lets assistants call charting tools. Visualization skills capture reusable guidance for choosing a chart, using a library, and checking the result.
- **A real desktop analysis workflow.** The open-source [Sive](https://sive.antv.vision/) desktop app brings AI and existing visualization technology together so people can bring in data, ask questions, and inspect the results.

For L7, that raises a practical question: can both a developer and an assistant find the right version of the API in the same docs and produce map code that a team can review and maintain?

## Why we didn't just add more features to 2.x

In the [public discussion about 3.0](https://github.com/antvis/L7/issues/2927), we compared npm downloads for G2, G6, and L7. G2 and G6 rise markedly toward the end of the chart, while L7 fluctuates in a lower range without the same growth. Downloads are not a user count, and the chart doesn't explain what caused the difference.

<figure class="blog-chart">
  <img src="/l7-npm-download-trend.png" width="2560" height="900" loading="lazy" alt="AntV npm downloads from 2022 to 2026: G2 (blue) and G6 (orange) rise markedly toward the end, while L7 (green) fluctuates in a lower range.">
  <figcaption>npm download trends for G2, G6, and L7. Source: <a href="https://github.com/antvis/L7/issues/2927">GitHub #2927</a> · <a href="/l7-npm-download-trend.png">View full-size image</a></figcaption>
</figure>

The engineering problems were easier to see: releases were too far apart, even a simple map required knowing which package held each feature, and splitting the library did not deliver a corresponding reduction in bundle size. Some core code had also become hard to change. An earlier 3.0 preview never reached a stable release, and the problems remained.

Chaining made layer styles pleasant to read. But when the same layer has to come from a file and then be edited by a UI or an AI assistant, a sequence like `.source().size().color()` is harder to inspect, save, or update in part than an object. The interface between the application and the engine had to change.

## Five principles for L7 3.0

1. **Use one npm package for common features.** Create a map and add its layers and components from `@antv/l7`. Loaders for COG, 3D models, and point clouds are available through optional imports from the same package, so apps don't pay for dependencies they don't use.
2. **Build on the open-source ecosystem and focus on geospatial visualization.** L7 3.0 uses luma.gl for WebGL 2 resources instead of using AntV G as its rendering foundation. It works with existing basemap SDKs: the app manages styles, credentials, and lifecycle, and L7 follows the basemap's camera and draws data layers. It also has built-in views for apps without a basemap service.
3. **Make the API, docs, and examples accessible to AI assistants.** Configuration objects make data and styles explicit. Searchable docs, an [llms.txt](/llms.txt) index, and an [Agent Skill](/documentation/skill/) help assistants avoid mixing 2.x and 3.x APIs. Developers still have to validate the coordinates and application behavior.
4. **Prioritize requirements for maps in China.** Design for integrations with services such as AMap and Tianditu from the start, so their backgrounds and labels can sit below application layers. Apps still need to check coordinate systems, provider terms, and attribution. L7 offers the integration, not a guarantee of compliance. See [basemap providers](/documentation/basemaps/).
5. **Don't carry over 2.x API compatibility.** Maintaining the old `Scene` and chained calls would mean keeping two sets of concepts for users to learn and for maintainers to test. L7 3.0 adopts `Map` and layer configuration as its API, at the cost of an explicit migration.

## From Scene to Map: a different way to put a map together

`Map` is the application's entry point. The **basemap** supplies the spatial reference and background. **Data** describes the features. **Layers** determine how to draw them and how they respond to interaction. **Components** are controls, scale bars, popups, and similar UI. This example uses the site's earthquake data, maps magnitude to point radius, and updates the same layer's color by ID:

```typescript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [-151, 62], zoom: 3.5 },
});

await map.addLayer({
  id: 'earthquakes',
  type: 'point',
  data: '/example-data/earthquakes.geojson',
  radius: {
    field: 'magnitude',
    scale: { type: 'sqrt', domain: [0, 7], range: [2, 14], clamp: true },
  },
  fill: '#1677ff',
});

await map.updateLayer('earthquakes', { fill: '#ea580c' });
```

One object shows the data, style, and layer type. Changing the color doesn't require rewriting setup code. A JSON-compatible [`LayerSpec`](/documentation/advanced/layer-spec/) lets you save or share a layer, while runtime logic such as click handlers stays in application code.

Existing apps don't need to upgrade in place to try the preview. Pick one map, migrate its basemap, a single layer, and one click interaction, then check coordinates, styles, and layer order. The [migration guide](/documentation/migration/) shows the old and new APIs side by side.

## What we want to learn before the stable release

The discussion raised a direct question: if a project already uses ArcGIS, Cesium, OpenLayers, or ECharts, why does it need L7? We don't intend to replace a full GIS platform or ask every simple map chart to switch engines. We want to test a more specific use case: can a team with an existing basemap spend less time integrating spatial data, turn it into an interactive map, and use it alongside statistical charts?

Community members also asked for spatial analysis and statistical queries. The L7 3.0 [spatial analysis API](/documentation/analysis/) supports GeoJSON measurements, clipping, spatial joins, and summaries by area. Where broader statistical queries belong depends on the application and its data service.

As of December 11, 2026, an Alpha is available on [GitHub Releases](https://github.com/antvis/L7/releases). The stable release is planned for the end of December 2026; check Releases for the actual status. Pick a map close to your use case from the [quick start](/documentation/quickstart/) or the [runnable examples](/examples/). Then tell us in [#2927](https://github.com/antvis/L7/issues/2927): what do you use today, what's the hardest part to integrate, and what would make L7 worth trying?

## Lunar New Year event: Help build L7 3.0

Join with a contribution before Lunar New Year. **Submit a pull request** for code, docs, examples, or tests; **share a reusable map example**; or **adopt L7 3.0 in a real project**, including by migrating from an older version. Your project doesn't have to be open source or fully rolled out.

Register in the [event thread, #2955](https://github.com/antvis/L7/issues/2955), by **January 30, 2027, at 23:59 Beijing time (UTC+8)**. Include the type of contribution, a link or proof of the work, and a short description. AntV has merchandise for contributions, and anyone with at least one qualifying contribution gets one entry in a draw for a Redmi Band 3. See the event thread for the full rules and updates.

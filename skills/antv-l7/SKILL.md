---
name: antv-l7
description: >-
  Build and debug interactive maps, draw and edit GeoJSON features, expose map tools with WebMCP, or analyze GeoJSON with AntV L7 3.x.
  Use when the task calls for L7, or when the user needs an interactive
  geographic map and has not chosen another engine.
---

# AntV L7 3.x

## Workflow

For measurements, spatial queries, or data transformations, read [Spatial analysis](references/analysis.md) first. Return GeoJSON or metrics when that is the requested output; only use the map workflow below when visualization is needed.

1. Decide the output: a map the user can open, a rendered image, or a change to an existing app. For a standalone map, use the [HTML starter](assets/map.html). Preserve an existing project setup and L7 version unless the user requests a change.
2. Identify the data format, geometry, coordinate system, and comparison the map needs to show. Choose a view and a layer from the references below. Use real data supplied by the user or an identified source; label synthetic data.
3. Use the public L7 3.x configuration API. Check the project's installed declarations for version-specific availability. Frame the data, then add a legend, labels, or interaction when useful.
4. Open the map, check that the intended features render in the right place, and exercise the main interaction. Deliver the runnable map or image, not only a snippet, unless the user asked for code. Disclose missing assets, credentials, or unverified behavior.

## Bundled references

Read only the chapters relevant to the task. Each chapter links to its source documentation for detailed defaults and provider-specific options. In the L7 checkout use `site/content/docs/{en,zh}/`; otherwise consult the [bilingual Markdown index](https://l7.antv.vision/llms.txt) only when the bundled material is insufficient. For quick lookup, the site's API reference (Map, layer, and component configuration tables) starts at [l7.antv.vision/documentation/advanced/api](https://l7.antv.vision/documentation/advanced/api/).

| Chapter | Use it for |
| --- | --- |
| [Map](references/map.md) | Standalone HTML, app setup, lifecycle, camera, PNG export |
| [Basemaps](references/basemaps.md) | Mercator, local XY, globe, or an external provider |
| [Data](references/data.md) | GeoJSON, CSV, tiles, images, file formats, loader dependencies |
| [Spatial analysis](references/analysis.md) | Operator selection, GeoJSON outputs, and displaying analysis results |
| [Layers](references/layers.md) | Choose layer types, including S2 cells, update layers, and map data to styles |
| [Components](references/components.md) | Controls, scale bars, popups, draggable markers, and the drawing editor |
| [Advanced usage](references/advanced.md) | Picking, tooltips, selection, serializable layers, and WebMCP |
| [Migration and troubleshooting](references/troubleshooting.md) | Blank or misaligned maps, loading errors, and 2.x migration |

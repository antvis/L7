# Building a compliant map in China: four paths from basemap to data

Basemaps, boundary data, coordinate systems, and map review — "map compliance" in China breaks down into four things you can check one by one. Each comes with an L7 3.0 approach and runnable code, so even a first-timer can produce a map that stands up to review.

Start with a familiar scene. Product says: "Plot our 300 stores on a map, launch next week." You install a map library, paste some code, and the points show up — demo done in half a day. Then at the launch review, the first question isn't technical at all: is this map compliant?

Map compliance in China isn't guesswork. It's a set of concrete items you can check one by one. This article takes them apart and tells you how to verify and fix each one. All code targets L7 3.0 — paste it, swap in your key, and it runs.

## Three ways maps go wrong

Before the "how", look at what "wrong" looks like. These three scenes cover most compliance problems:

**Points drift by a few hundred meters.** Your data comes from GPS (WGS-84), but the basemap is AMap (GCJ-02). The two systems differ by hundreds of meters, so every store lands across the street or across the river. It's not a bug — the coordinate systems never matched. This is the most common beginner trap.

**The national map is missing pieces.** Boundary files grabbed from international sources (Natural Earth, for example) often lack the complete depiction of Taiwan, southern Tibet, or Aksai Chin, and the South China Sea islands may be absent. Once published, that stops being a technical issue.

**The basemap itself isn't compliant.** Using an unapproved foreign basemap service, or pasting someone else's map review number onto your own thematic map. Before launch you must confirm licensing and review requirements — no library can do this for you.

Three scenes, three items: basemap, data, coordinate system. Each gets its own section below — plus a fourth path that skips the basemap entirely.

## Path one: stand on a compliant basemap

The most direct option: use a basemap from a licensed domestic provider. AMap, Tianditu, and Baidu Maps are the major internet map services; the basemap's own review and licensing are handled by the provider, and you use it under their terms.

AMap as an example — load the JS API with the official loader and hand the instance to L7:

```javascript
import { Map } from '@antv/l7';
import AMapLoader from '@amap/amap-jsapi-loader';

// Keys applied after 2021-12-02 also need a security code. See AMap's docs.
window._AMapSecurityConfig = { securityJsCode: 'YOUR_SECURITY_CODE' };

const AMap = await AMapLoader.load({ key: 'YOUR_AMAP_KEY', version: '2.0' });

const map = new Map({
  container: 'map',
  map: (container) => new AMap.Map(container, {
    center: [116.397, 39.909], zoom: 5, viewMode: '3D',
  }),
});
await map.ready;
```

Prefer a public service? Tianditu is run under the Ministry of Natural Resources. L7 3.0 ships a built-in `tdtStyle` that plugs into MapLibre for vector, imagery, or terrain basemaps:

```javascript
import { Map, tdtStyle } from '@antv/l7';
import { Map as MapLibreMap } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new Map({
  container: 'map',
  map: (container) => new MapLibreMap({
    container,
    style: tdtStyle('YOUR_TIANDITU_KEY', 'vector'),
    center: [105, 34], zoom: 4,
  }),
});
await map.ready;
```

One caveat: a compliant basemap doesn't make your map compliant. A thematic map that overlays business data may still need its own review and review number under the Regulations on Map Management, depending on how it's published. L7 provides the integration; the compliance judgment stays with you.

## Path two: use official boundary data

The basemap covers the canvas, but your business data may include administrative boundaries — coloring by province, aggregating by city, all of it needs boundary GeoJSON.

The easiest mistake is grabbing any downloadable GeoJSON. To judge whether a boundary file is usable, check four things: traceable provenance, a clear version, a documented coordinate reference system, and a license that permits your use. A free download does not imply permission to redistribute.

The safer route is official channels:

- The Ministry of Natural Resources' [Standard Map Service](https://bzdt.ch.mnr.gov.cn/) provides standard maps for checking how national and province boundaries, Taiwan Island, and the South China Sea islands are depicted. Note that a standard map's review number doesn't automatically apply to your edited thematic map.
- The L7 docs' [China administrative boundary GeoJSON guide](/documentation/data/china-administrative-geojson/) documents the Tianditu administrative division service download path and a pre-publication checklist, and the [361 city coordinates](/documentation/data/china-city-coordinates/) cover 333 prefecture-level areas, four municipalities, Hong Kong, Macao, and 22 cities and counties in Taiwan — so you don't have to hunt for coordinates yourself.

Once you have the boundaries, adding a layer is routine:

```javascript
await map.addLayer({
  id: 'provinces',
  type: 'polygon',
  data: '/data/province-boundaries.geojson',
  fill: '#e9edf2',
  stroke: '#72859a',
  strokeWidth: 1,
});
```

## Path three: align the coordinate systems

This one is purely technical, but it has the highest failure rate. Major domestic basemaps use different coordinate systems, and the L7 docs state each provider's system and zoom offset on its configuration page:

| Basemap | Coordinate system | L7 zoom |
| --- | --- | --- |
| AMap | GCJ-02 | SDK zoom minus 1 |
| Baidu Maps | BD-09 | SDK zoom minus 1.75 |
| Tencent Maps | GCJ-02 | SDK zoom minus 1 |
| Tianditu / built-in views | WGS-84 | Same as SDK |

The rule is simple: **overlay data must match the basemap's coordinate system**. Raw GPS data is WGS-84 — convert to GCJ-02 before overlaying on AMap, or to BD-09 for Baidu. Conversion libraries are everywhere, but don't reverse the direction — a reversed conversion drifts just the same and is harder to diagnose.

A quick self-check: plot a landmark you know (Tiananmen, say) and see whether it lands where it belongs. If it drifts, check the coordinate system first, everything else second.

## Path four: skip the basemap, use the built-in view

If your map only needs the data to speak — GDP by province, store density — you can skip the basemap SDK entirely. L7 3.0 ships a built-in Web Mercator view; pair it with compliant boundary data and you have a complete thematic map:

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [105, 34], zoom: 4 },
});

await map.addLayer({
  id: 'provinces',
  type: 'polygon',
  data: '/data/province-boundaries.geojson',
  fill: '#e9edf2',
  stroke: '#72859a',
  strokeWidth: 1,
});
```

`type: 'none'` means no third-party basemap service, so no basemap licensing question; what you publish is the data itself, and its compliance is covered by path two. For intranet deployments, offline environments, or teams that simply don't want another map service, this path fits well.

## Why this is a 3.0 advantage

Put the four paths next to the ecosystem: most visualization libraries leave "China compliance" entirely to the user — wire up your own basemap, find your own boundaries, dig coordinate systems out of docs. None of that is impossible; it just gets re-learned on every project.

L7 3.0 makes them defaults: AMap, Tianditu, Baidu, and Tencent integrations are documented officially, each with its coordinate system and zoom offset; `tdtStyle` ships in the main package; the China administrative boundary data and city coordinates have dedicated doc pages with provenance, licenses, and checklists; and the Agent Skill for AI assistants carries the same conventions. Every code sample in the docs runs on a compliant path by default.

## Four checks before launch

To close, the whole article as a checklist:

1. **Basemap**: a licensed domestic provider, or the basemap-free built-in view; required attribution retained.
2. **Data**: boundaries from traceable official sources; a whole-country map fully depicts Taiwan, southern Tibet, and the South China Sea islands; re-checked after simplifying or cropping.
3. **Coordinates**: overlay data matches the basemap's system; a known landmark lands correctly.
4. **Review**: confirm whether your thematic map requires review; if so, review before release, display the review number as required, and never reuse the basemap's number.

Compliance isn't a gate before release — it's a series of choices made while drawing the map. Pick the right basemap, use the right data, align the coordinates, and the map stands up to scrutiny. What L7 3.0 does is make every step documented and copy-pasteable — the judgment is yours.

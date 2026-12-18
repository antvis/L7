# Mapping Ancient China's Dynasties with L7 3.0

Explore historical territories from the Warring States through the Republic of China era, with 17 representative snapshots or 230 detailed phases.

## One map, seventeen moments

The map opens on the Warring States in 403 BCE. Switch to the Three Kingdoms to see Wei, Shu Han, and Wu, or to the Southern Song to compare its territory with Jin, Western Xia, and Dali. Each button represents a selected year, not a boundary that stayed fixed throughout the period. Turn on **Include events** to play the changes within each period, read the original Chinese summaries, or move the slider to a specific phase.

## 1. Prepare one GeoJSON snapshot per period

The source files in `data/atlas` describe snapshots by feature ID, and the outline may live in a different file. The export resolves those references, keeps the main polities, rivals, and protectorates, and tags each feature with its `snapshot`. It keeps three fields the map needs: `title` for labels and picking, `role` for color, and `anchor` for label placement. L7 only sees standard GeoJSON, not the upstream snapshot format.

## 2. Draw territories without a basemap SDK

L7 3.0's [built-in map view](/documentation/basemaps/) provides Web Mercator projection, pan, and zoom with `type: 'none'`. It needs neither a basemap SDK nor an API key. The preview anchors the hillshade to geographic bounds with a `bitmap` layer, then overlays historical territories. Both layers use the same camera. A single polygon layer gets its colors from `role`:

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [105, 36], zoom: 3.2 },
  tooltip: ({ layer, properties }) =>
    layer.id === 'territories' ? properties?.title : null,
});

const colors = { main: '#bb583d', rival: '#497b73', protectorate: '#bd8d42' };
await map.addLayer({
  id: 'territories',
  type: 'polygon',
  data: { type: 'FeatureCollection', features: [] },
  fill: ({ properties }) => colors[properties.role],
  stroke: '#fffaf5',
  strokeWidth: 1,
  pickable: true,
});
```

## 3. Change the period, keep the camera

Timeline clicks and playback call the same snapshot function. `setData` updates the polygon and label layers while the `Map` instance, terrain, and camera stay put. Try zooming in near the Yangtze and switching from the Three Kingdoms to the Western Jin: the map doesn't jump back to the overview. The representative snapshots load first; phase data loads per period on demand. Playback speed changes the wait between snapshots, and the next update is scheduled after the current one finishes.

```javascript
const atlas = await (await fetch('/atlas-data/territories.geojson')).json();

function showSnapshot(snapshot) {
  return map.setData('territories', {
    type: 'FeatureCollection',
    features: atlas.features.filter(({ properties }) => properties.snapshot === snapshot),
  });
}

await showSnapshot('s_zhanguo_a'); // 403 BCE
```

## 4. Show names with labels and picking

Rivers, lakes, and mountain names are separate from the hillshade. L7 draws the rivers as lines, the lakes as polygons, and the names as text. The map filters dated water features for the active phase, so it does not show several historical courses of the lower Yellow River at once.

The preview turns each `anchor` into a point for a `text` layer. `text: { field: 'title' }` reads the name, and `collision: true` hides overlapping labels where space is tight. For a small or unlabeled territory, zoom in or hover over the polygon. L7's [feature picking](/documentation/advanced/picking/) passes the hit feature's properties to `tooltip`, so the application doesn't need to convert the pointer position or run its own point-in-polygon test.

## Sources and licenses

The territories come from [Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map/tree/f51e3ff7863cef9a9e58cbd2e6f97390082f3f0a/data/atlas), whose polity outlines draw on [historical-basemaps](https://github.com/aourednik/historical-basemaps). The territory GeoJSON, hillshade, and cover image are provided separately under [GPL-3.0](/atlas-data/LICENSE.txt). L7 and the example code remain MIT-licensed. No prefecture-level data restricted by CHGIS or Hartwell terms is included or displayed. Land outlines are from Natural Earth. See the [attribution and export notes](/atlas-data/NOTICE.md).

Historical boundaries are schematic reconstructions, not surveyed borders or depictions of modern national boundaries.

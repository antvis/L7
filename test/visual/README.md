# Visual regression tests

`screenshot.test.ts` visits every registered case in `fixture/cases/`. Keep one
case per file, with a stable name, local inputs, and a fixed camera. Wait for
asynchronous assets to draw and settle animation before capture.

| Surface | Baseline coverage |
| --- | --- |
| Vector and symbols | Point, line, arc, polygon, bitmap, icon, text, mask inside/outside/spotlight |
| Analysis and animation | Heatmap, wind, grid, hexagon, cluster, trips |
| Tiles and 3D | Raster tile, MVT, COG, column, terrain, model, point cloud |
| Views and components | Inline MapLibre, standalone Mercator/simple/globe, controls (horizontal/vertical/focused/disabled), popups (text/DOM and globe visibility), scales (metric/imperial and horizontal/vertical) |

From the repository root, run `CAPTURE_SCREENSHOTS=1 npm test -- test/visual/screenshot.test.ts`.
The suite writes 800 x 600 PNGs to `test-results/visual/screenshots/`. VisualCI
compares them on Linux; local capture does not compare against a baseline.
Live provider tiles, credentials, and website thumbnails are outside this suite.

`pixels.test.ts` retains checks that a snapshot cannot replace: exact exported
colors and alpha, picking, projection changes, and tile loading behavior.

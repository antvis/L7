# Migration and troubleshooting

| Symptom | Check first |
| --- | --- |
| Entire map is blank | Container exists and has size; `map.ready` resolves; WebGL 2 works. Isolate L7 with `none` and one known point. |
| A layer is missing | Await `addLayer` and check its error. Confirm data is nonempty and its geometry matches the layer. Check camera bounds, `visible`, `opacity`, zoom limits, masks, and stacking. |
| Data URL or tiles fail | Inspect the actual request, status, content type, and CORS. Verify the XYZ template and source zoom range, optional loader registration, and asset paths. |
| Features are offset | Check coordinate order and CRS before changing styles or camera. If only hits are offset, verify the CSS-to-physical pixel conversion for picking. |
| PNG omits content | Wait for images and tiles; check canvas readability and provider settings. HTML overlays are not part of the canvas export. |

## Migrate only when requested

Use the named 3.x `Map` export in place of 2.x `Scene`. Replace `loaded` callbacks with `await map.ready` for camera work; layer and component additions already wait for initialization. Replace chains such as `new PointLayer().source(...).size(...).color(...)` with `map.addLayer({ id, type, data, radius, fill })`. Prepare CSV or JSON rows before adding a layer, replace event registration with layer `onClick` or `onHover`, and use the SDK instance or factory rather than a 2.x basemap adapter.

Migrate one small layer first. Verify its placement and interaction before switching the rest of the app. Preserve the old version when migration was not requested.

Sources: [Troubleshooting](https://l7.antv.vision/documentation/faq/index.md), [2.x migration](https://l7.antv.vision/documentation/migration/index.md).

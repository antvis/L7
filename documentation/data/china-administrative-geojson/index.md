# China administrative boundary GeoJSON

Province-level boundaries can provide geographic context for a nationwide thematic map of China. Valid GeoJSON only means the file can be read. It does not establish permission to use the boundaries or approval to publish the resulting map.

## Choose a data source

The Ministry of Natural Resources' [Standard Map Service](https://bzdt.ch.mnr.gov.cn/) provides standard maps for checking territorial coverage and map representation. A standard map is not an administrative boundary GeoJSON dataset, and its map review number does not automatically apply to a map you convert, redraw, or overlay with thematic data.

For interactive boundary polygons, obtain data from a source that documents its provenance, version, coordinate reference system, and permitted uses. A free download does not imply permission to redistribute. The [China administrative divisions demo](https://l7.antv.vision/examples/scene-administrative-divisions/index.md) loads Tianditu GeoJSON from an external URL. L7 does not review maps published by applications. If you only need geographic context, you can also use a [Tianditu or AMap basemap](https://l7.antv.vision/documentation/basemaps/index.md) under its service terms and retain the required attribution and map review number.

## Checks before public display

- **Map representation.** Check the final view against the Ministry of Natural Resources' [Specifications for the Representation of Public Map Content](https://www.cgs.gov.cn/tzgg/tzgg/202302/t20230214_805031.html). A whole-country map of China must depict the full territory. Check features such as national and province-level boundaries, Taiwan Island, and the South China Sea islands against the applicable provisions. After simplifying, cropping, masking, or overlaying layers, check that required content remains present and legible. Do not show content that is legally prohibited from public disclosure.
- **Map review and review number.** Consult the [Regulations on Map Management](https://xzfg.moj.gov.cn/front/law/detail?LawID=421) and the [Provisions on the Administration of Map Review](https://xxgk.guannan.gov.cn/news/show-37160.html) to determine whether the final map and its intended publication require review. When review is required, complete it before public release. Using an approved public-interest map supplied by a natural resources authority as-is is different from publishing an edited map. Display the review number as required, and do not reuse a source map's or basemap's number for a separate thematic map.
- **Data and basemap permissions.** Check whether each source permits public display, modification, caching, and redistribution, and retain the required attribution. Confirm that redistribution is allowed before placing a file in a public repository or serving it as a public site asset.

## Overlay boundaries and columns

In a [`none` view](https://l7.antv.vision/documentation/basemaps/index.md), use `polygon` for the administrative areas and `column` for the observation points. Supply the boundaries as a `FeatureCollection` of `Polygon` or `MultiPolygon` features and the observations as point features with a `height` property for the column top elevation in meters. Both inputs use WGS84 `[longitude, latitude]` coordinates.

```javascript
import { Map } from '@antv/l7';

const map = new Map({
  container: 'map',
  map: { type: 'none', center: [105, 34], zoom: 3, pitch: 40 },
});

await map.addLayer({
  id: 'administrative-reference',
  type: 'polygon',
  data: '/data/province-boundaries.geojson',
  fill: '#e9edf2',
  stroke: '#72859a',
  strokeWidth: 1,
});

await map.addLayer({
  id: 'columns',
  type: 'column',
  data: '/data/observations.geojson',
  elevation: { field: 'height' },
  radius: 18000,
  fill: '#1677ff',
});
```

**Example data sources (both URLs are placeholders):**

- `/data/province-boundaries.geojson`: available from [Tianditu's Administrative Area Visualization service](https://cloudcenter.tianditu.gov.cn/administrativeDivision/). Select China (`中国`) and province level (`省`), then download the `GeoJSON` format. Check the coordinate reference system and terms of use before loading the file. The download contains province-level boundaries, not an approved nationwide thematic map.
- `/data/observations.geojson`: data prepared from your application's own observation locations and values. L7 does not include either file with this example.

This code shows how to compose the layers. It is not a nationwide map template ready for public release. See [GeoJSON and tabular data](https://l7.antv.vision/documentation/data/geojson/index.md) for input requirements and [3D layers](https://l7.antv.vision/documentation/layers/configuration/index.md#column) for column styling.

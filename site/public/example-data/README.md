# Example data

| Files | Source and usage notes |
| --- | --- |
| `airports.geojson`, `cities.geojson`, `city-population.csv`, `countries.geojson`, `lakes.geojson`, `ports.geojson`, `rivers.geojson` | [Natural Earth v5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson), [public domain](https://www.naturalearthdata.com/about/terms-of-use/). Airports with scale rank ≤4 are labeled major; countries use MultiPolygon. |
| `../world-land.geojson` | [Natural Earth 1:110m land polygons](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). |
| [night-lights-2024.png](https://mdn.alipayobjects.com/afts/img/m2iUSYbtpSsAAAAAgBAAAAgAetugAQFr/original) | Color-enhanced 2024 global NPP-VIIRS-like nighttime lights V2 supplied with the demo data, based on [Harvard Dataverse](https://doi.org/10.7910/DVN/YGIVCD) (CC0 1.0). WGS84 equirectangular image, 4800 × 2400, spanning −180° to 180° and −90° to 90°. The hosted image uses a brighter navy blue for unlit areas. |
| [night-lights-flights.json](https://mdn.alipayobjects.com/afts/file/MGWsSLf42t0AAAAARhAAAAgAetugAQFr/original) | Curated flight routes and hubs from the supplied data, based on [OpenFlights](https://openflights.org/data.php) (ODbL 1.0) and [OurAirports](https://ourairports.com/data/) (public domain). Retains the supplied colors and line widths. |
| [night-lights-cities.geojson](https://mdn.alipayobjects.com/afts/file/-nSUSYy2S5YAAAAAQEAAAAgAetugAQFr/original) | Supplied coordinates and tiers for 30 cities, with English labels. |
| [world-satellite-4800x2400.jpg](https://mdn.alipayobjects.com/afts/img/YDJnQ5n-PSkAAAAAgDAAAAgAetugAQFr/original) | [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9), credited to Esri, Maxar, Earthstar Geographics, and the GIS User Community. Reprojected to WGS84 equirectangular, 4800 × 2400, spanning −180° to 180° and −85.05112878° to 85.05112878°. |
| [night-lights-city-population.geojson](https://mdn.alipayobjects.com/afts/file/ac7xRaFaNmgAAAAARYAAAAgAetugAQFr/original) | Most populous 600 cities from the supplied [GeoNames](https://www.geonames.org/) city dataset snapshot (December 2024), converted from CSV to GeoJSON. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). |
| `great-lakes.geojson` | Five polygons from [Natural Earth v5.1.2 1:10m lakes](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_10m_lakes.geojson). |
| `world.pbf`, `world-tile.png` | Natural Earth z=0 vector tile and Web Mercator land raster. |
| `earthquakes.geojson` | [USGS Earthquake Catalog](https://earthquake.usgs.gov/data/), 2017 snapshot, public domain. |
| `indoor-floor.geojson` | [L7's original indoor map](https://github.com/antvis/L7/blob/32d4400a168370a3dd4d9843161202c4824490fc/examples/data/indoor-3d-map.json) in local east/north meters. |
| `us-states.geojson` | Boundaries and density from [Leaflet](https://leafletjs.com/examples/choropleth/) ([notice](leaflet-LICENSE.txt)); joined to [US Census regions](https://www2.census.gov/geo/pdfs/maps-data/maps/reference/us_regdiv.pdf) by FIPS in the example. |
| `germany-postal-regions.geojson` | [Postleitzahlen 2026.02](https://github.com/yetzt/postleitzahlen/releases/tag/2026.02) from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/); grouped by two-digit postal prefix. |
| `germany-fuel-prices.json` | Simulated differences from the daily mean (euro cents/litre), keyed by ISO date and two-digit postal prefix. Not historical data. |
| `typhoon-yagi.geojson` | [JMA RSMC Tokyo Best Track](https://www.jma.go.jp/jma/jma-eng/jma-center/rsmc-hp-pub-eg/besttrack.html), storm 2411; six-hour positions and maximum sustained wind (knots). |
| `typhoon-yagi-playback.json` | Yagi track in AMap coordinates, not WGS84. `track` timestamps are frame indices; `frames` interpolates at 30-minute intervals. |
| `china-city-migration.csv` | [Original L7 arc map data](https://gw.alipayobjects.com/os/rmsportal/UEXQMifxtkQlYfChpPwT.txt). |
| `nyc-buildings.geojson`, `nyc-building-centers.json`, `nyc-trips.geojson` | [deck.gl Trips data](https://github.com/visgl/deck.gl-data/tree/master/examples/trips) ([MIT notice](deck-gl-data-LICENSE.txt)); trips sampled and timestamps rebased. |
| `wind-atlantic.geojson`, `wind-pacific.geojson` | NOAA/NCEP, 2016-11-20 00:00 UTC, from [Mapbox WebGL Wind](https://github.com/mapbox/webgl-wind/tree/master/demo/wind); sampled at 2° spacing. |
| `alps-dem.json`, `alps-dem.tif`, `alps-relief.png`, `alps-relief.tif`, `alps-cloud.ply` | [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) [10/531/364](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/531/364.png) and [10/531/365](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/531/365.png), including Copernicus EU-DEM data; reprojected to WGS84. |
| `landsat-8-vegetation.tif` | L7 NDVI demo crop, WGS84; Landsat 8 bands 3, 4, 5 (green, red, near-infrared), original digital numbers. |
| `airplane.glb` | [Boeing 747 by manilov.ap](https://sketchfab.com/3d-models/boeing747-1a75633f5737462ebc1c7879869f6229), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [deck.gl variant](https://github.com/visgl/deck.gl-data/tree/master/examples/scenegraph-layer). |
| `ant.glb` | L7 ModelDemo (`examples/src/demos/layer/model.jsx` at `bdf8bcbe7`), from the animated grid map demo. |
| `avocado.glb` | [Microsoft Avocado](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). |
| `airport-icon.png`, `transport-icons.png`, `quake-layer.json` | Original L7 icons and layer spec. |

# Example data

The files below are small snapshots for the L7 example gallery.

| Files | Source and modifications |
| --- | --- |
| `airports.geojson`, `cities.geojson`, `city-population.csv`, `countries.geojson`, `lakes.geojson`, `ports.geojson`, `rivers.geojson` | [Natural Earth v5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson), [public domain](https://www.naturalearthdata.com/about/terms-of-use/). Retains selected attributes from its airports, populated places, countries, lakes, ports, and river datasets. Country polygons use a common MultiPolygon type. |
| `world.pbf`, `world-tile.png` | A z=0 vector tile with Natural Earth cities, rivers, and lakes, and a Web Mercator raster tile derived from Natural Earth land. |
| `earthquakes.geojson` | [USGS Earthquake Catalog](https://earthquake.usgs.gov/data/), public domain. Reduced to location, depth, magnitude, and time from the [2017 snapshot used by L7 2.x](https://github.com/antvis/L7/blob/master/examples/data/globe-earthquake-mag.json). |
| `indoor-floor.geojson` | [Indoor floor plan used by L7 2.x](https://github.com/antvis/L7/blob/master/examples/data/indoor-3d-map.json). Converts the geographic coordinates into local east/north meters and retains exhibit names. |
| `us-states.geojson` | US population density snapshot from [Leaflet's choropleth tutorial](https://leafletjs.com/examples/choropleth/), with polygon geometry normalized to MultiPolygon. The tutorial data uses the US Census and Wikipedia. See the [upstream Leaflet notice](leaflet-LICENSE.txt). |
| `nyc-buildings.geojson`, `nyc-building-centers.json`, `nyc-trips.geojson` | [deck.gl Trips example data](https://github.com/visgl/deck.gl-data/tree/master/examples/trips). Converts building footprints and heights to GeoJSON, derives footprint centers, and samples and rebases taxi trip timestamps. See [the upstream MIT notice](deck-gl-data-LICENSE.txt). |
| `wind-atlantic.geojson`, `wind-pacific.geojson` | NOAA/NCEP analysis for 2016-11-20 00:00 UTC from [Mapbox WebGL Wind](https://github.com/mapbox/webgl-wind/tree/master/demo/wind). Decoded from a wind texture and sampled at 2° spacing. |
| `alps-dem.json`, `alps-dem.tif`, `alps-relief.png`, `alps-relief.tif`, `alps-cloud.ply` | [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) in Terrarium format, tiles [10/531/364](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/531/364.png) and [10/531/365](https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/531/365.png). Reprojected to WGS84, then used to create the hillshade, elevation grid, COGs, and colored PLY samples. Tiles incorporate Copernicus EU-DEM data. |
| `airplane.glb` | [Boeing 747 by manilov.ap](https://sketchfab.com/3d-models/boeing747-1a75633f5737462ebc1c7879869f6229), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Uses the [version modified for deck.gl](https://github.com/visgl/deck.gl-data/tree/master/examples/scenegraph-layer). |
| `avocado.glb` | [Avocado by Microsoft](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Avocado), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Textures downsampled and compressed for the gallery. |
| `airport-icon.png`, `transport-icons.png`, `quake-layer.json` | Original example icons and L7 layer specification. |

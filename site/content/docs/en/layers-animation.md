# Trips and wind

`trips` plays routes using timestamps, for example to follow vehicles or flights. `wind` moves particles through wind samples to show how direction and speed vary across an area.

## Play a trip

Each feature is a `LineString`. Supply one timestamp per coordinate in increasing order. L7 reads `properties.timestamps` by default, and `getTimestamps` can point to another field. Subtract a common starting time so the values stay small. The example uses seconds.

```javascript
await map.addLayer({
  id: 'bus-trip',
  type: 'trips',
  data: {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: [[120.12, 30.24], [120.15, 30.25], [120.17, 30.26]],
      },
      properties: { timestamps: [0, 10, 25] },
    }],
  },
  trailLength: 8,
  speed: 2,
  getWidth: 4,
  getColor: '#1677ff',
});
```

`trailLength` uses the same units as the timestamps. `speed` is the number of timestamp units to advance per second. The example advances two seconds per second with an eight-second trail. Set `currentTime` to freeze the display at a timestamp, or omit it to loop. After adding the layer, use `map.updateLayer(id, { currentTime })` to seek and `map.updateLayer(id, { currentTime: undefined })` to resume looping. Use [`line`](/documentation/layers/vector/) for a static view of the whole route.

```javascript
await map.updateLayer('bus-trip', { currentTime: 10 });
```

## Draw a wind field

Supply a [collection of points](/documentation/data/) sampled on a longitude/latitude grid. You need at least two distinct longitudes, two distinct latitudes, and one grid cell with data at all four corners. `u` and `v` are eastward and northward wind velocities in meters per second. Set `getU` and `getV` if your fields have different names.

```javascript
await map.addLayer({
  id: 'wind',
  type: 'wind',
  data: '/wind-grid.geojson',
  particleCount: 800,
  trailLengthPixels: 14,
  speedFactor: 10000,
  getColor: '#1677ff',
});
```

Serve your samples at `/wind-grid.geojson`. `speedFactor` changes the simulation time multiplier while input velocities stay in meters per second. Start with a low `particleCount` and adjust it for the devices you support. Try the [trip playback](/examples/trips-scrubber/) and [Pacific wind field](/examples/wind-pacific/) examples.

# Camera and coordinate conversion

The camera controls where you look, how far you zoom in, and how the view rotates or tilts. Wait for `map.ready` before calling camera methods.

## Set the view

```javascript
await map.ready;

map.setCenter([120.148, 30.249]);
map.setZoom(12);
map.setCamera({ bearing: 20, pitch: 35 });

console.log(map.getCamera());
```

`setCamera` updates only the supplied fields. `getCamera()` returns `longitude`, `latitude`, `zoom`, `bearing`, and `pitch`. Bearing and pitch are in degrees. For `cartesian`, `longitude` and `latitude` hold X and Y respectively.

To frame an area, pass its southwest and northeast corners. The `padding` below is the number of CSS pixels to leave along each edge. Fitting bounds recalculates center and zoom and sets bearing and pitch to `0`.

```javascript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 32 });
```

## Convert coordinates to and from pixels

```javascript
const point = map.project([120.148, 30.249]);
if (point) {
  const [x, y] = point;
  console.log(x, y, map.unproject([x, y]));
}
```

`project` and `unproject` use **CSS pixels** relative to the top-left corner of the container. Projecting a point behind the globe, or unprojecting a pixel outside the globe, returns `null`. `Map.pick` uses physical canvas pixels. See [manual picking](/documentation/advanced/picking/) for conversion.

## Connect a custom camera

If your app already controls a camera, pass a `CameraProvider` as `map` and supply a separate `container`. Implement `getCameraState`, `onCameraChange`, and `offCameraChange`. Notify registered listeners after changing the camera so L7 can update its projection and render. Implement optional `setCameraState` to allow L7’s camera methods and built-in zoom buttons to work. For a custom viewport, use the physical dimensions and `dpr` described in the [CameraProvider API](/api/map/).

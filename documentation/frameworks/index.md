# Using L7 with React and Vue

Create the L7 `Map` after your component mounts and its DOM container is available. Both examples use a built-in view to plot West Lake on a light canvas.

## React

If you are new to L7, the [quick start](https://l7.antv.vision/documentation/quickstart/index.md) introduces `Map` and point layers. Save the component below as `WestLakeMap.jsx`, then import `WestLakeMap` and render `<WestLakeMap />`.

`useRef` holds the container, and `useEffect` creates the map after mounting. The cleanup calls `map.destroy()` on unmount. In development, React Strict Mode also runs a cleanup and setup cycle.

```jsx
import { useEffect, useRef } from 'react';
import { Map } from '@antv/l7';

export function WestLakeMap() {
  const containerRef = useRef(null);

  useEffect(() => {
    const coordinates = [120.148, 30.249];
    const map = new Map({
      container: containerRef.current,
      map: { type: 'none', center: coordinates, zoom: 12 },
    });
    let disposed = false;

    map.addLayer({
      id: 'west-lake',
      type: 'point',
      data: {
        type: 'FeatureCollection',
        features: [{
          type: 'Feature',
          geometry: { type: 'Point', coordinates },
        }],
      },
      radius: 10,
      fill: '#1677ff',
    }).catch((error) => {
      if (!disposed) console.error(error);
    });

    return () => {
      disposed = true;
      map.destroy();
    };
  }, []);

  return <div ref={containerRef} style={{ height: 400, background: '#edf4f7' }} />;
}
```

## Vue

In a Vue 3 project, save the example below as `WestLakeMap.vue`, then import it in a parent component and render `<WestLakeMap />`. The template’s `ref="container"` connects to `container` in the script. `onMounted` can access the container element, and `onBeforeUnmount` releases the map resources.

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { Map } from '@antv/l7';

const container = ref(null);
let map;

onMounted(() => {
  const coordinates = [120.148, 30.249];
  map = new Map({
    container: container.value,
    map: { type: 'none', center: coordinates, zoom: 12 },
  });

  map.addLayer({
    id: 'west-lake',
    type: 'point',
    data: {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        geometry: { type: 'Point', coordinates },
      }],
    },
    radius: 10,
    fill: '#1677ff',
  }).catch((error) => {
    if (map) console.error(error);
  });
});

onBeforeUnmount(() => {
  map?.destroy();
  map = undefined;
});
</script>

<template>
  <div ref="container" style="height: 400px; background: #edf4f7"></div>
</template>
```

## Update a layer when data changes

Both examples give the container a height of `400px`. You should see a blue dot at the center of the canvas. When your data changes, call [`map.setData('west-lake', nextData)`](https://l7.antv.vision/documentation/map/index.md#setdata) on the existing map. See [supported GeoJSON inputs](https://l7.antv.vision/documentation/data/geojson/index.md#data) for `nextData`.

```javascript
await map.setData('west-lake', '/places.geojson');
```

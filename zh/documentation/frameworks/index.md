# 在 React 和 Vue 中使用

在组件挂载后拿到 DOM 容器，再创建 L7 的 `Map`。下面两个例子使用内置视图，在浅色画布上绘制西湖点位。

## React

如果刚接触 L7，可以先看[快速开始](https://l7.antv.vision/zh/documentation/quickstart/index.md)，了解 `Map` 和点图层。把下面的组件保存为 `WestLakeMap.jsx`，然后导入 `WestLakeMap` 并渲染 `<WestLakeMap />`。

`useRef` 引用地图容器，`useEffect` 在挂载后创建地图。它返回的清理函数在卸载时调用 `map.destroy()`。React Strict Mode 在开发时会额外运行一轮 Effect 的初始化和清理。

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

在 Vue 3 项目中，将下面的代码保存为 `WestLakeMap.vue`，在父组件中导入并使用 `<WestLakeMap />`。模板里的 `ref="container"` 与脚本中的 `container` 对应。`onMounted` 中可以拿到容器元素，`onBeforeUnmount` 负责释放地图资源。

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

## 数据变化时更新图层

这两个例子都给容器设置了 `400px` 的高度，运行后会在画布中央看到一个蓝点。业务数据变化时，可以在已有地图上调用 [`map.setData('west-lake', nextData)`](https://l7.antv.vision/zh/documentation/map/index.md#setdata)。`nextData` 的格式见 [GeoJSON 输入](https://l7.antv.vision/zh/documentation/data/geojson/index.md#data)。

```javascript
await map.setData('west-lake', '/places.geojson');
```

# 相机与坐标转换

相机决定地图看向哪里、放大多少，以及旋转和倾斜的角度。调用相机方法前，先等待 `map.ready`。

## 设置视角

```javascript
await map.ready;

map.setCenter([120.148, 30.249]);
map.setZoom(12);
map.setCamera({ bearing: 20, pitch: 35 });

console.log(map.getCamera());
```

`setCamera` 只修改提供的字段。`getCamera()` 返回 `longitude`、`latitude`、`zoom`、`bearing` 和 `pitch`，后两个角度用度表示。使用 `cartesian` 时，`longitude` 和 `latitude` 分别表示 X 和 Y。

要自动框住一片区域，传入西南角和东北角。下面的 `padding` 是每条边留出的 CSS 像素。此操作会重新计算中心和缩放，将旋转、俯仰设为 `0`。

```javascript
map.fitBounds([[120.10, 30.20], [120.22, 30.30]], { padding: 32 });
```

## 经纬度与像素互转

```javascript
const point = map.project([120.148, 30.249]);
if (point) {
  const [x, y] = point;
  console.log(x, y, map.unproject([x, y]));
}
```

`project` 和 `unproject` 使用相对于容器左上角的 **CSS 像素**。在球面背后投影，或将球面外的像素反算为经纬度时，结果为 `null`。`Map.pick` 则使用画布物理像素，换算方法见[手动拾取](/documentation/advanced/picking/)。

## 接入自定义相机

应用已有视角控制时，可把 `CameraProvider` 作为 `map` 的值，并单独提供 `container`。实现 `getCameraState`、`onCameraChange`、`offCameraChange`。视角改变后通知已登记的监听器，L7 会更新投影和渲染。实现可选的 `setCameraState` 后，可通过 L7 设置相机和使用内置缩放按钮。返回自定义视口时，按 [CameraProvider 接口](/api/map/)使用物理像素尺寸和 `dpr`。

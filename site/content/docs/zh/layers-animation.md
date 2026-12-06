# 轨迹与风场

`trips` 根据时间戳播放路径，适合车辆和航班回放。`wind` 用风速采样点推动粒子，显示风向和速度随位置的变化。

## 回放轨迹

每个要素是一个 `LineString`。时间数组与路径坐标逐项对应，按时间递增。默认从 `properties.timestamps` 读取，也可用 `getTimestamps` 指向其他字段。建议将时间戳减去统一起点，转为相对时间。下面用秒表示。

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

`trailLength` 和时间戳使用同一单位，`speed` 是每秒推进的时间单位数。上例每秒推进 2 秒，保留 8 秒尾迹。设置 `currentTime` 可固定在某个时刻，省略则循环播放。添加图层后，可用 `map.updateLayer(id, { currentTime })` 跳到指定时刻，用 `map.updateLayer(id, { currentTime: undefined })` 恢复循环。要显示整条静态路线，可改用 [`line`](/documentation/layers/vector/)。

```javascript
await map.updateLayer('bus-trip', { currentTime: 10 });
```

## 显示风场

输入[点集合](/documentation/data/)，采样点应能构成经度和纬度网格。至少需要两个不同的经度和两个不同的纬度，并有一个四角数据齐全的网格。`u`、`v` 分别表示向东和向北的风速，单位是米/秒。字段名不同时用 `getU`、`getV` 指定。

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

`/wind-grid.geojson` 是应用提供的采样点文件。`speedFactor` 控制模拟时间倍率，原始风速仍以米/秒填写。可从较少的 `particleCount` 开始，再按设备表现调整。可在线试用[轨迹回放](/examples/trips-scrubber/)和[太平洋风场](/examples/wind-pacific/)。

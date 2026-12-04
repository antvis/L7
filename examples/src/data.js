function deterministicRandom(index) {
  let value = Math.imul(index + 1, 0x45d9f3b);
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  value ^= value >>> 16;
  return (value >>> 0) / 0x100000000;
}

/** 随机点集：demo 数据生成。 */
export function randomPoints(count, [lngMin, latMin], [lngSpan, latSpan]) {
  return {
    type: 'FeatureCollection',
    features: Array.from({ length: count }, (_, index) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [
          lngMin + deterministicRandom(index * 2) * lngSpan,
          latMin + deterministicRandom(index * 2 + 1) * latSpan,
        ],
      },
    })),
  };
}

/** 围绕若干中心的聚簇点集：热力图 demo 数据。 */
export function clusterPoints(centers, perCenter, spread) {
  const features = [];
  for (const [lng, lat] of centers) {
    for (let i = 0; i < perCenter; i++) {
      const offset = features.length * 5 + 10_000;
      features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            lng + (deterministicRandom(offset) + deterministicRandom(offset + 1) - 1) * spread,
            lat + (deterministicRandom(offset + 2) + deterministicRandom(offset + 3) - 1) * spread,
          ],
        },
        properties: { weight: 1 + Math.floor(deterministicRandom(offset + 4) * 10) },
      });
    }
  }
  return { type: 'FeatureCollection', features };
}

/**
 * 分层城市热点点集：经典密度图 demo 数据。
 * sites: [lng, lat, count, spread] —— 一线城市多点、省会次之、边缘少量。
 */
export function hotspotPoints(sites) {
  const features = [];
  for (const [lng, lat, count, spread] of sites) {
    for (let i = 0; i < count; i++) {
      const offset = features.length * 5 + 20_000;
      features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            lng + (deterministicRandom(offset) + deterministicRandom(offset + 1) - 1) * spread,
            lat + (deterministicRandom(offset + 2) + deterministicRandom(offset + 3) - 1) * spread,
          ],
        },
        properties: { weight: 1 + Math.floor(deterministicRandom(offset + 4) * 3) },
      });
    }
  }
  return { type: 'FeatureCollection', features };
}

// 全国城市层级：一线 > 省会 > 区域，聚合 demo 共用
export const CHINA_CITIES = [
  [116.4, 39.9, 800, 1.2],    // 京津冀
  [121.47, 31.23, 700, 1.0],  // 长三角
  [120.62, 31.32, 200, 0.5],  // 苏州（距上海 ~85km，验证跨城合并）
  [113.26, 23.13, 500, 0.8],  // 珠三角
  [104.06, 30.67, 400, 0.9],  // 成渝
  [114.3, 30.6, 250, 0.7],    // 武汉
  [113.6, 34.75, 200, 0.7],   // 郑州
  [108.9, 34.3, 200, 0.8],    // 西安
  [102.83, 24.88, 150, 0.7],  // 昆明
  [123.43, 41.8, 150, 0.7],   // 沈阳
  [120.38, 36.07, 150, 0.7],  // 青岛
  [114.51, 38.04, 150, 0.6],  // 石家庄
  [117.0, 36.65, 150, 0.6],   // 济南
  [117.28, 31.86, 150, 0.6],  // 合肥
  [112.94, 28.23, 120, 0.6],  // 长沙
  [115.89, 28.68, 120, 0.6],  // 南昌
  [119.3, 26.08, 120, 0.6],   // 福州
  [112.55, 37.87, 100, 0.6],  // 太原
  [126.53, 45.8, 100, 0.8],   // 哈尔滨
  [125.32, 43.88, 90, 0.6],   // 长春
  [118.09, 24.48, 100, 0.6],  // 厦门
  [106.63, 26.65, 100, 0.6],  // 贵阳
  [103.83, 36.06, 90, 0.6],   // 兰州
  [108.32, 22.82, 80, 0.6],   // 南宁
  [111.75, 40.84, 80, 0.6],   // 呼和浩特
  [106.23, 38.49, 60, 0.6],   // 银川
  [101.78, 36.62, 60, 0.6],   // 西宁
  [87.6, 43.8, 80, 1.2],      // 乌鲁木齐
  [110.35, 20.02, 50, 0.6],   // 海口
  [91.1, 29.65, 60, 1.0],     // 拉萨
];

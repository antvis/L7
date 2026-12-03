/** 随机点集：demo 数据生成。 */
export function randomPoints(count, [lngMin, latMin], [lngSpan, latSpan]) {
  return {
    type: 'FeatureCollection',
    features: Array.from({ length: count }, () => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [lngMin + Math.random() * lngSpan, latMin + Math.random() * latSpan],
      },
    })),
  };
}

/** 围绕若干中心的聚簇点集：热力图 demo 数据。 */
export function clusterPoints(centers, perCenter, spread) {
  const features = [];
  for (const [lng, lat] of centers) {
    for (let i = 0; i < perCenter; i++) {
      features.push({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            lng + (Math.random() + Math.random() - 1) * spread,
            lat + (Math.random() + Math.random() - 1) * spread,
          ],
        },
        properties: { weight: 1 + Math.floor(Math.random() * 10) },
      });
    }
  }
  return { type: 'FeatureCollection', features };
}

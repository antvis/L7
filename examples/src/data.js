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

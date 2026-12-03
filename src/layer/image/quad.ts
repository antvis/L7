import type { Point } from '../utils';

/**
 * 四角经纬度（左上、右上、右下、左下，deck.gl BitmapLayer 约定）
 * → 两个三角形的顶点与 UV。WebGL 纹理上传后图片首行对应 v=0，
 * 故左上角取 (0,0)，图像正立。
 */
export function buildImageQuad(
  coordinates: [Point, Point, Point, Point],
): { positions: Float32Array; uvs: Float32Array } {
  const [tl, tr, br, bl] = coordinates;
  // 每项为 [角点经纬度, 角点 UV]
  const corners: [Point, Point][] = [
    [tl, [0, 0]],
    [tr, [1, 0]],
    [br, [1, 1]],
    [bl, [0, 1]],
  ];
  const order = [0, 1, 2, 0, 2, 3];
  const positions = new Float32Array(order.length * 2);
  const uvs = new Float32Array(order.length * 2);
  order.forEach((ci, i) => {
    positions[i * 2] = corners[ci][0][0];
    positions[i * 2 + 1] = corners[ci][0][1];
    uvs[i * 2] = corners[ci][1][0];
    uvs[i * 2 + 1] = corners[ci][1][1];
  });
  return { positions, uvs };
}

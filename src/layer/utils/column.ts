/** 单个方柱的 12 个三角形：xy 为半径倍数，z 为高度倍数。 */
export function buildColumnVertices(): { corners: Float32Array; shades: Float32Array } {
  const faces: Array<{ shade: number; vertices: number[][] }> = [
    { shade: 1, vertices: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
    { shade: 0.82, vertices: [[-1, -1, 0], [1, -1, 0], [1, -1, 1], [-1, -1, 0], [1, -1, 1], [-1, -1, 1]] },
    { shade: 0.7, vertices: [[1, -1, 0], [1, 1, 0], [1, 1, 1], [1, -1, 0], [1, 1, 1], [1, -1, 1]] },
    { shade: 0.62, vertices: [[1, 1, 0], [-1, 1, 0], [-1, 1, 1], [1, 1, 0], [-1, 1, 1], [1, 1, 1]] },
    { shade: 0.74, vertices: [[-1, 1, 0], [-1, -1, 0], [-1, -1, 1], [-1, 1, 0], [-1, -1, 1], [-1, 1, 1]] },
  ];
  const corners: number[] = [];
  const shades: number[] = [];
  for (const face of faces) {
    for (const vertex of face.vertices) {
      corners.push(...vertex);
      shades.push(face.shade);
    }
  }
  return { corners: Float32Array.from(corners), shades: Float32Array.from(shades) };
}

/** 12 triangles of a single box column: xy as radius multiples, z as height multiples. */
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

/** Top face and side wall of a single cylinder, xy as radius multiples, z as height multiples. */
export function buildCylinderVertices(): ReturnType<typeof buildColumnVertices> {
  const sides = 16;
  const corners = new Float32Array(sides * 9 * 3);
  const shades = new Float32Array(sides * 9);
  for (let side = 0; side < sides; side++) {
    const start = 2 * Math.PI * side / sides;
    const end = 2 * Math.PI * (side + 1) / sides;
    const x0 = Math.cos(start);
    const y0 = Math.sin(start);
    const x1 = Math.cos(end);
    const y1 = Math.sin(end);
    const startShade = 0.75 + 0.18 * Math.cos(start + Math.PI / 3);
    const endShade = 0.75 + 0.18 * Math.cos(end + Math.PI / 3);

    corners.set([
      0, 0, 1, x0, y0, 1, x1, y1, 1,
      x0, y0, 0, x1, y1, 0, x1, y1, 1,
      x0, y0, 0, x1, y1, 1, x0, y0, 1,
    ], side * 27);
    shades.set([1, 1, 1, startShade, endShade, endShade, startShade, endShade, startShade], side * 9);
  }
  return { corners, shades };
}

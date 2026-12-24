const BOX_RING = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;
const CYLINDER_RING = Array.from({ length: 16 }, (_, side) => {
  const angle = 2 * Math.PI * side / 16;
  return [Math.cos(angle), Math.sin(angle)] as const;
});

/** Top face and walls of a single box column: xy as radius multiples, z as height multiples. */
export function buildColumnVertices(): { corners: Float32Array; shades: Float32Array } {
  const [a, b, c, d] = BOX_RING;
  const corners = [...a, 1, ...b, 1, ...c, 1, ...a, 1, ...c, 1, ...d, 1];
  const shades = Array<number>(6).fill(1);
  const wallShades = [0.82, 0.7, 0.62, 0.74];
  for (let side = 0; side < BOX_RING.length; side++) {
    const start = BOX_RING[side];
    const end = BOX_RING[(side + 1) % BOX_RING.length];
    corners.push(...start, 0, ...end, 0, ...end, 1, ...start, 0, ...end, 1, ...start, 1);
    shades.push(...Array<number>(6).fill(wallShades[side]));
  }
  return { corners: Float32Array.from(corners), shades: Float32Array.from(shades) };
}

/** Top face and side wall of a single cylinder, xy as radius multiples, z as height multiples. */
export function buildCylinderVertices(): ReturnType<typeof buildColumnVertices> {
  const sides = CYLINDER_RING.length;
  const corners = new Float32Array(sides * 9 * 3);
  const shades = new Float32Array(sides * 9);
  for (let side = 0; side < sides; side++) {
    const start = 2 * Math.PI * side / sides;
    const end = 2 * Math.PI * (side + 1) / sides;
    const [x0, y0] = CYLINDER_RING[side];
    const [x1, y1] = CYLINDER_RING[(side + 1) % sides];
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

/** Top and base rims; square columns also have four vertical corners. */
export function buildColumnEdges(cylinder: boolean): { starts: Float32Array; ends: Float32Array } {
  const ring = cylinder ? CYLINDER_RING : BOX_RING;
  const starts: number[] = [];
  const ends: number[] = [];
  const addEdge = (start: readonly number[], end: readonly number[]) => {
    for (let vertex = 0; vertex < 6; vertex++) {
      starts.push(...start);
      ends.push(...end);
    }
  };

  for (let side = 0; side < ring.length; side++) {
    const start = ring[side];
    const end = ring[(side + 1) % ring.length];
    addEdge([...start, 0], [...end, 0]);
    addEdge([...start, 1], [...end, 1]);
    if (!cylinder) addEdge([...start, 0], [...start, 1]);
  }
  return { starts: Float32Array.from(starts), ends: Float32Array.from(ends) };
}

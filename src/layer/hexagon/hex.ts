/** Pointy-top hexagon grid math (red-blob-games axial convention, Mercator-meter space). */

/** Mercator meters → hex axial key (cube rounding); r is the circumradius. */
export function hexKey(x: number, y: number, r: number): string {
  const q = ((Math.sqrt(3) / 3) * x - y / 3) / r;
  const rr = ((2 / 3) * y) / r;
  // Cube coordinate rounding: x=q, z=rr, y=-x-z
  const cx = q;
  const cz = rr;
  const cy = -cx - cz;
  let rx = Math.round(cx);
  const ry = Math.round(cy);
  let rz = Math.round(cz);
  const dx = Math.abs(rx - cx);
  const dy = Math.abs(ry - cy);
  const dz = Math.abs(rz - cz);
  if (dx > dy && dx > dz) rx = -ry - rz;
  else if (dz >= dy) rz = -rx - ry;
  // When the dy error is largest, keep rx / rz rounded (y derives from x/z; no write-back needed)
  return `${rx}:${rz}`;
}

/** Axial key → cell center (Mercator meters). */
export function hexCenter(key: string, r: number): [number, number] {
  const [q, rr] = key.split(':').map(Number);
  return [r * Math.sqrt(3) * (q + rr / 2), r * 1.5 * rr];
}

/** Center + radius → six corners (Mercator meters, pointy-top: top/bottom vertices are r from the center). */
export function hexCorners(cx: number, cy: number, r: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < 6; k++) {
    const theta = Math.PI / 6 + (Math.PI / 3) * k;
    out.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
  }
  return out;
}

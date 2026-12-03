/** 尖顶六边形网格数学（red-blob-games axial 约定，墨卡托米空间）。 */

/** 墨卡托米 → 六边形轴键（cube 取整），r 为外接圆半径。 */
export function hexKey(x: number, y: number, r: number): string {
  const q = ((Math.sqrt(3) / 3) * x - y / 3) / r;
  const rr = ((2 / 3) * y) / r;
  // cube 坐标取整：x=q, z=rr, y=-x-z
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
  // dy 误差最大时 rx / rz 保持取整值即可（y 派生自 x/z，无需回写）
  return `${rx}:${rz}`;
}

/** 轴键 → 单元格中心（墨卡托米）。 */
export function hexCenter(key: string, r: number): [number, number] {
  const [q, rr] = key.split(':').map(Number);
  return [r * Math.sqrt(3) * (q + rr / 2), r * 1.5 * rr];
}

/** 中心 + 半径 → 六个角（墨卡托米，尖顶：上下顶点距中心 r）。 */
export function hexCorners(cx: number, cy: number, r: number): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < 6; k++) {
    const theta = Math.PI / 6 + (Math.PI / 3) * k;
    out.push([cx + r * Math.cos(theta), cy + r * Math.sin(theta)]);
  }
  return out;
}

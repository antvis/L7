import type { Point } from '../geometry';

/**
 * 大圆插值：两点间按球面最短路径加密（2.x 弧线同款）。
 * 单位球向量 slerp，步数随角距自适应（每 2° 一个点，4-64 步）。
 */
export function densifyArc(a: Point, b: Point): Point[] {
  const toVec = ([lng, lat]: Point) => {
    const lngR = (lng * Math.PI) / 180;
    const latR = (lat * Math.PI) / 180;
    return [
      Math.cos(latR) * Math.cos(lngR),
      Math.cos(latR) * Math.sin(lngR),
      Math.sin(latR),
    ];
  };
  const va = toVec(a);
  const vb = toVec(b);
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return [a, b];
  const steps = Math.min(64, Math.max(4, Math.round((omega * 180) / Math.PI / 2)));
  const out: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
    const s2 = Math.sin(t * omega) / Math.sin(omega);
    const x = s1 * va[0] + s2 * vb[0];
    const y = s1 * va[1] + s2 * vb[1];
    const z = s1 * va[2] + s2 * vb[2];
    out.push([
      (Math.atan2(y, x) * 180) / Math.PI,
      (Math.atan2(z, Math.sqrt(x * x + y * y)) * 180) / Math.PI,
    ]);
  }
  return out;
}

/** 弧线形态：路径逐段大圆加密，端点不重复。 */
export function densifyPath(path: Point[]): Point[] {
  if (path.length < 2) return path;
  const out: Point[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const seg = densifyArc(path[i], path[i + 1]);
    out.push(...seg.slice(0, -1));
  }
  out.push(path[path.length - 1]);
  return out;
}

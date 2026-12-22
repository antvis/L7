import { lngLatToWorld, MAX_LATITUDE } from '@math.gl/geospatial/web-mercator';
import { WebMercatorViewport, type Viewport } from '../../engine';
import { triangulate } from '../polygon/triangulate';
import { globeLongitudeDelta } from './geodesic';
import type { Point } from './geometry';
import { meshPickPoint, meshVertexClip } from './mesh-pick';

export interface PolygonMesh {
  /** Longitude, latitude, elevation, and the polygon's wrap anchor. */
  positions: Float32Array;
  featureIndexes: Uint32Array;
  shades: Float32Array;
}

function samePoint(a: Point, b: Point): boolean {
  return a[0] === b[0] && a[1] === b[1];
}

function mercatorPoint([longitude, latitude]: Point): Point {
  return lngLatToWorld([longitude, Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude))]);
}

const globePolygons = new WeakMap<Point[][], { rings: Point[][]; longitude: number }>();
const polygonAnchors = new WeakMap<Point[][], number>();

function longitudeNear(longitude: number, reference: number): number {
  return longitude + 360 * Math.round((reference - longitude) / 360);
}

function unwrapRing(ring: Point[], reference: number): Point[] {
  if (!ring.length) return ring;
  let previous = ring[0][0];
  let longitude = longitudeNear(previous, reference);
  return ring.map(([x, y]): Point => {
    longitude += globeLongitudeDelta(x - previous);
    previous = x;
    return [longitude, y];
  });
}

function longitudeMidpoint(ring: Point[]): number {
  let min = ring[0]?.[0] ?? 0;
  let max = min;
  for (const [x] of ring) {
    min = Math.min(min, x);
    max = Math.max(max, x);
  }
  return (min + max) / 2;
}

function polygonWrapAnchor(rings: Point[][]): number {
  const cached = polygonAnchors.get(rings);
  if (cached !== undefined) return cached;
  const anchor = longitudeMidpoint(rings[0] ?? []);
  polygonAnchors.set(rings, anchor);
  return anchor;
}

/** Unwraps rings crossing the antimeridian and keeps inner and outer rings in the same longitude interval. */
function unwrapGlobePolygon(rings: Point[][]): { rings: Point[][]; longitude: number } {
  const cached = globePolygons.get(rings);
  if (cached) return cached;
  const anchor = rings[0]?.[0]?.[0] ?? 0;
  const outer = unwrapRing(rings[0] ?? [], anchor);
  const longitude = longitudeMidpoint(outer);
  const polygon = { rings: [outer, ...rings.slice(1).map((ring) => unwrapRing(ring, longitude))], longitude };
  globePolygons.set(rings, polygon);
  return polygon;
}

/** Triangles fine enough can bend along the sphere without crossing the horizon. */
export function subdivideGlobeTriangle(a: Point, b: Point, c: Point, write: (point: Point) => void): void {
  const ab = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const bc = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const ca = Math.hypot(a[0] - c[0], a[1] - c[1]);
  if (Math.max(ab, bc, ca) <= 8) {
    write(a);
    write(b);
    write(c);
    return;
  }
  if (bc > ab && bc >= ca) return subdivideGlobeTriangle(b, c, a, write);
  if (ca > ab) return subdivideGlobeTriangle(c, a, b, write);
  const middle: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  subdivideGlobeTriangle(a, middle, c, write);
  subdivideGlobeTriangle(middle, b, c, write);
}

/** Polygon / MultiPolygon → top-face and side-wall triangles with optional extrusion. */
export function buildPolygonMesh(
  polygons: Point[][][][],
  elevations: ArrayLike<number>,
  extruded: boolean,
  projection?: Viewport['projection'],
): PolygonMesh {
  const positions: number[] = [];
  const featureIndexes: number[] = [];
  const shades: number[] = [];
  const globe = projection === 'globe';
  // Triangulate the rendered shape so Mercator distortion and pole clamping cannot fold the triangles.
  const project = projection === undefined ? mercatorPoint : undefined;

  for (let featureIndex = 0; featureIndex < polygons.length; featureIndex++) {
    const elevation = extruded ? Math.max(0, elevations[featureIndex] ?? 0) : 0;
    for (const polygon of polygons[featureIndex]) {
      const unwrapped = globe ? unwrapGlobePolygon(polygon) : undefined;
      const rings = unwrapped?.rings ?? polygon;
      const anchor = unwrapped?.longitude ?? polygonWrapAnchor(polygon);
      const write = (point: Point, height: number, shade: number): void => {
        positions.push(point[0], point[1], height, anchor);
        featureIndexes.push(featureIndex);
        shades.push(shade);
      };
      for (const triangle of triangulate(rings, project)) {
        if (globe) {
          subdivideGlobeTriangle(triangle[0], triangle[1], triangle[2], (point) => write(point, elevation, 1));
        } else {
          for (const point of triangle) write(point, elevation, 1);
        }
      }
      if (!extruded || elevation === 0) continue;
      for (const ring of rings) {
        if (ring.length < 2) continue;
        const edgeCount = samePoint(ring[0], ring[ring.length - 1]) ? ring.length - 1 : ring.length;
        for (let index = 0; index < edgeCount; index++) {
          const a = ring[index];
          const b = ring[(index + 1) % edgeCount];
          const dx = b[0] - a[0];
          const dy = b[1] - a[1];
          const length = Math.hypot(dx, dy) || 1;
          const light = Math.max(0.48, Math.min(0.86, 0.66 + (dy * -0.4 - dx * 0.6) / length * 0.18));
          write(a, 0, light);
          write(b, 0, light);
          write(b, elevation, light);
          write(a, 0, light);
          write(b, elevation, light);
          write(a, elevation, light);
        }
      }
    }
  }

  return {
    positions: Float32Array.from(positions),
    featureIndexes: Uint32Array.from(featureIndexes),
    shades: Float32Array.from(shades),
  };
}

export function containsProjectedRing(ring: Point[], pixel: Point, viewport: Viewport, wrapAnchor?: number): boolean {
  if (viewport.projection === 'globe') return containsProjectedPolygon([ring], pixel, viewport);
  if (wrapAnchor !== undefined && viewport instanceof WebMercatorViewport && viewport.wrapLongitude) {
    return containsRing(ring, meshPickPoint(pixel, viewport), (vertex) => {
      const [x, y, , w] = meshVertexClip(viewport, vertex, 0, 0, 0, wrapAnchor);
      return [x / w, y / w];
    });
  }
  return containsRing(ring, pixel, (point) => viewport.project(point));
}

export function containsRing(ring: Point[], pixel: Point, project?: (point: Point) => Point): boolean {
  if (ring.length < 3) return false;
  let inside = false;
  const last = ring[ring.length - 1];
  let [ax, ay] = project ? project(last) : last;
  for (const point of ring) {
    const [bx, by] = project ? project(point) : point;
    if ((ay > pixel[1]) !== (by > pixel[1]) &&
        pixel[0] < ax + ((bx - ax) * (pixel[1] - ay)) / (by - ay)) {
      inside = !inside;
    }
    ax = bx;
    ay = by;
  }
  return inside;
}

/** Applies the even-odd rule to all rings in screen space; inner rings naturally become holes. */
export function containsProjectedPolygon(rings: Point[][], pixel: Point, viewport: Viewport): boolean {
  if (viewport.projection === 'globe') {
    const [longitude, latitude] = viewport.unproject(pixel);
    const polygon = unwrapGlobePolygon(rings);
    const x = longitudeNear(longitude, polygon.longitude);
    let inside = false;
    for (const ring of polygon.rings) {
      if (containsRing(ring, [x, latitude])) inside = !inside;
    }
    return inside;
  }
  let inside = false;
  const anchor = polygonWrapAnchor(rings);
  for (const ring of rings) {
    if (containsProjectedRing(ring, pixel, viewport, anchor)) inside = !inside;
  }
  return inside;
}

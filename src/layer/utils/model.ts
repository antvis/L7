import type {
  GLTFMeshPrimitivePostprocessed,
  GLTFNodePostprocessed,
  GLTFPostprocessed,
} from '@loaders.gl/gltf';
import { parseColor } from '../../utils/color';
import type { ColorValue, RGBA } from './attributes';

type Matrix = number[];

export interface ModelPrimitiveData {
  positions: ArrayLike<number>;
  indices?: ArrayLike<number>;
  color?: ColorValue;
}

export interface ModelData {
  primitives: ModelPrimitiveData[];
}

export interface ModelPrimitive {
  positions: Float32Array;
  normals: Float32Array;
  color: RGBA;
}

function identity(): Matrix {
  return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
}

function multiply(a: Matrix, b: Matrix): Matrix {
  const out = new Array<number>(16).fill(0);
  for (let column = 0; column < 4; column++) {
    for (let row = 0; row < 4; row++) {
      for (let index = 0; index < 4; index++) {
        out[column * 4 + row] += a[index * 4 + row] * b[column * 4 + index];
      }
    }
  }
  return out;
}

function nodeMatrix(node: GLTFNodePostprocessed): Matrix {
  if (node.matrix) return [...node.matrix];
  const [x, y, z, w] = node.rotation ?? [0, 0, 0, 1];
  const [sx, sy, sz] = node.scale ?? [1, 1, 1];
  const [tx, ty, tz] = node.translation ?? [0, 0, 0];
  const xx = x * x;
  const xy = x * y;
  const xz = x * z;
  const xw = x * w;
  const yy = y * y;
  const yz = y * z;
  const yw = y * w;
  const zz = z * z;
  const zw = z * w;
  return [
    (1 - 2 * (yy + zz)) * sx,
    2 * (xy + zw) * sx,
    2 * (xz - yw) * sx,
    0,
    2 * (xy - zw) * sy,
    (1 - 2 * (xx + zz)) * sy,
    2 * (yz + xw) * sy,
    0,
    2 * (xz + yw) * sz,
    2 * (yz - xw) * sz,
    (1 - 2 * (xx + yy)) * sz,
    0,
    tx,
    ty,
    tz,
    1,
  ];
}

function transformPoint(matrix: Matrix, values: ArrayLike<number>, index: number): [number, number, number] {
  const x = Number(values[index * 3]);
  const y = Number(values[index * 3 + 1]);
  const z = Number(values[index * 3 + 2]);
  return [
    matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12],
    matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13],
    matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14],
  ];
}

function triangleNormal(
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number],
): [number, number, number] {
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const x = ab[1] * ac[2] - ab[2] * ac[1];
  const y = ab[2] * ac[0] - ab[0] * ac[2];
  const z = ab[0] * ac[1] - ab[1] * ac[0];
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length];
}

function buildPrimitive(
  values: ArrayLike<number>,
  indices: ArrayLike<number> | undefined,
  matrix: Matrix,
  color: RGBA,
): ModelPrimitive {
  const vertexCount = Math.floor(values.length / 3);
  const order = indices ?? Array.from({ length: vertexCount }, (_, index) => index);
  if (order.length % 3 !== 0) throw new Error('[l7] model 三角形索引数量必须是 3 的倍数');
  const positions = new Float32Array(order.length * 3);
  const normals = new Float32Array(order.length * 3);
  for (let triangle = 0; triangle < order.length; triangle += 3) {
    const points = [
      transformPoint(matrix, values, Number(order[triangle])),
      transformPoint(matrix, values, Number(order[triangle + 1])),
      transformPoint(matrix, values, Number(order[triangle + 2])),
    ] as const;
    const normal = triangleNormal(points[0], points[1], points[2]);
    for (let vertex = 0; vertex < 3; vertex++) {
      positions.set(points[vertex], (triangle + vertex) * 3);
      normals.set(normal, (triangle + vertex) * 3);
    }
  }
  return { positions, normals, color };
}

function primitiveColor(primitive: GLTFMeshPrimitivePostprocessed): RGBA {
  const color = primitive.material?.pbrMetallicRoughness?.baseColorFactor;
  return color && color.length >= 4
    ? [color[0], color[1], color[2], color[3]]
    : [0.72, 0.76, 0.82, 1];
}

/** 已解析 glTF 场景 → 展平、应用节点变换的三角形 primitive。 */
export function modelPrimitivesFromGLTF(gltf: GLTFPostprocessed): ModelPrimitive[] {
  const result: ModelPrimitive[] = [];
  const roots = gltf.scene?.nodes ?? gltf.scenes[0]?.nodes ?? gltf.nodes;
  const visit = (node: GLTFNodePostprocessed, parent: Matrix): void => {
    const matrix = multiply(parent, nodeMatrix(node));
    for (const primitive of node.mesh?.primitives ?? []) {
      if ((primitive.mode ?? 4) !== 4) {
        throw new Error('[l7] ModelLayer v1 仅支持 glTF TRIANGLES primitive');
      }
      const positions = primitive.attributes.POSITION;
      if (!positions || positions.components !== 3) {
        throw new Error('[l7] glTF primitive 需要 VEC3 POSITION');
      }
      result.push(buildPrimitive(
        positions.value,
        primitive.indices?.value,
        matrix,
        primitiveColor(primitive),
      ));
    }
    for (const child of node.children ?? []) visit(child, matrix);
  };
  for (const node of roots) visit(node, identity());
  return result;
}

function primitivesFromData(data: ModelData): ModelPrimitive[] {
  return data.primitives.map((primitive) =>
    buildPrimitive(
      primitive.positions,
      primitive.indices,
      identity(),
      parseColor(primitive.color ?? '#b8c2d1'),
    ),
  );
}

/** glTF/GLB URL 或直接三角网格 → 可上传 GPU 的 primitive。 */
export async function loadModelPrimitives(
  input: string | ModelData,
  signal?: AbortSignal,
): Promise<ModelPrimitive[]> {
  if (typeof input !== 'string') return primitivesFromData(input);
  const [{ load }, { GLTFLoader, postProcessGLTF }] = await Promise.all([
    import('@loaders.gl/core'),
    import('@loaders.gl/gltf'),
  ]);
  const gltf = await load(input, GLTFLoader, {
    core: { fetch: { signal } },
  });
  return modelPrimitivesFromGLTF(postProcessGLTF(gltf));
}

import type { GLTFAccessor, GLTFMaterial, GLTFMeshPrimitive, GLTFWithBuffers } from '@luma.gl/engine/gltf';
import { parseColor } from '../../utils/color';
import { assert } from '../../utils/assert';
import type { ColorValue } from './attributes';

export interface ModelPrimitiveData {
  positions: ArrayLike<number>;
  indices?: ArrayLike<number>;
  color?: ColorValue;
}

export interface ModelData {
  primitives: ModelPrimitiveData[];
}

/** Converts an in-memory triangle mesh into a glTF document that luma.gl can read directly. */
export function modelDataToGLTF(data: ModelData): GLTFWithBuffers {
  const accessors: (GLTFAccessor & { value: Float32Array | Uint32Array })[] = [];
  const materials: GLTFMaterial[] = [];
  const primitives: GLTFMeshPrimitive[] = [];

  for (const { positions, indices, color } of data.primitives) {
    const vertexCount = Math.floor(positions.length / 3);
    const count = indices?.length ?? vertexCount;
    if (!count) continue;
    assert(count % 3 === 0, 'Model triangle index or vertex count must be a multiple of 3');

    const value = Float32Array.from(positions).subarray(0, vertexCount * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < value.length; i++) {
      const axis = i % 3;
      min[axis] = Math.min(min[axis], value[i]);
      max[axis] = Math.max(max[axis], value[i]);
    }
    const positionAccessor = accessors.push({ type: 'VEC3', componentType: 5126, count: vertexCount, value, min, max }) - 1;
    const material = materials.push({
      doubleSided: true,
      pbrMetallicRoughness: { baseColorFactor: parseColor(color ?? '#b8c2d1'), metallicFactor: 0 },
    }) - 1;
    const primitive: GLTFMeshPrimitive = { attributes: { POSITION: positionAccessor }, material };
    if (indices) {
      primitive.indices = accessors.push({ type: 'SCALAR', componentType: 5125, count, value: Uint32Array.from(indices) }) - 1;
    }
    primitives.push(primitive);
  }

  return {
    buffers: [],
    json: {
      asset: { version: '2.0' },
      accessors,
      materials,
      meshes: [{ primitives }],
      nodes: [{ mesh: 0 }],
      scenes: [{ nodes: [0] }],
      scene: 0,
    },
  };
}

import { describe, expect, it } from 'vitest';
import { ModelLayer } from '../../../../src/layer/model';
import { loadModelPrimitives } from '../../../../src/layer/utils/model';

function triangleGltfUrl(): string {
  const positions = new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]);
  const indices = new Uint16Array([0, 1, 2]);
  const bytes = new Uint8Array(positions.byteLength + indices.byteLength);
  bytes.set(new Uint8Array(positions.buffer), 0);
  bytes.set(new Uint8Array(indices.buffer), positions.byteLength);
  const binary = Buffer.from(bytes).toString('base64');
  const gltf = {
    asset: { version: '2.0' },
    buffers: [{ byteLength: bytes.byteLength, uri: `data:application/octet-stream;base64,${binary}` }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: positions.byteLength },
      { buffer: 0, byteOffset: positions.byteLength, byteLength: indices.byteLength },
    ],
    accessors: [
      { bufferView: 0, componentType: 5126, count: 3, type: 'VEC3' },
      { bufferView: 1, componentType: 5123, count: 3, type: 'SCALAR' },
    ],
    materials: [{ pbrMetallicRoughness: { baseColorFactor: [1, 0.5, 0.2, 1] } }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1, material: 0 }] }],
    nodes: [{ mesh: 0, translation: [2, 0, 0] }],
    scenes: [{ nodes: [0] }],
    scene: 0,
  };
  return `data:model/gltf+json,${encodeURIComponent(JSON.stringify(gltf))}`;
}

describe('ModelLayer', () => {
  it('直接三角网格生成法线', async () => {
    const primitives = await loadModelPrimitives({
      primitives: [{ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] }],
    });
    expect(primitives).toHaveLength(1);
    expect(Array.from(primitives[0].normals)).toEqual([0, 0, 1, 0, 0, 1, 0, 0, 1]);
  });

  it('加载 glTF 并应用节点变换与基础材质色', async () => {
    const primitives = await loadModelPrimitives(triangleGltfUrl());
    expect(primitives).toHaveLength(1);
    expect(primitives[0].positions[0]).toBe(2);
    expect(primitives[0].color).toEqual([1, 0.5, 0.2, 1]);
  });

  it('支持地图锚点、米制缩放与旋转', () => {
    const layer = new ModelLayer({
      data: { primitives: [{ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] }] },
      coordinates: [121.5, 31.2, 20],
      scale: 10,
      rotation: [0, 0, 45],
    });
    expect(layer.id).toBe('model-layer');
    expect(layer.pickable).toBe(false);
  });
});

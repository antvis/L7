import { NullDevice } from '@luma.gl/core/test-utils';
import { ModelNode } from '@luma.gl/engine';
import { Matrix4 } from '@math.gl/core/matrix';
import { describe, expect, it, vi } from 'vitest';
import { GlobeViewport, WebMercatorViewport } from '../../../../src/engine';
import { ModelLayer } from '../../../../src/layer/model';
import '../../../../src/loader/model';

const viewport = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 12, bearing: 0, pitch: 40 }, 640, 480);

function triangleGltfUrl(): string {
  const positions = new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]);
  const normals = new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1]);
  const indices = new Uint16Array([0, 1, 2]);
  const bytes = new Uint8Array(positions.byteLength + normals.byteLength + indices.byteLength);
  bytes.set(new Uint8Array(positions.buffer), 0);
  bytes.set(new Uint8Array(normals.buffer), positions.byteLength);
  bytes.set(new Uint8Array(indices.buffer), positions.byteLength + normals.byteLength);
  const binary = Buffer.from(bytes).toString('base64');
  const gltf = {
    asset: { version: '2.0' },
    buffers: [{ byteLength: bytes.byteLength, uri: `data:application/octet-stream;base64,${binary}` }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: positions.byteLength },
      { buffer: 0, byteOffset: positions.byteLength, byteLength: normals.byteLength },
      { buffer: 0, byteOffset: positions.byteLength + normals.byteLength, byteLength: indices.byteLength },
    ],
    accessors: [
      { bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [1, 1, 0] },
      { bufferView: 1, componentType: 5126, count: 3, type: 'VEC3' },
      { bufferView: 2, componentType: 5123, count: 3, type: 'SCALAR' },
    ],
    materials: [{ pbrMetallicRoughness: { baseColorFactor: [1, 0.5, 0.2, 1] } }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1 }, indices: 2, material: 0 }] }],
    nodes: [{ mesh: 0, translation: [2, 0, 0] }],
    scenes: [{ nodes: [0] }],
    scene: 0,
  };
  return `data:model/gltf+json,${encodeURIComponent(JSON.stringify(gltf))}`;
}

function skinnedTriangleGltfUrl(): string {
  const accessors = [
    { type: 'VEC3', count: 3, values: [0, 0, 0, 1, 0, 0, 0, 1, 0], min: [0, 0, 0], max: [1, 1, 0] },
    { type: 'VEC4', count: 3, values: Array<number>(12).fill(0), componentType: 5121 },
    { type: 'VEC4', count: 3, values: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0] },
    { type: 'SCALAR', count: 2, values: [0, 1], min: [0], max: [1] },
    { type: 'VEC3', count: 2, values: [0, 0, 0, 2, 0, 0] },
  ];
  const buffers = accessors.map(({ values, componentType }) =>
    Buffer.from((componentType === 5121 ? Uint8Array.from(values) : Float32Array.from(values)).buffer),
  );
  const bytes = Buffer.concat(buffers);
  let byteOffset = 0;
  const gltf = {
    asset: { version: '2.0' },
    buffers: [{ byteLength: bytes.length, uri: `data:application/octet-stream;base64,${bytes.toString('base64')}` }],
    bufferViews: buffers.map(({ length }) => {
      const view = { buffer: 0, byteOffset, byteLength: length };
      byteOffset += length;
      return view;
    }),
    accessors: accessors.map(({ type, count, componentType = 5126, min, max }, bufferView) => ({
      bufferView,
      componentType,
      type,
      count,
      min,
      max,
    })),
    meshes: [{ primitives: [{ attributes: { POSITION: 0, JOINTS_0: 1, WEIGHTS_0: 2 } }] }],
    nodes: [{ mesh: 0, skin: 0 }, {}],
    skins: [{ joints: [1] }],
    animations: [{
      name: 'slide',
      channels: [{ sampler: 0, target: { node: 1, path: 'translation' } }],
      samplers: [{ input: 3, output: 4 }],
    }],
    scenes: [{ nodes: [0, 1] }],
    scene: 0,
  };
  return `data:model/gltf+json,${encodeURIComponent(JSON.stringify(gltf))}`;
}

describe('ModelLayer', () => {
  it('直接传入的索引网格使用同一场景图渲染，并保留颜色和透明度', async () => {
    const device = new NullDevice({});
    const layer = new ModelLayer({
      data: { primitives: [{ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0], indices: [0, 1, 2], color: '#ff0000' }] },
      coordinates: [0, 0],
      opacity: 0.5,
    });
    const draw = vi.spyOn(ModelNode.prototype, 'draw').mockImplementation(function (this: ModelNode) {
      expect(this.model.indexBuffer?.byteLength).toBe(3 * Uint32Array.BYTES_PER_ELEMENT);
      expect(this.model.material?.shaderInputs.getUniformValues()?.pbrMaterial?.baseColorFactor)
        .toEqual([1, 0, 0, 0.5]);
      return true;
    });
    try {
      await layer.build({ device, viewport, invalidate: vi.fn() });
      const renderPass = device.beginRenderPass({});
      layer.draw(renderPass, viewport);
      renderPass.end();
      expect(draw).toHaveBeenCalledOnce();
    } finally {
      draw.mockRestore();
      layer.destroy();
      device.destroy();
    }
  });

  it('加载 glTF 并应用节点变换与基础材质色', async () => {
    const device = new NullDevice({});
    const layer = new ModelLayer({ data: triangleGltfUrl(), coordinates: [0, 0] });
    const draw = vi.spyOn(ModelNode.prototype, 'draw').mockImplementation(function (this: ModelNode) {
      const projection = this.model.shaderInputs.getUniformValues()?.pbrProjection;
      if (!projection) throw new Error('Expected pbrProjection uniforms');
      const { modelViewProjectionMatrix, modelMatrix } = projection;
      const expectedOrigin = new Matrix4(viewport.viewProjectionMatrix)
        .transform([256 + 2 * viewport.unitsPerMeter, 256, 0, 1]);
      expect((modelMatrix as number[])[12]).toBe(2);
      expect(Array.from(modelViewProjectionMatrix as number[]).slice(12)).toEqual(
        Array.from(expectedOrigin, (component) => expect.closeTo(component, 10)),
      );
      expect(this.model.material?.shaderInputs.getUniformValues()?.pbrMaterial?.baseColorFactor)
        .toEqual([1, 0.5, 0.2, 1]);
      return true;
    });
    const invalidate = vi.fn();
    try {
      await layer.build({ device, viewport, invalidate });
      const renderPass = device.beginRenderPass({});
      layer.draw(renderPass, viewport);
      renderPass.end();
      expect(draw).toHaveBeenCalledOnce();
      expect(invalidate).not.toHaveBeenCalled();
    } finally {
      draw.mockRestore();
      layer.destroy();
      device.destroy();
    }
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

  it.each([
    [{ coordinates: [0, 0, NaN] as [number, number, number] }, 'model.coordinates'],
    [{ scale: [1, Infinity, 1] as [number, number, number] }, 'model.scale'],
  ] as const)('rejects non-finite model placement %o', (placement, message) => {
    expect(() => new ModelLayer({
      data: { primitives: [{ positions: [0, 0, 0, 1, 0, 0, 0, 1, 0] }] },
      coordinates: [0, 0],
      ...placement,
    })).toThrow(message);
  });

  it('picks a model at its globe anchor', async () => {
    const device = new NullDevice({});
    const coordinates: [number, number, number] = [35, 25, 300];
    const view = new GlobeViewport({ longitude: 35, latitude: 25, zoom: 5, bearing: 0, pitch: 0 }, 640, 480);
    const layer = new ModelLayer({
      data: { primitives: [{ positions: [-1000, 0, -1000, 1000, 0, -1000, 0, 0, 1000] }] },
      coordinates,
      pickable: true,
    });
    try {
      await layer.build({ device, viewport: view, invalidate: vi.fn() });
      expect(layer.pick(view.project([coordinates[0], coordinates[1]], coordinates[2]), view)).toBe(0);
      expect(layer.pick(view.project([36, 25]), view)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('picks a model using the transform of its rendered mesh bounds', async () => {
    const device = new NullDevice({});
    const view = new WebMercatorViewport({ longitude: 0, latitude: 0, zoom: 15, bearing: 0, pitch: 0 }, 640, 480);
    const layer = new ModelLayer({
      data: { primitives: [{ positions: [-20, -20, 0, 20, -20, 0, 0, 20, 0] }] },
      coordinates: [0, 0],
      rotation: [-90, 0, 0],
      pickable: true,
    });
    try {
      await layer.build({ device, viewport: view, invalidate: vi.fn() });
      expect(layer.pick(view.project([0, 0]), view)).toBe(0);
      expect(layer.pick(view.project([0.005, 0]), view)).toBeNull();
    } finally {
      layer.destroy();
      device.destroy();
    }
  });

  it('按片段名循环播放并更新骨骼矩阵', async () => {
    const device = new NullDevice({});
    const layer = new ModelLayer({ data: skinnedTriangleGltfUrl(), coordinates: [0, 0], animation: 'slide' });
    const clock = vi.spyOn(performance, 'now').mockReturnValue(1000);
    const jointX: number[] = [];
    const draw = vi.spyOn(ModelNode.prototype, 'draw').mockImplementation(function (this: ModelNode) {
      const skin = this.model.shaderInputs.getUniformValues()?.skin;
      if (!skin) throw new Error('Expected skin uniforms');
      const { jointMatrix } = skin;
      if (!Array.isArray(jointMatrix) || typeof jointMatrix[12] !== 'number') {
        throw new Error('Expected joint matrix');
      }
      jointX.push(jointMatrix[12]);
      return true;
    });
    const invalidate = vi.fn();
    try {
      await layer.build({ device, viewport, invalidate });
      const renderPass = device.beginRenderPass({});
      for (const time of [1000, 1500, 2250]) {
        clock.mockReturnValue(time);
        layer.draw(renderPass, viewport);
      }
      renderPass.end();
      expect(jointX).toEqual([0, 1, 0.5]);
      expect(invalidate).toHaveBeenCalledTimes(3);
    } finally {
      clock.mockRestore();
      draw.mockRestore();
      layer.destroy();
      device.destroy();
    }
  });
});

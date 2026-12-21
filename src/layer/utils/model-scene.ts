import type { Device, RenderPass } from '@luma.gl/core';
import type { ModelNode } from '@luma.gl/engine';
import type { GLTFWithBuffers } from '@luma.gl/engine/gltf';
import { Matrix4 } from '@math.gl/core/matrix';
import { lngLatToWorld, MAX_LATITUDE } from '@math.gl/geospatial/web-mercator';
import type { RenderViewport } from '../../engine';
import { getLoaderRegistry } from '../../loader';
import { assert } from '../../utils/assert';
import { globePosition } from '../../utils/viewport';
import type { RGBA } from './attributes';
import { OVER_BLEND } from './blend';
import { modelDataToGLTF, type ModelData } from './model';
import { hitsModelBounds } from './model-picking';

export interface ModelSceneOptions {
  coordinates: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: RGBA;
  animation?: string;
}

/** Places a luma.gl glTF scene into the map's projection viewport. */
export async function loadModelScene(
  device: Device,
  input: string | ModelData,
  options: ModelSceneOptions,
  signal?: AbortSignal,
) {
  const dependencies = getLoaderRegistry().model;
  assert(dependencies, 'Import "@antv/l7/loaders/model" before adding a model layer');
  const { load, GLTFLoader, createScenegraphsFromGLTF, postProcessGLTF } = dependencies;
  const source = typeof input === 'string'
    ? await load(input, GLTFLoader, { core: { fetch: { signal } } }) as GLTFWithBuffers
    : modelDataToGLTF(input);
  signal?.throwIfAborted();
  const gltf = postProcessGLTF(source);
  const { animation } = options;
  assert(!animation || gltf.animations.some(({ name }) => name === animation), `glTF animation not found: ${animation}`);
  const { scenes, animator, destroy } = createScenegraphsFromGLTF(device, gltf, {
    modelOptions: { parameters: { ...OVER_BLEND, depthFormat: 'depth24plus-stencil8' } },
  });
  const root = scenes[source.json.scene ?? 0];
  if (animation) animator.selectClip(animation);
  const start = performance.now();
  const [longitude, latitude, altitude] = options.coordinates;
  const [x, y] = lngLatToWorld([longitude, Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latitude))]);
  const [rx, ry, rz] = options.rotation;
  const transform = new Matrix4().rotateX(Math.PI / 2).rotateZ(rz).rotateY(ry).rotateX(rx).scale(options.scale);
  const materials = new Set<NonNullable<ModelNode['model']['material']>>();
  root.traverse((node) => {
    if (!(node instanceof dependencies.ModelNode)) return;
    if (node.model.material) materials.add(node.model.material);
    node.model.shaderInputs.setProps({
      lighting: {
        useByteColors: false,
        lights: [
          { type: 'ambient', color: [1, 1, 1], intensity: 0.55 },
          { type: 'directional', color: [1, 1, 1], direction: [0.45, -0.65, -1], intensity: 1 },
        ],
      },
    });
  });
  for (const material of materials) {
    const color = (material.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor ?? [1, 1, 1, 1]) as RGBA;
    material.setProps({ pbrMaterial: { baseColorFactor: color.map((channel, i) => channel * options.color[i]) } });
  }

  const project = (viewport: RenderViewport) => {
    const units = viewport.unitsPerMeter;
    const worldX = x - Math.round((x - viewport.centerWorld[0]) / 512) * 512;
    // Lighting uses meter coordinates centered on the model anchor, avoiding Mercator rounding that would distort geometry normals.
    const projection = new Matrix4(viewport.viewProjectionMatrix);
    if (viewport.projection === 'globe') {
      const [nx, ny, nz] = globePosition([longitude, latitude]);
      const lon = longitude * Math.PI / 180;
      const ex = -Math.sin(lon);
      const ey = Math.cos(lon);
      const radius = 1 + altitude * units;
      projection.translate([nx * radius, ny * radius, nz * radius]).multiplyRight([
        ex, ey, 0, 0,
        -nz * ey, nz * ex, nx * ey - ny * ex, 0,
        nx, ny, nz, 0,
        0, 0, 0, 1,
      ]);
    } else {
      const anchor = viewport.projection === 'cartesian'
        ? [longitude, latitude, altitude * units]
        : [worldX, y, altitude * units];
      projection.translate(anchor);
    }
    projection.scale(units);
    return projection;
  };

  return {
    draw(renderPass: RenderPass, viewport: RenderViewport) {
      if (animation) animator.setTime(performance.now() - start);
      const projection = project(viewport);
      // Perspective projection maps the camera origin to clip-space [0, 0, z, 0].
      const inverse = projection.clone().invert();
      const eye = viewport.projection
        ? inverse.transform([0, 0, -1, 1])
        : inverse.transform([0, 0, 1, 0]);
      const camera = [eye[0] / eye[3], eye[1] / eye[3], eye[2] / eye[3]];
      root.traverse((node, { worldMatrix }) => {
        if (!(node instanceof dependencies.ModelNode)) return;
        const modelMatrix = worldMatrix.clone().multiplyRight(node.matrix);
        node.model.shaderInputs.setProps({
          pbrProjection: {
            modelMatrix,
            modelViewProjectionMatrix: projection.clone().multiplyRight(modelMatrix),
            normalMatrix: modelMatrix.clone().invert().transpose(),
            camera,
          },
        });
        node.draw(renderPass);
      }, { worldMatrix: transform });
    },
    pick(pixel: [number, number], viewport: RenderViewport): boolean {
      const projection = project(viewport);
      const x = pixel[0] / viewport.width * 2 - 1;
      const y = 1 - pixel[1] / viewport.height * 2;
      let hit = false;
      root.traverse((node, { worldMatrix }) => {
        if (hit || !(node instanceof dependencies.ModelNode)) return;
        const bounds = node.getBounds();
        if (!bounds) return;
        const inverse = projection.clone().multiplyRight(worldMatrix).multiplyRight(node.matrix).invert();
        hit = hitsModelBounds(inverse, x, y, bounds);
      }, { worldMatrix: transform });
      return hit;
    },
    destroy,
  };
}

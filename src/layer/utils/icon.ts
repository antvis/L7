import { assert } from '../../utils/assert';

export interface IconMapping {
  x: number;
  y: number;
  width: number;
  height: number;
  anchorX?: number;
  anchorY?: number;
}

export interface IconFrames {
  uvRects: Float32Array;
  layouts: Float32Array;
}

/** Icon name → atlas UV and size/anchor layout. */
export function buildIconFrames(
  names: string[],
  mapping: Record<string, IconMapping>,
  atlasWidth: number,
  atlasHeight: number,
): IconFrames {
  const uvRects = new Float32Array(names.length * 4);
  const layouts = new Float32Array(names.length * 3);
  names.forEach((name, index) => {
    const frame = mapping[name];
    assert(frame, `Icon missing from iconMapping: ${name}`);
    assert(!(frame.width <= 0 || frame.height <= 0), `iconMapping.${name} requires positive width and height`);
    uvRects.set([
      frame.x / atlasWidth,
      frame.y / atlasHeight,
      (frame.x + frame.width) / atlasWidth,
      (frame.y + frame.height) / atlasHeight,
    ], index * 4);
    layouts.set([
      frame.width / frame.height,
      (frame.anchorX ?? frame.width / 2) / frame.width,
      (frame.anchorY ?? frame.height / 2) / frame.height,
    ], index * 3);
  });
  return { uvRects, layouts };
}

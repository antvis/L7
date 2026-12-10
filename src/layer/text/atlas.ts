import TinySDF from '@mapbox/tiny-sdf';

/** 字形图集单元（atlas 像素坐标 + 推进宽）。 */
export interface GlyphCell {
  x: number;
  y: number;
  width: number;
  height: number;
  glyphLeft: number;
  glyphTop: number;
  glyphHeight: number;
  advance: number;
}

/** 货架装箱：逐项左到右排满换行，返回 atlas 尺寸与各项位置。 */
export function packShelf(
  items: { width: number; height: number }[],
  atlasWidth: number,
): { positions: [number, number][]; atlasHeight: number } {
  const positions: [number, number][] = [];
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  for (const item of items) {
    if (x + item.width > atlasWidth && x > 0) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    positions.push([x, y]);
    x += item.width;
    rowHeight = Math.max(rowHeight, item.height);
  }
  return { positions, atlasHeight: y + rowHeight };
}

/**
 * 字形图集：字符集 → tiny-sdf SDF 字形单元 → 货架装箱 → 单张纹理。
 * 使用 @mapbox/tiny-sdf 提供的字形边界、轴承与推进量，保持基线对齐。
 * 仅浏览器可用（依赖 canvas 2D），在 Layer.build（异步）中调用。
 */
export function buildTextAtlas(
  chars: string[],
  options: { fontSize: number; fontFamily: string; fontWeight: string },
  atlasWidth = 512,
): {
  cells: Map<string, GlyphCell>;
  width: number;
  height: number;
  /** SDF 采样缓冲（字形在单元内的左/上留白），布局时用于对齐 */
  buffer: number;
  texture: HTMLCanvasElement;
} {
  const buffer = Math.ceil(options.fontSize / 8);
  const sdf = new TinySDF({
    fontSize: options.fontSize,
    buffer,
    radius: 8,
    cutoff: 0.25,
    fontFamily: options.fontFamily,
    fontWeight: options.fontWeight,
  });
  const unique = [...new Set(chars)];
  const glyphs = unique.map((character) => sdf.draw(character));
  const { positions, atlasHeight } = packShelf(
    glyphs.map((glyph) => ({ width: glyph.width, height: glyph.height })),
    atlasWidth,
  );
  const canvas = document.createElement('canvas');
  canvas.width = atlasWidth;
  canvas.height = Math.max(1, atlasHeight);
  const ctx = canvas.getContext('2d')!;

  const cells = new Map<string, GlyphCell>();
  unique.forEach((ch, i) => {
    const glyph = glyphs[i];
    const [x, y] = positions[i];
    const image = ctx.createImageData(glyph.width, glyph.height);
    for (let index = 0; index < glyph.data.length; index++) {
      const value = glyph.data[index];
      image.data[index * 4] = value;
      image.data[index * 4 + 1] = value;
      image.data[index * 4 + 2] = value;
      image.data[index * 4 + 3] = 255;
    }
    ctx.putImageData(image, x, y);
    cells.set(ch, {
      x,
      y,
      width: glyph.width,
      height: glyph.height,
      glyphLeft: glyph.glyphLeft,
      glyphTop: glyph.glyphTop,
      glyphHeight: glyph.glyphHeight,
      advance: glyph.glyphAdvance,
    });
  });
  return { cells, width: canvas.width, height: canvas.height, buffer, texture: canvas };
}

/** 文本在 atlas 字号系下的总推进宽。 */
export function totalAdvance(text: string, cells: Map<string, GlyphCell>): number {
  let width = 0;
  for (const ch of text) {
    width += cells.get(ch)?.advance ?? 0;
  }
  return width;
}

/** 将整行字形的可见包围盒对齐到垂直锚点，返回基线 y。 */
export function centeredBaseline(text: string, cells: Map<string, GlyphCell>, anchor = 0.5): number {
  let top = 0;
  let bottom = 0;
  for (const character of text) {
    const cell = cells.get(character);
    if (!cell) continue;
    top = Math.max(top, cell.glyphTop);
    bottom = Math.max(bottom, cell.glyphHeight - cell.glyphTop);
  }
  return top - (top + bottom) * anchor;
}

import TinySDF from '@mapbox/tiny-sdf';

/** Glyph atlas cell (atlas pixel coordinates + advance width). */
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

/** Shelf packing: fills rows left to right with wrapping; returns the atlas size and each item's position. */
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
 * Glyph atlas: character set → tiny-sdf SDF glyph cells → shelf packing → a single texture.
 * Uses glyph bounds, bearings and advances from @mapbox/tiny-sdf to keep the baseline aligned.
 * Browser-only (depends on canvas 2D); invoked in Layer.build (async).
 */
export function buildTextAtlas(
  chars: string[],
  options: { fontSize: number; fontFamily: string; fontWeight: string },
  atlasWidth = 512,
): {
  cells: Map<string, GlyphCell>;
  width: number;
  height: number;
  /** SDF sampling buffer (left/top padding of the glyph within its cell), used for alignment during layout */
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

/** Total advance width of the text in the atlas font size. */
export function totalAdvance(text: string, cells: Map<string, GlyphCell>): number {
  let width = 0;
  for (const ch of text) {
    width += cells.get(ch)?.advance ?? 0;
  }
  return width;
}

/** Aligns the visible bounding box of a full line of glyphs to the vertical anchor; returns the baseline y. */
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

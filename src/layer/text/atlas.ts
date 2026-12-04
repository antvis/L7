import TinySDF from 'tiny-sdf';

/** 字形图集单元（atlas 像素坐标 + 推进宽）。 */
export interface GlyphCell {
  x: number;
  y: number;
  /** 单元为正方形（fontSize + 2×buffer），字形绘制在单元中央 */
  size: number;
  /** 字符推进宽（px，atlas 字号系） */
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
 * tiny-sdf 1.x 无字形轴承/推进量，推进宽用 measureText 自行测量，
 * 字形单元正方形且字形绘制于中央，布局按单元中心对齐。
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
  const sdf = new TinySDF(options.fontSize, buffer, 8, 0.25, options.fontFamily);
  const font = `${options.fontWeight} ${options.fontSize}px ${options.fontFamily}`;
  // tiny-sdf 构造后不重置 ctx.font，覆写以支持字重
  if (options.fontWeight !== 'normal') sdf.ctx.font = font;

  // 推进量测量（与图集同字号系）
  const measureCanvas = document.createElement('canvas');
  const measure = measureCanvas.getContext('2d')!;
  measure.font = font;

  const cellSize = options.fontSize + buffer * 2;
  const unique = [...new Set(chars)];
  const { positions, atlasHeight } = packShelf(
    unique.map(() => ({ width: cellSize, height: cellSize })),
    atlasWidth,
  );
  const canvas = document.createElement('canvas');
  canvas.width = atlasWidth;
  canvas.height = Math.max(1, atlasHeight);
  const ctx = canvas.getContext('2d')!;

  const cells = new Map<string, GlyphCell>();
  unique.forEach((ch, i) => {
    const [x, y] = positions[i];
    ctx.putImageData(sdf.draw(ch), x, y);
    cells.set(ch, {
      x,
      y,
      size: cellSize,
      advance: measure.measureText(ch).width,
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

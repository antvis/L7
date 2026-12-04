/** tiny-sdf 1.x（位置参数构造 + draw() 返回 ImageData）的最小类型面。 */
declare module 'tiny-sdf' {
  class TinySDF {
    constructor(
      fontSize?: number,
      buffer?: number,
      radius?: number,
      cutoff?: number,
      fontFamily?: string,
    );
    /** SDF 字形：字形内值高，边缘在 255 × (1 - cutoff)，alpha 通道为 255。 */
    draw(char: string): ImageData;
    /** 2D 上下文（可用于覆写字重等 font 属性）。 */
    ctx: CanvasRenderingContext2D;
  }
  export = TinySDF;
}

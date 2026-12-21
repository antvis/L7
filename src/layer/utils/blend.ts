/**
 * Standard over-blending parameters (used uniformly by all Models drawn to the screen).
 *
 * In luma v10, blend is off (replace mode) when no blending parameters are passed explicitly, so source pixels
 * and the alpha channel overwrite the target entirely — transparent/semi-transparent pixels punch through already-drawn layers,
 * letting the basemap show through (visible only when stacked over opaque layers).
 *
 * RGB uses standard over compositing with (SRC_ALPHA, 1-SRC_ALPHA);
 * the alpha channel uses (ONE, 1-SRC_ALPHA) so the target opacity is monotonically non-decreasing —
 * already-opaque regions stay opaque, and later layers can only add opacity.
 *
 * The canvas uses premultipliedAlpha: true, so blended RGB is already alpha-multiplied
 * and composites with the basemap or page background. Accumulative blending (e.g. heatmap splat FBO accumulation) needs its own configuration.
 */
export const OVER_BLEND = {
  blend: true,
  blendColorOperation: 'add',
  blendColorSrcFactor: 'src-alpha',
  blendColorDstFactor: 'one-minus-src-alpha',
  blendAlphaOperation: 'add',
  blendAlphaSrcFactor: 'one',
  blendAlphaDstFactor: 'one-minus-src-alpha',
  stencilReadMask: 0xff,
  stencilWriteMask: 0,
  stencilCompare: 'equal',
} as const;

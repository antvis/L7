/**
 * 标准 over 混合参数（所有绘制到屏幕的 Model 统一使用）。
 *
 * luma v10 不显式传混合参数时 blend 关闭（replace 模式），源像素会连同
 * alpha 通道整体覆写目标——透明/半透明像素会把已绘制图层写穿，底图
 * 从画布透出（仅叠在不透明图层上时可见）。
 *
 * RGB 用 (SRC_ALPHA, 1-SRC_ALPHA) 标准 over 合成；
 * alpha 通道用 (ONE, 1-SRC_ALPHA) 保证目标不透明度单调不减——
 * 已不透明的区域保持不透明，后续图层只能增不透明度。
 *
 * 画布按 luma 默认 premultipliedAlpha: false 创建，配合直出 alpha 的
 * fragment 输出即为正确合成。累积型混合（如 heatmap splat 的 FBO 累积）
 * 不适用本参数，需单独配置。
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

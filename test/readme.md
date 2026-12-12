# 测试目录

- `unit/`：按被测源码的目录和文件名组织，例如 `src/layer/point/point-layer.ts` 对应 `test/unit/layer/point/point-layer.test.ts`。纯逻辑优先用 Node.js；只有共享辅助代码需要导出时才建 `index.ts`。
- `visual/`：验证 Chromium 渲染结果，使用 VisualCI 整图对比或 Vitest 像素断言。截图用例放在 `visual/fixture/cases/`。
- `issue/`：仅放无法归到单个源码模块的回归用例。标明 Issue 编号，以最小场景断言修复后的行为。

## 截图用例

- 每个场景独立命名导出 `createCase`，不导入其他场景或共享场景辅助函数。固定本地数据、相机、动画状态和就绪条件，不依赖在线 SDK、瓦片或密钥。
- 源码和 PNG 同名，使用 `<分类>-<对象>-<场景>`，如 `layer-line-basic`；全配置用 `-full`，互斥配置分开截图。回调、缓存和交互等行为另写断言。

## 本地运行

- 单测：`npm test -- test/unit`
- 生成截图：`CAPTURE_SCREENSHOTS=1 npm test -- test/visual/screenshot.test.ts`，输出到 `test-results/visual/screenshots/`。

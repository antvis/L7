# 测试目录

- `unit/`：验证源码模块的输入、输出和边界行为。测试按 `src` 的目录和文件名组织，纯逻辑优先在 Node.js 中验证。
- `visual/`：验证 Chromium 中的渲染结果，包括 VisualCI 整图对比和 Vitest 像素断言。截图场景放在 `visual/fixture/cases/`，使用固定的本地数据、相机和动画状态。
- `issue/`：存放不适合归到单个模块的 Issue 回归测试。用例应尽量小，标明 Issue 编号，并断言修复后的行为。

## 截图覆盖

| 前缀 | 已覆盖 | 不做整图基线 |
| --- | --- | --- |
| `basemap-` | MapLibre 本地样式、`none`、`simple`、`globe` | 高德、天地图、百度、腾讯、Google 和在线 Mapbox 样式依赖外部 SDK、瓦片或密钥。 |
| `layer-` | 22 种公开图层均有基础和 `-full` 场景，并覆盖遮罩模式、图层顺序、可见性和缩放范围。 | 回调、缓存行为与播放过程不由单张截图判断。 |
| `data-` | GeoJSON 对象、URL、字节、GeoArrow 和 `LayerSpec` JSON 恢复；GeoTIFF、GLB、PLY、MVT、栅格图片和瓦片在对应图层截图中覆盖。 | CSV/行式 JSON 需由应用转换；这里不为每个站点示例或每个文件变体留图。 |
| `component-` | Control、Popup、Scale 的基础及全配置场景；另有只读控制。 | 控件点击、更新和导出接口另用行为或像素测试验证。 |

每个截图用例在 `visual/fixture/cases/` 下有一个同名文件并命名导出 `createCase`。源码和 PNG 都使用 `<分类>-<对象>-<场景>`，例如 `layer-line-basic.ts` 生成 `layer-line-basic.png`，全配置使用 `-full`。每个用例独立声明底图、数据、被测配置和异步就绪条件，不导入其他用例或共享的场景辅助函数。优先使用能在图上看出差别的非默认值；互斥配置分场景截图。CI 沿用现有 VisualCI 上传流程；更名后会建立新基线。

本地生成：`CAPTURE_SCREENSHOTS=1 npm test -- test/visual/screenshot.test.ts`，输出至 `test-results/visual/screenshots/`。

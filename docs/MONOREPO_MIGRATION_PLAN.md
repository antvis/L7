# L7 Monorepo 合并方案 - 去除依赖注入

> 文档版本：v2.0  
> 作者：架构重构  
> 日期：2025-07-02

> **重要说明**：本方案将创建全新目录 `l7/` 作为重构项目，重构完成后删除原 `packages/` 等所有旧代码。

```
📁 项目结构变化

重构前：                              重构后：
/L7                                   /L7
├── packages/                         ├── l7/             ← 新项目目录
│   ├── core/                         │   ├── src/
│   ├── layers/                      │   │   ├── core/
│   ├── maps/                        │   │   ├── layers/
│   └── ...                          │   │   ├── maps/
├── site/                            │   │   └── ...
├── examples/                        │   ├── package.json
└── ...                              │   └── tsconfig.json
                                                   
                                  (重构完成后删除 packages/ 等旧目录)
```

---

## 目录

1. [背景与目标](#1-背景与目标)
2. [当前架构分析](#2-当前架构分析)
3. [合并方案设计](#3-合并方案设计)
4. [目录结构设计](#4-目录结构设计)
5. [依赖注入去除方案](#5-依赖注入去除方案)
6. [exports 子路径导出设计](#6-exports-子路径导出设计)
7. [迁移步骤与时间表](#7-迁移步骤与时间表)
8. [兼容性设计](#8-兼容性设计)
9. [风险与回滚方案](#9-风险与回滚方案)

---

## 1. 背景与目标

### 1.1 背景

当前 L7 采用 Monorepo 架构，包含 12 个内部包：

```
@antv/l7              # 主入口
@antv/l7-core         # 核心层（服务接口、依赖注入）
@antv/l7-utils        # 工具层
@antv/l7-map          # 地图类型
@antv/l7-maps         # 地图适配器
@antv/l7-renderer     # WebGL 渲染器
@antv/l7-source       # 数据源
@antv/l7-layers       # 图层实现
@antv/l7-scene        # 场景管理
@antv/l7-component    # UI 组件
@antv/l7-three        # 3D 扩展
@antv/l7-test-utils   # 测试工具（private）
```

存在的问题：
- 多包依赖管理复杂
- 构建配置分散（10+ 个 package.json）
- 依赖注入模式增加了学习成本
- 跨包类型检查需要 `skipLibCheck`

### 1.2 目标

1. **合并为单包** - 保留 `@antv/l7` 一个包
2. **去除依赖注入** - 使用直接 import + 单例模式
3. **保持向后兼容** - 通过 exports 配置
4. **简化开发体验** - 单项目直接开发调试

---

## 2. 当前架构分析

### 2.1 依赖注入使用现状

当前 L7 使用 `inversify.config.ts` 创建服务容器：

```typescript
// packages/core/src/inversify.config.ts

export function createSceneContainer(): L7Container {
  const shaderModuleService = new ShaderModuleService();
  const debugService = new DebugService();
  const cameraService = new CameraService();
  // ... 共 20+ 个服务

  const container: L7Container = {
    id: `${sceneIdCounter++}`,
    shaderModuleService,
    debugService,
    layerService: new LayerService(container),  // 懒绑定
    // ...
  };

  return container;
}
```

**L7Container 包含的服务**：

| 服务 | 类型 | 说明 |
|------|------|------|
| globalConfigService | IGlobalConfigService | 全局配置 |
| shaderModuleService | IShaderModuleService | 着色器模块 |
| layerService | ILayerService | 图层管理 |
| debugService | IDebugService | 调试服务 |
| rendererService | IRendererService | WebGL 渲染 |
| sceneService | ISceneService | 场景管理 |
| cameraService | ICameraService | 相机控制 |
| coordinateSystemService | ICoordinateSystemService | 坐标系统 |
| interactionService | InteractionService | 交互服务 |
| mapService | IMapService | 地图适配 |
| fontService | IFontService | 字体服务 |
| iconService | IIconService | 图标服务 |
| markerService | IMarkerService | 标记服务 |
| popupService | IPopupService | 弹出框服务 |
| controlService | IControlService | 控件服务 |
| pickingService | IPickingService | 拾取服务 |
| styleAttributeService | IStyleAttributeService | 样式属性 |

### 2.2 服务间的依赖关系

```
LayerService ──────► RendererService
      │                    │
      └──────┬─────────────┘
             ▼
      LayerContainer
      (每个图层独立的容器)
```

### 2.3 为什么需要依赖注入？

1. **解决 Monorepo 包间循环依赖**
2. **实现图层间的服务隔离**
3. **支持服务懒加载**

---

## 3. 合并方案设计

### 3.1 包合并策略

| 原包 | 合并后目录 | 理由 |
|------|-----------|------|
| @antv/l7-utils | `src/utils/` | 纯工具函数，无业务依赖 |
| @antv/l7-core | `src/core/` | 服务接口定义，改为模块导出 |
| @antv/l7-map | `src/maps/types/` | 地图类型定义，并入 maps |
| @antv/l7-maps | `src/maps/` | 地图适配器 |
| @antv/l7-renderer | `src/renderer/` | WebGL 渲染实现 |
| @antv/l7-source | `src/source/` | 数据源处理 |
| @antv/l7-layers | `src/layers/` | 图层实现（最大包） |
| @antv/l7-scene | `src/scene/` | 场景管理 |
| @antv/l7-component | `src/component/` | UI 组件 |
| @antv/l7 | `src/` | 主入口 |
| @antv/l7-three | **保持独立** | 独立发布，版本节奏不同 |

### 3.2 three 包处理决策

**建议：保持独立**

理由：
- Three.js 版本可能独立更新
- 3D 功能是可选扩展，非核心
- 用户可以选择不安装 three

```typescript
// three 包仍然独立
dependencies: {
  three: "0.182.0",
  "@antv/l7": "workspace:*"  // 依赖主包
}
```

---

## 4. 目录结构设计

### 4.1 合并后的目录结构

```
/L7                                    # 根目录（重构前后不变）
├── l7/                                # 🚀 新项目目录（重构项目）
│   ├── package.json              # 单个 package.json
│   ├── tsconfig.json             # 单一 TypeScript 配置
│   ├── src/
│   ├── index.ts              # 主入口：export * from './core'
│   │
│   ├── utils/                # @antv/l7-utils (29 files, 3.8k lines)
│   │   ├── index.ts
│   │   ├── ajax.ts
│   │   ├── color.ts
│   │   ├── dom.ts
│   │   ├── geo.ts
│   │   └── ...
│   │
│   ├── core/                 # @antv/l7-core (9.5k lines)
│   │   ├── index.ts
│   │   ├── services/         # 服务接口定义
│   │   │   ├── asset/
│   │   │   ├── camera/
│   │   │   ├── component/
│   │   │   ├── config/
│   │   │   ├── coordinate/
│   │   │   ├── debug/
│   │   │   ├── interaction/
│   │   │   ├── layer/
│   │   │   ├── map/
│   │   │   ├── renderer/
│   │   │   ├── scene/
│   │   │   ├── shader/
│   │   │   └── source/
│   │   ├── types/            # 类型定义
│   │   └── shaders/          # GLSL 着色器
│   │
│   ├── maps/                 # @antv/l7-maps + @antv/l7-map (13.5k lines)
│   │   ├── index.ts
│   │   ├── types/            # 原 map 包
│   │   │   └── index.ts
│   │   ├── gaode.ts          # 高德地图
│   │   ├── baidu.ts          # 百度地图
│   │   ├── tencent.ts        # 腾讯地图
│   │   ├── mapbox.ts         # Mapbox
│   │   ├── maplibre.ts       # MapLibre
│   │   ├── google.ts         # Google Maps
│   │   ├── tianditu.ts       # 天地图
│   │   └── utils/
│   │
│   ├── renderer/             # @antv/l7-renderer (3.2k lines)
│   │   ├── index.ts
│   │   ├── DeviceRendererService.ts
│   │   ├── ReglRendererService.ts
│   │   └── regl/             # WebGL 实现
│   │
│   ├── source/               # @antv/l7-source (3.3k lines)
│   │   ├── index.ts
│   │   ├── base-source.ts
│   │   ├── factory.ts
│   │   ├── parser/
│   │   ├── transform/
│   │   └── utils/
│   │
│   ├── layers/               # @antv/l7-layers (19.3k lines) - 最大包
│   │   ├── index.ts
│   │   ├── core/             # BaseLayer, BaseModel
│   │   ├── point/            # PointLayer, BubbleLayer, etc.
│   │   ├── line/             # LineLayer, ArcLayer
│   │   ├── polygon/          # PolygonLayer, FillLayer
│   │   ├── heatmap/          # HeatmapLayer
│   │   ├── raster/           # RasterLayer
│   │   ├── tile/             # TileLayer
│   │   ├── citybuilding/     # CityBuildingLayer
│   │   ├── wind/             # WindLayer
│   │   ├── plugins/          # 图层插件
│   │   └── utils/
│   │
│   ├── scene/                # @antv/l7-scene (0.8k lines)
│   │   └── index.ts          # Scene 类
│   │
│   ├── component/            # @antv/l7-component (4.9k lines)
│   │   ├── index.ts
│   │   ├── control/          # Zoom, Scale, Logo, etc.
│   │   ├── popup/            # Popup
│   │   ├── marker/           # Marker, MarkerLayer
│   │   └── interface/
│   │
│   ├── three/                # 注意：这是 src 下的目录，不是 @antv/l7-three
│   │   └── index.ts
│   │
│   └── global/               # 全局单例服务
│       ├── index.ts
│       └── services.ts
│
└── __tests__/                # 测试文件
```

### 4.2 代码量分布

| 目录 | 文件数 | 代码行数 | 占比 |
|------|--------|----------|------|
| `layers/` | 134 | 19,317 | 32.4% |
| `core/` | 77 | 9,475 | 15.9% |
| `maps/` | 85 | 14,527 | 24.4% |
| `component/` | 28 | 4,881 | 8.2% |
| `utils/` | 29 | 3,871 | 6.5% |
| `source/` | 39 | 3,331 | 5.6% |
| `renderer/` | 23 | 3,219 | 5.4% |
| `scene/` | 5 | 815 | 1.4% |
| `three/` | 4 | 468 | 0.8% |
| **总计** | **424** | **59,604** | 100% |

---

## 5. 依赖注入去除方案

### 5.1 目标

将服务 locator 模式改为直接 import 模式。

### 5.2 方案：服务单例 + 直接 Import

**步骤 1：将服务类直接导出**

```typescript
// Before: packages/core/src/index.ts
export { createSceneContainer } from './inversify.config';

// After: src/core/index.ts
export { SceneService } from './services/scene/SceneService';
export { LayerService } from './services/layer/LayerService';
export { RendererService } from './renderer/ReglRendererService';
```

**步骤 2：创建全局服务单例**

```typescript
// src/global/services.ts

import { SceneService } from '../core/services/scene/SceneService';
import { LayerService } from '../core/services/layer/LayerService';
import { RendererService } from '../renderer/ReglRendererService';
import { CameraService } from '../core/services/camera/CameraService';
// ... 其他服务

class GlobalServiceContainer {
  private static instance: GlobalServiceContainer;

  public sceneService: SceneService;
  public layerService: LayerService;
  public rendererService: RendererService;
  public cameraService: CameraService;
  // ... 其他服务

  private constructor() {
    // 初始化所有服务
    this.cameraService = new CameraService();
    this.rendererService = new RendererService();
    this.sceneService = new SceneService(this);
    this.layerService = new LayerService(this);
  }

  public static getInstance(): GlobalServiceContainer {
    if (!GlobalServiceContainer.instance) {
      GlobalServiceContainer.instance = new GlobalServiceContainer();
    }
    return GlobalServiceContainer.instance;
  }
}

export const globalServices = GlobalServiceContainer.getInstance();
```

**步骤 3：场景级别隔离**

对于需要隔离的场景（如每个图层独立的服务实例），使用工厂函数：

```typescript
// src/core/factories.ts

import type { SceneConfig } from './types';

export function createSceneServices(config: SceneConfig) {
  return {
    cameraService: new CameraService(),
    rendererService: new RendererService(),
    sceneService: new SceneService(config),
    layerService: new LayerService(),
  };
}

export function createLayerServices(sceneServices: ServicesContainer) {
  return {
    styleAttributeService: new StyleAttributeService(
      sceneServices.rendererService
    ),
    // 每个图层独立的样式服务
  };
}
```

### 5.3 具体迁移映射

| 原 L7Container 字段 | 迁移方式 | 代码位置 |
|---------------------|----------|----------|
| globalConfigService | 单例 | `src/global/GlobalConfigService.ts` |
| shaderModuleService | 直接 import | `src/core/services/shader/ShaderModuleService.ts` |
| layerService | 工厂函数 | `src/core/factories.ts` |
| debugService | 单例 | `src/global/DebugService.ts` |
| rendererService | 工厂函数 | `src/renderer/ReglRendererService.ts` |
| sceneService | 工厂函数 | `src/scene/Scene.ts` |
| cameraService | 工厂函数 + 插件 | `src/core/services/camera/CameraService.ts` |
| coordinateSystemService | 单例 | `src/core/services/coordinate/CoordinateSystemService.ts` |
| interactionService | 工厂函数 | `src/core/services/interaction/InteractionService.ts` |
| mapService | 工厂函数 | `src/maps/BaseMapService.ts` |
| fontService | 单例 | `src/core/services/asset/FontService.ts` |
| iconService | 单例 | `src/core/services/asset/IconService.ts` |
| markerService | 单例 | `src/core/services/component/MarkerService.ts` |
| popupService | 单例 | `src/core/services/component/PopupService.ts` |
| controlService | 单例 | `src/core/services/component/ControlService.ts` |
| pickingService | 工厂函数 | `src/core/services/interaction/PickingService.ts` |
| styleAttributeService | 工厂函数 | `src/core/services/layer/StyleAttributeService.ts` |

### 5.4 图层隔离方案

原：通过 `createLayerContainer` 创建隔离的容器

```typescript
// Before
const layerContainer = createLayerContainer(sceneContainer);
layer.setContainer(layerContainer);
```

新：通过工厂函数创建独立服务

```typescript
// After
function createLayerServices(rendererService: IRendererService) {
  return {
    styleAttributeService: new StyleAttributeService(rendererService),
    // 其他图层级别服务
  };
}

// 在 Layer 基类中使用
class BaseLayer {
  private layerServices: LayerServices;

  constructor() {
    this.layerServices = createLayerServices(this.rendererService);
  }
}
```

---

## 6. exports 子路径导出设计

### 6.1 package.json exports 配置

```json
{
  "name": "@antv/l7",
  "version": "2.29.0",
  "description": "A Large-scale WebGL-powered Geospatial Data Visualization",
  "main": "dist/l7.umd.js",
  "module": "dist/l7.esm.js",
  "types": "dist/index.d.ts",
  "unpkg": "dist/l7.js",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/l7.esm.js",
      "require": "./dist/l7.umd.js"
    },
    "./utils": {
      "types": "./dist/utils/index.d.ts",
      "import": "./dist/utils/index.js"
    },
    "./core": {
      "types": "./dist/core/index.d.ts",
      "import": "./dist/core/index.js"
    },
    "./maps": {
      "types": "./dist/maps/index.d.ts",
      "import": "./dist/maps/index.js"
    },
    "./maps/gaode": {
      "types": "./dist/maps/gaode.d.ts",
      "import": "./dist/maps/gaode.js"
    },
    "./maps/mapbox": {
      "types": "./dist/maps/mapbox.d.ts",
      "import": "./dist/maps/mapbox.js"
    },
    "./renderer": {
      "types": "./dist/renderer/index.d.ts",
      "import": "./dist/renderer/index.js"
    },
    "./source": {
      "types": "./dist/source/index.d.ts",
      "import": "./dist/source/index.js"
    },
    "./layers": {
      "types": "./dist/layers/index.d.ts",
      "import": "./dist/layers/index.js"
    },
    "./scene": {
      "types": "./dist/scene/index.d.ts",
      "import": "./dist/scene/index.js"
    },
    "./component": {
      "types": "./dist/component/index.d.ts",
      "import": "./dist/component/index.js"
    }
  },
  "sideEffects": [
    "**/*.css",
    "**/*.less"
  ],
  "files": [
    "dist",
    "!dist/report.html"
  ]
}
```

### 6.2 用户使用方式对比

**方式 A：全量引入（推荐）**

```typescript
import { Scene, PointLayer } from '@antv/l7';

const scene = new Scene({ ... });
const layer = new PointLayer();
scene.addLayer(layer);
```

**方式 B：按需引入（保持兼容）**

```typescript
import { Scene } from '@antv/l7/scene';
import { PointLayer } from '@antv/l7/layers';
import { GAode2Layer } from '@antv/l7/maps/gaode';

const scene = new Scene({ ... });
const layer = new PointLayer();
scene.addLayer(layer);
```

**方式 C：直接引入内部模块**

```typescript
import { SceneService } from '@antv/l7/core';
import { ReglRendererService } from '@antv/l7/renderer';
```

---

## 7. 迁移步骤与时间表

### 7.1 阶段一：项目初始化（第 1 周）

> **注意**：所有代码将在 `l7/` 目录中全新创建，**不修改**现有 `packages/` 等目录。

- [ ] 在 `l7/` 目录初始化新项目
- [ ] 创建基础配置文件（package.json, tsconfig.json 等）
- [ ] 配置构建工具（ESBuild / Rollup / Vite）
- [ ] 设计目录结构
- [ ] 创建 `.gitignore` 和基础配置文件

### 7.2 阶段二：核心代码迁移（第 2 周）

> **注意**：从 `packages/` 复制代码到 `l7/src/`，并移除依赖注入相关代码。

- [ ] 创建 `l7/src/utils/` 目录（从 utils 迁移）
- [ ] 创建 `l7/src/core/` 目录（服务接口定义）
- [ ] 创建 `l7/src/global/` 目录（全局服务单例）
- [ ] 创建 `l7/src/maps/` 目录（从 maps + map 迁移）
- [ ] 创建 `l7/src/renderer/` 目录（从 renderer 迁移）

### 7.3 阶段三：业务代码迁移（第 3 周）

- [ ] 创建 `l7/src/source/` 目录（从 source 迁移）
- [ ] 创建 `l7/src/layers/` 目录（从 layers 迁移，19k 行重点测试）
- [ ] 创建 `l7/src/scene/` 目录（从 scene 迁移）
- [ ] 创建 `l7/src/component/` 目录（从 component 迁移）

### 7.4 阶段四：依赖注入去除（第 4 周）

> **核心重构**：将服务 locator 模式改为直接 import + 单例模式。

- [ ] 删除 `l7/src/core/inversify.config.ts`（如果存在）
- [ ] 实现 `l7/src/global/services.ts` 全局单例
- [ ] 实现 `l7/src/core/factories.ts` 场景工厂函数
- [ ] 实现图层服务隔离工厂函数
- [ ] 验证所有服务正确注入

### 7.5 阶段五：配置与构建（第 5 周）

- [ ] 配置 `l7/package.json` 的 `exports` 字段
- [ ] 配置构建工具输出格式（ESM/CJS/UMD）
- [ ] 配置类型生成（.d.ts）
- [ ] 构建测试并修复问题
- [ ] 配置 CI/CD（GitHub Actions）

### 7.6 阶段六：测试与替换（第 6 周）

- [ ] 迁移测试文件到 `l7/__tests__/`
- [ ] 运行单元测试
- [ ] 运行 E2E 测试
- [ ] 与现有 L7 功能对比验证
- [ ] 性能基准测试

### 7.7 阶段七：替换旧项目（第 7 周）

> **关键步骤**：删除旧代码，使用新项目。

- [ ] 备份旧项目（如需要）
- [ ] 删除 `packages/` 目录
- [ ] 删除 `legacy/` 目录（如有）
- [ ] 移动 `l7/*` 到项目根目录
- [ ] 删除空的 `l7/` 目录
- [ ] 安装新依赖 `pnpm install`
- [ ] 运行完整测试验证

### 7.8 时间表总览

| 阶段 | 内容 | 周数 |
|------|------|------|
| 1 | 项目初始化 | 1 |
| 2 | 核心代码迁移 | 1 |
| 3 | 业务代码迁移 | 1 |
| 4 | 依赖注入去除 | 1 |
| 5 | 配置与构建 | 1 |
| 6 | 测试与验证 | 1 |
| 7 | 替换旧项目 | 1 |
| **总计** | | **7 周** |

---

## 8. 兼容性设计

### 8.1 API 兼容性保证

**策略：完整兼容现有 API**

所有现有的公开 API 保持不变：
- `new Scene(config)` - 保持相同签名
- `new PointLayer()` - 保持相同签名
- `layer.setSource(data)` - 保持相同签名

### 8.2 导入路径兼容

```typescript
// 新项目推荐写法
import { Scene, PointLayer } from '@antv/l7';

// 兼容旧写法（通过 re-export）
import { Scene } from '@antv/l7-scene';      // ❌ 废弃但兼容
import { PointLayer } from '@antv/l7-layers'; // ❌ 废弃但兼容
```

通过 `exports` 配置兼容旧路径：

```json
{
  "exports": {
    ".": "./dist/index.js",
    "./scene": "./dist/scene/index.js",
    "./layers": "./dist/layers/index.js"
  }
}
```

### 8.3 类型导出兼容

所有原有的类型导出保持不变：

```typescript
// 原来怎么用，现在还是怎么用
import type { 
  ILayer, 
  ISceneConfig, 
  IMapService 
} from '@antv/l7';
```

---

## 9. 风险与回滚方案

### 9.1 主要风险

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 构建体积增大 | 用户 bundle 变大 | 使用 ES modules + tree-shaking |
| 循环依赖 | 构建失败 | 使用 `isolatedModules` + 人工排查 |
| 类型丢失 | IDE 提示不全 | 完整的 exports types 配置 |
| 回归问题 | 功能失效 | 完整测试覆盖 |

### 9.2 回滚方案

1. **保留原 Monorepo 分支**
   
   ```bash
   git branch l7-monorepo-legacy origin/master
   ```

2. **使用 Git Tag 标记**
   
   ```bash
   git tag v2.28.0-monorepo
   ```

3. **如果需要回滚**
   
   ```bash
   git checkout l7-monorepo-legacy
   ```

---

## 附录

### A. 新项目文件结构

```
l7/                                    # 🚀 新项目根目录
├── package.json                       # 单一 package.json
├── tsconfig.json                      # 单一 TypeScript 配置
├── tsconfig.build.json                # 构建专用配置
├── vite.config.ts                     # 开发服务器配置
├── jest.config.ts                     # 测试配置
├── eslint.config.js                   # 代码检查配置
├── prettierrc                         # 格式化配置
├── .gitignore
├── README.md
├── src/
│   ├── index.ts                       # 主入口
│   ├── global/                        # 全局单例服务
│   │   ├── index.ts
│   │   └── services.ts
│   ├── core/                          # 核心接口和服务定义
│   ├── utils/                         # 工具函数
│   ├── maps/                          # 地图适配器
│   ├── renderer/                      # WebGL 渲染器
│   ├── source/                        # 数据源
│   ├── layers/                        # 图层实现
│   ├── scene/                         # 场景管理
│   └── component/                     # UI 组件
├── __tests__/                         # 测试文件
└── dist/                              # 构建产物（生成）
```

### B. 与旧项目的对应关系

| 旧项目位置 | 新项目位置 |
|-----------|-----------|
| `packages/utils/src/` | `l7/src/utils/` |
| `packages/core/src/` | `l7/src/core/` |
| `packages/map/src/` + `packages/maps/src/` | `l7/src/maps/` |
| `packages/renderer/src/` | `l7/src/renderer/` |
| `packages/source/src/` | `l7/src/source/` |
| `packages/layers/src/` | `l7/src/layers/` |
| `packages/scene/src/` | `l7/src/scene/` |
| `packages/component/src/` | `l7/src/component/` |
| `packages/l7/src/` | `l7/src/index.ts` |
| `packages/core/src/inversify.config.ts` | ❌ **删除** → 改用单例模式 |

### C. 删除的旧文件/目录

重构完成后需要删除：

```bash
# 需要删除的目录
packages/
legacy/
skills/          # 可能需要迁移

# 需要删除的文件（根目录）
pnpm-workspace.yaml
.fatherrc.base.ts
commitlint.config.ts

# 需要删除或迁移的配置
.github/workflows/  # 需要重新配置 CI
.eslintrc.js
.fatherrc.ts（各包内的）
```

### D. 依赖变化对比

**Before（Monorepo）**:
```json
{
  "dependencies": {
    "@antv/l7-core": "workspace:*",
    "@antv/l7-layers": "workspace:*",
    // ... 7 个 workspace 依赖
  }
}
```

**After（单包）**:
```json
{
  "dependencies": {
    "regl": "1.6.1",
    "three": "0.182.0",
    "gl-matrix": "^3.1.0"
    // 直接依赖，无 workspace
  }
}
```

### E. 构建产物对比

**Before（多个包）**:

```
packages/
├── core/lib/index.js
├── layers/lib/index.js
├── maps/lib/index.js
├── renderer/lib/index.js
└── source/lib/index.js
```

**After（单包 + 子路径）**:

```
l7/dist/
├── l7.js                      # UMD 全量
├── l7.esm.js                  # ESM 全量
├── core/index.js              # 核心模块
├── layers/index.js            # 图层模块
├── maps/gaode.js              # 高德地图
└── maps/mapbox.js             # Mapbox
```

---

## 文档版本历史

| 版本 | 日期 | 修改人 | 描述 |
|------|------|--------|------|
| v1.0 | 2025-07-02 | Claude | 初始版本 |
| v2.0 | 2025-07-02 | Claude | 添加新项目目录 l7/ 的说明，明确重构完成后的删除操作 |

---

## 文档版本历史

| 版本 | 日期 | 修改人 | 描述 |
|------|------|--------|------|
| v1.0 | 2025-07-02 | Claude | 初始版本 |

---

*本文档由 Claude Code 自动生成*
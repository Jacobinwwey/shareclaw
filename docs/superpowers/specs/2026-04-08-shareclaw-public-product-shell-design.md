---
date: 2026-04-08
topic: shareclaw-public-product-shell
---

# Shareclaw Public Product Shell

## Problem Frame

`shareclaw` 需要一个公开可见的项目构建仓，但这个仓库不能直接承载完整内部研究、私有对比材料或完整路线推演。

公开仓首版需要同时满足四个目标：

1. 让潜在使用者一打开就感觉这是一个正在形成中的产品，而不是空代码仓。
2. 不提前承诺尚未具备的 hosted one-click deployment 能力。
3. 为后续前端实现保留清晰目录边界和内容驱动能力。
4. 让公开表达可以同步到本地研究站中直接阅读，而不是分别维护两套会漂移的内容。

## Requirements

**Public Positioning**
- R1. 公开仓首版必须以潜在使用者为主受众，而不是以贡献者文档为主入口。
- R2. 首屏必须采用“品牌首页 + 市场预览”模式，而不是纯品牌宣言页，也不是完整控制台。
- R3. 公开仓首版必须保持“像产品，但不过度承诺”的表达边界。

**Surface Area**
- R4. v0.1 必须采用单页产品壳，而不是多页面产品信息架构。
- R5. 单页必须包含 `Hero`、`Why Shareclaw`、`Market Preview`、`Roadmap Snapshot`、`Trust / Boundary` 五个模块。
- R6. `Boundary` 和 `FAQ` 必须以抽屉形式展示，而不是单独页面。
- R7. 顶部导航必须保持极简，只保留少量动作，例如 `Preview`、`Roadmap`、`Boundary`、`GitHub`。

**Repository Shape**
- R8. 公开仓必须采用可扩展但首期很薄的 monorepo 结构。
- R9. `apps/web` 必须作为公开产品壳的主入口。
- R10. `packages/content` 必须作为公开内容源边界，用于承载对外可公开的数据和文案。
- R11. `docs/` 在公开仓中只承载仓库说明和设计文档，不承载深度研究。
- R12. 公开仓中不建立任何带有内部研究含义的目录，例如 `internal/`、`private/` 或研究草稿区。

**Content Flow**
- R13. 公开内容必须采用单源双渲染模式维护。
- R14. `apps/web` 必须直接消费公开内容源，生成首页中的路线图、预览卡片、边界摘要和 FAQ。
- R15. 本地研究站必须能消费同一份公开内容源，生成公开仓蓝图或公开内容镜像页，以便本地前端直接阅读。
- R16. 公开路线图必须来自公开快照，而不是直接暴露内部执行面或完整内部推演。

**Privacy Boundary**
- R17. 来自 `sharelife-private/` 的材料、完整竞争判断、完整路线推演、未公开策略和接入风险细节不得进入公开内容源。
- R18. 公开内容源只能承载“已经决定对外表达”的最终内容，不承载内部判断过程。
- R19. 公开内容进入仓库前，必须先经过内部研究判断，再人工筛选为公开快照。

**Build Cost**
- R20. 公开仓首版必须优先复用成熟开源实践，降低前端和内容维护成本。
- R21. 前端首版必须采用 static-first content 驱动方式，而不是先建设数据库、CMS 或后端 API。
- R22. 路线图更新机制必须先复用 GitHub Issues + Projects 作为实际执行面，再由公开快照驱动前端展示。

## Success Criteria

- 打开公开仓后，潜在使用者能在 30 秒内理解 `shareclaw` 是什么、当前公开承诺到哪一层、为什么不是完整 hosted one-click。
- 首页在没有后端 API 的情况下，也能呈现出稳定、可信的产品表面。
- 公开仓和本地研究站可以复用同一份公开内容，而不会出现明显漂移。
- 公开仓中不存在私有研究材料、内部路线细节或来自私有种子仓的敏感信息。
- 后续进入实现阶段时，`apps/web` 和 `packages/content` 的边界足够清楚，不需要重做仓库结构。

## Scope Boundaries

- 不在 v0.1 实现真实部署流、真实迁移向导或控制台状态页。
- 不在 v0.1 搭建公开 CMS、数据库、后台管理系统或自动同步服务。
- 不在 v0.1 把完整市场研究、竞争地图或接入风险分析放进公开仓。
- 不在 v0.1 把多页面信息架构做满。
- 不在 v0.1 公开完整产品路线和内部优先级判断。

## Key Decisions

- `品牌首页 + 市场预览`：这是当前最合适的首屏模式，因为它同时保留产品感和公开边界，不会像假控制台那样过度承诺。
- `单页产品壳 + 文档抽屉`：这比多页面结构更轻，也更适合内容仍在收敛的阶段。
- `Next.js App Router + static-first content`：复用成熟开源实践，减少早期自定义基础设施成本。
- `apps/web + packages/content`：前端和公开内容分离，后续更新路线图、卡片和 FAQ 时不需要每次都改页面实现。
- `单源双渲染`：公开仓和本地研究站消费同一份公开内容，避免两边文案和路线图逐渐漂移。
- `硬隐私边界`：任何私有对比、完整研究和内部推演都不进入公开内容源。

## High-Level Technical Direction

首期结构建议如下：

- `apps/web`
  公开产品壳，负责首页、抽屉交互和公开内容展示。
- `packages/content`
  承载公开内容源，例如 `public-roadmap.json`、`preview-listings.json`、`public-boundary.json`、`faq.json`。
- `docs/`
  承载仓库说明、公开贡献约定和当前设计规格。
- `scripts/`
  预留公开内容同步和构建辅助脚本。

首页内容结构建议如下：

1. `Hero`
2. `Why Shareclaw`
3. `Market Preview`
4. `Roadmap Snapshot`
5. `Trust / Boundary`

抽屉建议如下：

- `Boundary Drawer`
- `FAQ Drawer`

本地研究站同步建议如下：

- 增加一页“公开仓蓝图”
- 增加一页“公开内容镜像”或“公开路线图镜像”
- 页面内容来自对公开内容源的同步渲染，而不是手工复制

## Dependencies / Assumptions

- 公开仓将使用 `git@github.com:Jacobinwwey/shareclaw.git` 作为主开发仓。
- 当前内部研究站继续保留在本地工作区中，不直接作为公开站内容来源。
- 公开路线图只需要公开快照，不要求现在就做自动同步。
- 后续实现阶段可以基于 `Next.js` 官方推荐的 `App Router + src/app` 结构推进。

## Alternatives Considered

- 纯品牌宣言页：成本更低，但产品感不足，无法体现 `shareclaw` 的市场入口特性。
- 品牌首页 + 假控制台：产品感最强，但会过早营造已经具备完整部署能力的错觉。
- 多页面信息架构：更完整，但当前阶段会把很多入口做成半成品，增加维护成本。
- 公开仓直接承载完整研究：会破坏隐私边界，也会让公开表达和内部判断混在一起。

## Outstanding Questions

### Resolve Before Planning

- [Affects R20-R22][Technical decision] `apps/web` 在实现阶段是直接使用 `create-next-app` 风格最小起步，还是在初始化时同步加入 `packages/ui` 等后续扩展包边界。
- [Affects R14-R16][Content decision] 公开内容源与本地研究站之间采用手工同步脚本还是简单文件复制约定作为第一阶段机制。

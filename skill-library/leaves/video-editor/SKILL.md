---
name: video-editor
description: "把已有口播素材合成短视频，使用片头、画幅模板、空镜和高亮字幕。"
---

# Video Editor · 口播剪辑与合成

优先沿用用户已给出的画幅和成品。明确平台可作为默认画幅依据。实操录屏壳默认 3:4（1080×1440），普通竖屏默认 9:16（1080×1920），明确横屏用 16:9（1920×1080）。只有存在会造成明显返工的未定选择时，才合并成一次简短确认。

| 成品 | 入口 |
|---|---|
| 已有成片只加字幕 | [字幕](subtitle/README.md) |
| 只做 4.5 秒标题卡或透明片头 | [片头](opener/README.md) |
| 口播加 chyron、cutaway 或动效 | [动效](animator/README.md) |
| 完整口播片 | 按实际需要串起片头、动效和字幕，选择下方合成模板 |
| 实操教学录屏壳 | [3:4 slidecast](slidecast/README.md) |

复杂片核对 cue 方案、低成本预览和输出规格。已经确认的内容直接往下做。保留事实核对、HTML 布局 lint、必要的预览及最终合成检查。只有尚未确定且会影响成品、费用或外部授权的决定才暂停询问。

优先使用用户提供的素材。实拍空镜、新闻卡和数据图只有具备授权、来源和可用工具时才外取。当前库未解析到 footage-finder、news-highlight、data-viz。可以用用户已有文件，或用自带 HTML 模板制作有来源的卡片。确实缺素材时讲清影响，先完成其它可做部分。语音合成、发布、通用剪辑或 DaVinci 调色分别进入独立流程。

9:16 用 `recipes/compose_dual.sh.template`，16:9 用 `recipes/compose_16x9.sh.template`。16:9 person-pip 见 `CONVENTIONS.md` 第九节。安全区以成品画幅对应的 `CONVENTIONS.md` 条目为准。

## 子模块入口

| 子模块 | 干嘛 | 入口文档 |
|---|---|---|
| `opener/` | 4.5s 黄字衬线标题卡，透明 alpha 叠层 | `opener/README.md` |
| `animator/` | chyron / cutaway / listicle / spec_review，按需要预览 | `animator/README.md` |
| `subtitle/` | whisper 转写 → 关键词高亮 PNG overlay → 烧字幕 | `subtitle/README.md` |
| `slidecast/` | **口播实操教学片（3:4）**：口播 → case-step 录屏窗 slide 按时间码硬切 + 字幕 → 预览 mp4 + 透明层 mov | `slidecast/README.md` |

## 共用规范

- **交付规范**：`做内容/_运营文档/视频成片流水线-模板.md` —— 一条视频 = 两个同名文件夹（工作 / 交付）+ 门 3 默认三产物（成片 / 3:4 标题层 / 时间轴）落 `~/Movies/<系列>/<视频代号>/`。原项目提供这份规范时按它交付；否则使用当前项目的授权交付目录
- **交付产物 recipe**：`recipes/deliverables.md`（标题透明层怎么渲 · 时间轴怎么从 cue plan 生成 · 交付文件夹命名）
- **视觉规范**：`CONVENTIONS.md`（safe zone、Hana 调色板、chyron 时序、字号层级、climax 规则） —— 任何子模块写 HTML 前必读
- **布局 lint（适用于 HTML 预览和合成）**：`node recipes/lint_layout.js <cue.html>`——puppeteer 渲染后机器检 安全区 / 最小字号 22px / 文字宽 ≤920 / 居中偏移 / 字号种数，9:16·16:9·3:4 三预设自动识别，动画 cue 按落定状态判。修复实际布局缺陷后再验收。故意越界的装饰元素加 `data-lint-ignore`
- **环境自检**：`bash recipes/doctor.sh`——新机器 / 渲染报错先跑（ffmpeg / whisper / Chrome / puppeteer-core / avconvert / 字体 11 项）
- **ffmpeg 双输出 recipe**：`recipes/compose_dual.sh.template`（mp4 + 可选 alpha mov）
- **已知坑**：`recipes/PITFALLS.md`（broll_reel 闪现 / HyperFrames webm 无 alpha / ffmpeg `#` 转义 / alpha 层变灰 / 中文路径 TCC 等 23 条）
- **历史案例索引**：`recipes/examples.md`（你的真实视频中的 11 个 cue 范式）

## 双输出策略

| 文件 | 用途 | 何时出 | 规格 |
|---|---|---|---|
| `<片名>_整片.mp4` | 预览 / 发布 / review | **每轮迭代都出** | H.264 yuv420p · CRF 20 · 含音频 + 叠层 |
| `<片名>_broll层.mov` | 剪辑软件叠层（Premiere / AE / FCP） | 用户明说"定稿 / 出剪辑层 / 出 ProRes 层 / B-Roll only"才出 | ProRes 4444 yuva444p10le · 透明 · 静音 |

迭代期间默认只出整片 mp4。broll 层单次渲染 ~30s + 写盘 ~500MB，迭代期间 review 用不到。

> ⚠ **broll 层永远是一条对好时间的完整轨**。用户说 **"B-Roll only"** 时就是要这一条整轨，**绝不是把 N 个 cue 分片 mov 丢给他自己去剪**。
>
> **非重叠 cue 的 alpha 整轨必须用 concat 方式合成**：透明 gap + cue + 透明 gap + cue，gap 按 `ffprobe` 的实际 cue 时长/帧数计算。不要把半透明卡片逐个 overlay 到 `black@0.0` 透明画布上；这会让米白卡片在最终叠回口播时变成灰黑。详见 `recipes/PITFALLS.md` 第 23 条与 `recipes/compose_dual.sh.template`。
>
> **交付 broll 层前必须做真实底图 QA**：把最终 `<片名>_broll层.mov` 叠到原口播上抽 4-8 张关键帧/contact sheet，看颜色、alpha、遮脸和 timing。`spec_review.html` 只能审 HTML/动画，不能替代最终 ffmpeg 合成检查。

## 标题决策矩阵（用户说"加标题 / 加片头 / 重点字"时如何抉择）

| 用户说 | 默认 = | 关键参数 |
|---|---|---|
| "加标题" / "title card" / "片头" / "opener" | `opener/yellow.html`（黄字衬线大标题 + 白色斜体副标题） | 透明 alpha · 0s 视频起始 · top-third（padding-top 280px）· 4.5s · ProRes 4444 mov |
| "在 X 时刻强调某个词" / "弹出文字" | `animator/chyron/chyron.html` | 黄胶囊 · top 16% (y≈307 中心) · 1-2s pop |
| "1, 2, 3 列举" / "三点 / 四点要素" | `animator/cutaway/scene_listicle.html` | 编号列表逐行揭示 · 卡片 top 280px |
| "全屏数据卡 / 对比图" / "切到 X 数据" | `animator/cutaway/scene_blank.html` | 全屏白底 cutaway · caption top 280px · 不透明 mp4 |

**关键原则**：
- **视频"标题" = 0s 片头**，默认就是。即使口播在 22s 才说到这个 phrase，标题仍然在 0s 出。
- **片头标题 = 透明 alpha 叠在 talking head 上**。不是金色实底独立镜头。
- **数据卡 cutaway = 不透明全屏**，覆盖 talking head；其他叠层（标题 / chyron）默认透明。

## 配套 skill

- **`hyperframes` / `hyperframes-cli`** — HyperFrames CLI（渲 HTML → mov/mp4），动画子模块的渲染依赖

## 独立流程

配音、素材外取和内容审核按照任务选用实际可调用的工具或明确的专用流程。已提供的合法素材可直接合成。需要 HyperFrames 渲染时先确认本机可用；本地 FFmpeg 能完成的简单合成可直接执行。

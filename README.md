# 翠微游园 · Jade Courtyard

> **把一座会呼吸的江南园林，搬进 DeepSeek Harness。**

双模式动态主题 · 原生 Cordis 插件 · 零运行时依赖 · 零网络请求

<p>
  <img src="assets/screenshots/home-dark.png" alt="月夜 · 新会话首页" width="49%">
  <img src="assets/screenshots/home-light.png" alt="晴昼 · 新会话首页" width="49%">
</p>

<p align="center"><sub>左：月夜（dark）　右：晴昼（light）　·　DSH 0.3.0-rc.4 实际界面截图</sub></p>

---

## 吸引点：为什么值得装

### 🏯 一眼入画，而且是两种天气

不是把同一套颜色反相，而是两张独立设计的色板：

- **晴昼 · 松烟素宣**：粉墙素宣的暖底、松烟墨正文、翠池碧玉主色，像清晨推开一扇园林月洞门。
- **月夜 · 黛瓦灯影**：黛瓦夜潭的深底、月白素笺正文、夜潭碧翠主色，像夜里在回廊下看灯影与流萤。

它直接跟随 DSH「账号菜单 → 设置 → 通用设置 → 外观」里的**浅色 / 深色 / 跟随系统**，不新增一个需要记得切换的开关。

### 🖼 四幅会动的画，各归其境

不是同一张壁纸铺满所有页面：

- **新会话首页（hero）** → 游园实景：晴昼是穿林日光与池中锦鲤，月夜是廊灯流萤与水中月。
- **对话页（active）** → 工笔留白：柳岸、荷塘、亭台退到四周，把中心留给文字。

四幅 1920×1080 动态 SVG 内嵌高清 WebP 画作与 CSS 动画：曦光呼吸、树影轻摇、涟漪散开、锦鲤游弋、流萤明灭。**动画在 SVG 内完成，不跑 JS 动画循环**；系统开启「减弱动态效果」时自动停用动画。

### 🎨 160 个 token 的整体气质，不只是底色

主题通过 DSH 自己的 `ctx.theme.overrideTokens()` 注入 **160 对** light / dark 主题变量：

- **134 个 `--dsw-*`**：画布、表面、浮层、卡片、边框、文字层级、品牌与按钮、悬停/选中/危险/成功/警告/错误、滚动条、代码块、JSON 树、diff、菜单、提示、Toast、侧栏……
- **11 个 `--shiki-*`**：把 Shiki 代码高亮染成主题的朱砂、藤黄、松绿、月白，而不是只换编辑器背景。
- **15 个 `--jg-*`**：壁纸、晨光/月色蒙层、毛玻璃描边与阴影、选中色等。

所以主界面、设置面板、插件页、代码块、菜单与提示框是同一套气质，而不是「主页贴了张图」。

### 🪟 毛玻璃有层次，也照顾可读性

- 输入卡片与用户消息气泡使用 **12px（晴昼）/ 14px（月夜）** 背景模糊、轻微饱和度提升和暖色细描边。
- 首页在壁纸与标题之间加柔和的中心暖光 / 月色蒙层；对话页顶部渐隐、底部以半透明 veil 承托输入区——**画作看得见，字也读得清**。
- 晴昼 / 月夜分别调过蒙层与渐隐强度：晴昼保持画面鲜亮，月夜保持深潭层次。

### 🪶 干净、可撤回、无副作用

- **原生**：标准 Cordis 客户端 bundle，`dsh.bundle` + `dsh.client` 清单，装进 DSH profile 即生效；不是手工改 WebUI。
- **轻**：没有 runtime 依赖、没有构建脚本、没有原生模块、不下载字体。
- **私**：不发起网络请求、不读取会话内容、不上报；四幅壁纸与图标全部随包本地加载。
- **可撤回**：在插件页关掉开关，`ctx.effect` 清理样式与 token 层，立即回到 DSH 原来外观。
- **克制**：不修改字体、字号、权限、模型、会话或任何用户数据。

### 💻 程序员也照顾到了

- Shiki `css-variables` 语法主题与内联代码的朱砂（晴昼）/ 廊灯金（月夜）着色。
- 代码块 / 代码横幅 / 代码分段 / diff 增删 / JSON 树 / 终端块全部走主题色板，而不是留在默认蓝紫。
- 134 个 `--dsw-*` 覆盖项在构建时逐个核对当前 DSH `design-platform.css`，不漏、不错位。

---

## 鲜明特色一览

| | 翠微游园 · Jade Courtyard |
| --- | --- |
| **双模式** | 晴昼 / 月夜两套独立色板，跟随 DSH 浅色 / 深色 / 跟随系统 |
| **场景感知** | 首页 `home-*` 与对话页 `chat-*` 四幅动态壁纸自动切换 |
| **动态画作** | SVG 内嵌 WebP + 纯 CSS 动画；尊重 `prefers-reduced-motion` |
| **覆盖深度** | 160 个 token 对：134 `--dsw-*` + 11 `--shiki-*` + 15 `--jg-*` |
| **材质** | 12 / 14px 毛玻璃输入卡片、气泡、主题级半透明表面 |
| **语法高亮** | Shiki 9 类 token + 前后景全套主题映射 |
| **运行时** | 零依赖、纯客户端、无网络请求、无遥测 |
| **撤回** | 插件开关即恢复默认外观，无需重启、无残留 |
| **适配版本** | DSH `^0.3.0-rc.4 || ^0.4.0-rc.1`（Windows 桌面端 0.3.0-rc.4 实机验证；0.4.0-rc.1 完成兼容复核并恢复启用） |

---

## 配色速览

| 角色 | 晴昼 · 浅色 | 月夜 · 深色 |
| --- | --- | --- |
| 背景 `background` | `#F6F0E0` 粉墙素宣 | `#121C1B` 黛瓦夜潭 |
| 正文 `text` | `#202723` 松烟墨 | `#EDE6D5` 月白素笺 |
| 主色 `accent` | `#256B58` 翠池碧玉 | `#4FB898` 夜潭碧翠 |
| 主色文字 `accentForeground` | `#FAF7EE` | `#0D1615` |
| 侧栏 `panel` | `rgba(234, 224, 202, 0.86)` | `rgba(16, 23, 22, 0.82)` |
| 卡片 `card` | `rgba(237, 229, 210, 0.88)` | `rgba(26, 37, 35, 0.86)` |
| 输入 `input` | `rgba(246, 240, 224, 0.90)` | `rgba(18, 28, 27, 0.88)` |
| 行内代码 `code` | `#8A3726` 花窗栗红 | `#ECC074` 廊灯暖金 |
| 链接 `link` | `#1E6670` 碧波青 | `#68C7D4` 月波天青 |
| 边框 `border` | `rgba(74, 55, 40, 0.16)` | `rgba(214, 206, 186, 0.15)` |
| 成功 / 警告 / 错误 | `#2C7343` / `#99520E` / `#B23442` | `#6CCB80` / `#F2B45A` / `#F07C87` |

---

## 画作预览

新会话首页用的「游园实景」你已经在上面看到了。下面是**对话页壁纸原画**（静态首帧，非界面截图）——实际进入会话后，垂柳、亭台、荷塘与流萤会动起来，中心留白处显示你的对话。

<p>
  <img src="assets/artwork/chat-light.jpg" alt="晴昼对话壁纸原画" width="49%">
  <img src="assets/artwork/chat-dark.jpg" alt="月夜对话壁纸原画" width="49%">
</p>

<p align="center"><sub>左：晴昼工笔留白　右：月夜工笔留白　·　实际运行时带 CSS 动画</sub></p>

---

## 安装

### 方式一：DSH 插件市场（推荐）

在 DSH 中打开 **插件 → 插件市场**，到 **主题** 分类或搜索 `翠微游园` / `Jade Courtyard`，点击安装即可。

### 方式二：GitHub Release 预构建包（一条命令）

```sh
dsh plugin --profile <你的 profile> add https://github.com/meishijianong-oss/dsh-jiangnan-garden-theme/releases/download/v2.0.1/dsh-jiangnan-garden-theme-2.0.1.tgz
```

`<你的 profile>` 对桌面端通常是 `desktop`。这条命令用于带有 DSH CLI 的环境；DSH Desktop 用户也可以直接使用插件市场，或参考下面的「本地目录」方式。

### 方式三：GitHub 源码安装

```sh
dsh plugin --profile <你的 profile> add github:meishijianong-oss/dsh-jiangnan-garden-theme
```

需要 DSH `0.3.0-rc.4` 或 `0.4.0-rc.1` 起的同系列版本（`engines.dsh = ^0.3.0-rc.4 || ^0.4.0-rc.1`）。

### 方式四：本地目录（开发 / 离线）

把本目录复制到任意位置，然后：

- 桌面端：**插件 → 添加插件 → 本地目录**，选择本目录；
- 或命令行：`dsh plugin --profile <profile> add <本目录绝对路径>`。

安装后自动生效，无需重启。

---

## 使用与停用

- **切换晴昼 / 月夜**：DSH **账号菜单 → 设置 → 通用设置 → 外观** → 浅色 / 深色 / 跟随系统。主题立即跟随，不需要刷新。
- **临时停用**：**插件** 页关闭「翠微游园 · Jade Courtyard 主题」的开关；所有配色、壁纸、毛玻璃与代码高亮立即恢复 DSH 原貌。
- **重新启用**：再打开同一个开关即可，无需重启。
- **卸载**：在插件页卸载，或在宿主插件管理器中移除 `dsh-jiangnan-garden-theme`。

---

## 工作原理

本仓库是一个标准 DSH Cordis 客户端 bundle：

```text
dsh-jiangnan-garden-theme/
├── package.json            dsh.bundle + dsh.client 清单，engines.dsh = ^0.3.0-rc.4 || ^0.4.0-rc.1
├── cordis.patch.yml        插入 jiangnan-garden-theme 行
├── index.js                Host 端空实现（主题全在客户端）
├── client.js               构建产物：样式表 + ctx.theme.overrideTokens()
├── lib/assets/*.svg        4 幅动态壁纸（文件名带 12 位 SHA-1 内容指纹）
├── locale/{zh,en}.json     插件页标题与说明
├── icon.svg / assets/icon.png
├── src/theme.css           壁纸、毛玻璃、内联代码等结构样式
├── build.mjs               零依赖构建脚本
└── screenshots.json        市场展示用截图清单
```

- `client.js` 在 `apply(ctx)` 里用 `ctx.effect` 做两件事：
  1. 注入一段 `<style>`（壁纸、蒙层、毛玻璃等结构规则）；
  2. 调用 `ctx.theme.overrideTokens('dsh-jiangnan-garden-theme', tokens)` 注册主题层，每个 token 都带 `{ light, dark }` 两个值。
- 结构定位只使用 DSH 自带的数据属性：`data-phase="hero" / "active"`、`data-conversation-content`、`data-content-phase`、`data-composer-seat`、`data-composer-card`、`data-message-bubble`，不依赖会变的 CSS Module 类名。
- 四幅壁纸按 DSH 包资源约定发布：`lib/assets` + 文件名内容指纹 + `plugins/dsh-jiangnan-garden-theme/assets/...` 文档相对引用。
- `ctx.effect` 的清理函数在插件停用/卸载时撤销样式和 token 层，保证无残留。

### 从源码重建

```sh
node build.mjs
```

会用 `src/wallpapers/animated-svg/` 下随仓库携带的 4 幅原画重新生成 `lib/assets/` 与 `client.js`。如果要从原始主题导出包重建，把环境变量 `JG_SOURCE` 指向该导出包的 `deepseek-harness` 目录即可。构建不需要任何依赖。

---

## 兼容性与限制

- **已验证**：DeepSeek Harness 桌面端 `0.3.0-rc.4`、Windows；中文界面下浅色/深色、新会话/对话页四视图、插件页与详情页、启停回退均已实测。`0.4.0-rc.1` 兼容复核：`ctx.theme.overrideTokens`、全部 `data-*` 钩子、11 个 `--shiki-*` 与 134 个 `--dsw-*` token 均仍存在，本机插件已重新启用且覆盖层 token 正常注册。
- **未单独验收**：macOS / Linux 视觉表现；英文界面实拍（英文 locale 文案已提供）。主题本身没有平台相关代码。
- **版本变化**：DSH 未来版本若改动 `data-phase` 等 DOM 属性，壁纸或毛玻璃选择器可能需要随版本更新；`engines.dsh` 当前声明为 `^0.3.0-rc.4 || ^0.4.0-rc.1`。
- **范围**：画作铺在对话主栏；左侧栏、设置页、插件页与第三方插件页面继承主题语义色板，不额外铺图。第三方插件自绘的图表颜色不在控制范围。
- **权限**：主题只写类别名、`data-*` 选择器与 CSS 变量，不发起请求、不读取会话或文件。

---

## English overview

**Jade Courtyard** is a dual-mode animated Jiangnan garden theme for DeepSeek Harness (DSH), delivered as a native Cordis client bundle with zero runtime dependencies.

- **Two complete palettes** — *Qingzhou* (light: rice-paper ground, pine-ink text, jade-green accent) and *Yueye* (dark: deep-pond ground, moonlight-cream text, luminous jade-teal accent). It follows DSH's own **Appearance → Light / Dark / System** preference.
- **Scene-aware animated art** — four 1920×1080 SVG wallpapers with embedded art and pure CSS motion. A painted garden home fills the new-session hero; a gongbi-style blank-leaving backdrop takes over in conversations. Animations respect `prefers-reduced-motion`.
- **160 theme token pairs** — 134 DSH semantic/component tokens, 11 Shiki syntax tokens and 15 private wallpaper/glass tokens, each with light and dark values, supplied through `ctx.theme.overrideTokens()`.
- **Frosted glass** — 12px (light) / 14px (dark) backdrop blur on the composer card and user bubbles, tuned veils for readability, theme-matched code blocks, menus, tooltips, scrollbars, diffs and JSON trees.
- **Local, quiet, reversible** — no network requests, no telemetry, no session access, no fonts downloaded. Disabling the plugin removes every override and restores the stock appearance immediately.

Tested on DSH `0.3.0-rc.4` (Windows desktop; Chinese UI); compatibility re-checked against `0.4.0-rc.1` (APIs, tokens and DOM hooks unchanged). Compatible with `^0.3.0-rc.4 || ^0.4.0-rc.1`. See [screenshots](assets/screenshots/home-dark.png) and the Chinese sections above for details.

Licensed under the [MIT License](LICENSE).

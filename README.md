# Ink Lab UI Skill · 纸墨风互动教具 UI 规范与组件库

> A warm paper-and-ink (`纸墨手绘风`) design system, zero-dependency UI component kit, and AI Agent Skill extracted from building 13+ interactive high-school science teaching aids at **[lab.brin666.site](https://lab.brin666.site/)**.

[![License: MIT](https://img.shields.io/badge/License-MIT-f4b829.svg?style=flat-square&labelColor=231e16)](./LICENSE)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-Zero-486344.svg?style=flat-square&labelColor=231e16)](#quick-start)

---

## 这是什么？ / What Is This?

在做完十几节互动科学课堂教具（细胞呼吸、质壁分离、分泌蛋白、叶绿体光合、有丝分裂、酶、ATP、蛋白质……）后，我把整套经过真实课堂打磨的**纸墨手绘风 UI 规范 + 零依赖前端组件库 + 设计代币**整理成了一个可直接喂给 AI 编程助手的 **Agent Skill**，方便大家直接复用，彻底告别千篇一律的“AI 紫蓝渐变卡片风”。

核心特点：
- **温暖纸墨质感**：暖米纸底（`#f7f2e7`）叠低对比纸纹 + 利落深墨线（`#231e16`）+ 克制操作黄（`#f4b829`）+ 实体硬偏移投影，耐看且不抢实验/3D 主舞台风头。
- **真正零依赖**：纯原生 `tokens.css` + `ink-lab-ui.css` + `ink-lab-ui.js`（共 14 类组件），无需 React / Tailwind / 构建工具，支持做成**单文件离线 HTML** 双击直接打开。
- **教室白板远距友好**：内置 `1366×768` / `1920×1080` 零整页纵滚骨架、远距大字号、白板大触控热区、一键隐藏结论防剧透与 `≤700px` 手机窄屏自动收折。
- **机读代币共用**：附带 `tokens/tokens.json`，网页、封面卡片、视频脚本可直接读取同一套色板、圆角与阴影参数。

---

## 目录结构 / Repository Structure

```text
ink-lab-ui-skill/
├── SKILL.md                     # 给 AI Agent 直接读取的纸墨 UI 规范与验收清单
├── README.md                    # 中英双语说明文档
├── LICENSE                      # MIT 开源协议
├── tokens/
│   └── tokens.json              # 机读设计代币（表面、墨线、点缀色、阴影、圆角、动效）
├── assets/
│   ├── tokens.css               # CSS 变量与低对比暖纸纤维底纹
│   ├── ink-lab-ui.css           # 14 类零依赖纸墨组件样式（工作台 + 展台胶带卡 + 窄屏适配）
│   └── ink-lab-ui.js            # 零依赖交互辅助脚本（烧瓶图标、滑杆填充、步骤胶囊、减动效、Toast）
└── examples/
    ├── index.html               # 本地交互式组件展厅（引用 ../assets/*）
    └── preview-offline.html     # 单文件离线组件展厅（下载后双击即可在浏览器体验并复制代码）
```

---

## 快速开始 / Quick Start

### 1. 给你的 AI 编程助手装上这个 Skill

适用于 **Codex / Claude Code / Antigravity / Cursor** 等支持 `SKILL.md` 的 Agent：

- **方式 A（命令行安装）**：
  ```bash
  npx skills add brin666/ink-lab-ui-skill
  ```
- **方式 B（手动放入 Skills 目录）**：
  克隆本仓库到你的本地 Agent Skills 目录（例如 `~/.agents/skills/ink-lab-ui/` 或 `~/.codex/skills/ink-lab-ui/`），对话时直接说：
  > 「按 `ink-lab-ui` 规范帮我做一个纸墨手绘风的交互演示页……」

### 2. 直接在网页中引入零依赖组件库

把 `assets/` 下的三个文件放进你的静态页面目录即可，无需 `npm install`：

```html
<link rel="stylesheet" href="./assets/tokens.css" />
<link rel="stylesheet" href="./assets/ink-lab-ui.css" />

<body class="il-root il-paper-bg">
  <!-- 按 examples/index.html 组合顶栏、步骤胶囊、工作台卡片、滑杆与和纸胶带展台卡 -->
  <script src="./assets/ink-lab-ui.js"></script>
  <script>InkLabUI.init();</script>
</body>
```

### 3. 零配置预览全部 14 类组件

直接下载仓库后，**双击打开 [`examples/preview-offline.html`](./examples/preview-offline.html)**，即可离线浏览全部色卡、按钮按下手感、滑杆、步骤胶囊、对比表、抽屉弹窗与和纸胶带展台卡，并支持点击一键复制组件片段。

---

## 在线实战案例 / Live Showcase

这套设计规范正在 **[BrinLab · 百乐的课堂教具（lab.brin666.site）](https://lab.brin666.site/)** 上持续实战运行。

- 作者 / Author: **百乐（Brin / [@Brin100_0](https://x.com/Brin100_0)）**
- 开源协议 / License: [MIT](./LICENSE)

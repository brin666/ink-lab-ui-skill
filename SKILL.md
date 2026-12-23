---
name: ink-lab-ui
description: Design and build warm paper-and-ink (纸墨手绘风) interactive learning workbenches, science simulations, explainers, and showcase cards using BrinLab's zero-dependency Ink Lab UI tokens, components, single-screen layout skeleton, and classroom whiteboard readability standards. Use when creating or restyling interactive teaching kits, educational web apps, paper-ink UI components, or tactile hand-drawn web tools.
---

# Ink Lab UI · Paper-and-Ink Interactive UI Skill

Build tactile, warm paper-and-ink web interfaces for interactive science teaching aids, visual explainers, and classroom projection tools — without heavy frameworks, build pipelines, or generic "AI gradient" UI slop.

Born from building 13+ interactive biology, chemistry, and physics classroom labs at [lab.brin666.site](https://lab.brin666.site/), this skill pairs a clear visual grammar with a ready-to-use zero-dependency component kit (`assets/tokens.css`, `assets/ink-lab-ui.css`, `assets/ink-lab-ui.js`, and machine-readable `tokens/tokens.json`).

---

## 1. Visual Grammar & Design Tokens

Always ground the interface in the palette and geometry defined in `tokens/tokens.json` and `assets/tokens.css`:

- **Warm Paper Surfaces (never pure `#ffffff` or sterile dark SaaS backdrops)**
  - Workbench paper: `#f7f2e7` (`--il-paper`) with subtle low-contrast paper grain (`il-paper-bg`)
  - Portal / showcase warm paper: `#f6efe2` (`--il-paper-portal`)
  - Elevated card surface: `#fffaf0` (`--il-card`)
  - Observation / 3D / SVG stage field: `#f3eddf` (`--il-field`)
  - Auxiliary callout / badge fill: `#fff4d6` (`--il-cream`)
- **Crisp Ink Linework & Hierarchy**
  - Primary ink & outlines: `#231e16` (`--il-ink`)
  - Secondary text: `#5b4d3f` (`--il-ink-2`)
  - Muted annotations & captions: `#8a7764` (`--il-muted`)
  - Hairline dividers: `#cdbfa4` (`--il-line`)
- **Action & Semantic Accents (restrained, never paint every button yellow)**
  - Primary action / active step yellow: `#f4b829` (`--il-yellow`, hover `#d39a12`)
  - Warm ochre highlight: `#c98a1b` / `#f3e3c0`
  - Botanical sage green: `#486344` / `#c3d4bc`
  - Nucleus / indicator purple: `#8e3f8c` / `#decce0`
  - Terracotta / alert coral: `#ba6b62` / `#ecd0c0`
  - Verified / OK state: `#2f6b45` on `#e7f0d8`
  - Warning / pitfall state: `#8a3b2a` on `#f8dcd4`
- **Tactile Print Geometry (Hard-Offset Shadows, Never Blurry Drop Shadows)**
  - Workbench outer frame: `2px solid #231e16`, `border-radius: 1.1rem`, hard offset shadow `5px 5px 0 rgba(75, 90, 143, 0.38)`
  - Observation window: `1.8px solid #231e16`, `border-radius: 0.85rem`
  - Standard button: `1.6px solid #231e16`, `border-radius: 0.75rem`, `2px 2px 0 #231e16`
  - Primary button: `2px solid #231e16`, `3px 3px 0 #231e16`; on `:active`, translate into its shadow (`translate(2px, 2px)` and collapse shadow) for physical click feel.

---

## 2. Standard Three-Section Single-Screen Skeleton

For interactive teaching tools and simulators, follow the full-width three-section workbench skeleton instead of squeezing the canvas into a cramped sidebar-form dashboard:

1. **Compact Single-Row Topbar (`header.il-topbar.il-hatched`)**
   - Left: Course / tool title (concise, no textbook grade boilerplate unless needed)
   - Center / inline: Step capsules (`nav.il-steps`) — active step shows full label in `#f4b829`; inactive steps stay quiet (`#fffaf0`) and collapse to numbered circles on narrow screens (`<=700px`)
   - Right: High-contrast compact utility controls (e.g. hide-conclusion toggle, references drawer, reduced-motion toggle, reset, optional `中文 | EN` pill switch)
2. **Full-Width Immersive Main Stage (`main`)**
   - Give the visual phenomenon (3D canvas, interactive bench, SVG cutaway, or live chart) maximum viewport share.
   - Dock secondary callouts, explanations, and inspection cards as **rounded paper-ink floating cards** (`2px` ink stroke, `18px` radius, subtle hard-offset shadow) at the edge of the stage; fall back to bottom cards on mobile (`<=700px`). Never use raw flat boxes or harsh left-accent-bar alerts that block the subject.
   - Support **single-pane focus mode** when multiple views coexist (e.g. bench + 3D model + curve), letting a presenter expand any pane to `>=70%–80%` of the stage with one click and restore cleanly.
3. **Single-Row Bottom Action & Inquiry Bar (`footer`)**
   - Houses the primary play/step action, scrubbable timeline range slider (`input.il-range`), current event cue, and a **1-line bold takeaway (`<=18` Chinese chars or `<=10` English words)** with an expandable detail drawer.
   - On desktop (`1366×768` and `1920×1080`), keep `document.documentElement.scrollHeight - window.innerHeight <= 0` (zero full-page vertical scroll).

---

## 3. Classroom Whiteboard & Distance Readability Standards

When the interface may be projected on a classroom interactive whiteboard (86" panel / projector, viewed from 5–10 m away):

- **Distance-safe typography**:
  - At `1366×768`: body & SVG/3D labels `>= 18px`, main board takeaway `>= 24px` bold.
  - At `1920×1080`: body & SVG/3D labels `>= 20–22px`, main board takeaway `>= 26–28px` bold.
  - Give 3D/SVG leader lines `>= 2px` dark ink strokes plus a warm-paper halo or pill backdrop so lines stay crisp under bright classroom lights.
- **Touch-safe whiteboard targets**:
  - High-frequency buttons: height `>= 44px` at `1366×768`, `>= 52px` at `1920×1080`, spacing `>= 10px`.
  - Range slider thumbs: `28–32px` visible thumb with `>= 44px` hit target.
  - Keep `>= 24px` bottom safe clearance beneath the footer progress bar so OS taskbars or whiteboard floating docks never cover it.
  - Place frequent controls inside the comfortable vertical reach zone (`35%–75%` viewport height) whenever possible.
- **Anti-spoiler teaching flow**:
  - Provide a one-click **Hide Conclusion** toggle so teachers can project an experiment, let students predict first, and reveal the takeaway on demand.
  - Provide a clear **Reset Current Step** button for instant classroom recovery.

---

## 4. Tactile Craft & Interaction Principles

- **Direct manipulation beats form panels**: Put primary interactions directly on the subject (click vessels, drag sliders, scrub timelines, click structures) while keeping accessible button/keyboard equivalents.
- **Hand-drawn physicality**: Use deliberate bold ink outlines, warm wood/paper bench surfaces, crisp highlights, and clear semantic color coding (always paired with text or shape so grayscale remains legible). Avoid wispy gray wireframes or generic neon glows.
- **Scrub consistency & reversibility**: Timeline sliders must scrub both forward and backward cleanly; button states and visual frames must stay 100% synchronized at every progress point.
- **3D canvas polish (when paired with Three.js)**:
  - Use turntable 360° horizontal orbit with gentle pitch limits, smooth damping, locked zoom/center during drag, and `Home` reset.
  - Suppress unsightly browser mouse-click focus outlines on `<canvas>` while preserving keyboard focus (`:focus-visible`) for arrow-key rotation.
  - Provide a static fallback visual if WebGL is unavailable.
- **Accessibility & motion**:
  - Always honor `prefers-reduced-motion` (and offer an explicit toggle): disable decorative motion while keeping essential state transitions and scrubbable inspection intact.
  - Never leave developer meta-commentary ("this is a qualitative schematic") cluttering the learner UI — speak naturally as a teacher and keep modeling notes inside an expandable references drawer.

---

## 5. Quick Start (Using the Included Zero-Dependency Kit)

Copy `assets/tokens.css`, `assets/ink-lab-ui.css`, and `assets/ink-lab-ui.js` into your project — no bundler or npm required:

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="./assets/tokens.css" />
  <link rel="stylesheet" href="./assets/ink-lab-ui.css" />
</head>
<body class="il-root il-paper-bg">
  <header class="il-topbar il-hatched">
    <h1 class="il-topbar-title">Interactive Lab Title</h1>
    <nav class="il-steps" aria-label="Steps">
      <button class="il-step is-active" aria-current="step"><span class="il-step-num">1</span><span class="il-step-label">Observe</span></button>
      <button class="il-step"><span class="il-step-num">2</span><span class="il-step-label">Compare</span></button>
    </nav>
    <div class="il-tools">
      <button class="il-btn il-btn-sm" data-il-motion-toggle>Reduced Motion</button>
      <button class="il-btn il-btn-sm">Reset</button>
    </div>
  </header>

  <main class="il-workbench">
    <section class="il-card">
      <div class="il-viewport">
        <!-- Your SVG / Canvas / Three.js stage -->
      </div>
    </section>
  </main>

  <script src="./assets/ink-lab-ui.js"></script>
  <script>InkLabUI.init();</script>
</body>
</html>
```

Open `examples/preview-offline.html` directly in any browser to inspect all 14 component categories (swatches, topbar, step pills, tactile buttons, segmented controls, range sliders, floating cards, feedback badges, comparison tables, drawers, and washi-tape portal cards) and copy snippets directly.

---

## 6. Verification Checklist Before Delivery

1. **Zero full-page vertical scroll** on desktop (`1366×768` and `1920×1080`) for single-screen classroom workbenches.
2. **Mobile resilience (`390×844`)**: zero horizontal overflow, primary controls reachable with `>=40–44px` hit targets, no clipped trailing topbar buttons or half-cut bottom text.
3. **Interactive state integrity**: test forward scrub, reverse scrub, pause/resume, condition switching, reset, and `prefers-reduced-motion` — zero console errors and zero 404s.
4. **Visual discipline**: confirm warm paper `#f7f2e7`, bold ink `#231e16`, hard offset shadows, restrained yellow `#f4b829` active states, and clean contrast under bright lighting.

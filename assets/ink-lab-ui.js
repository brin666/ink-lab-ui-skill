/* ==========================================================================
 * Ink Lab UI · 纸墨课堂教具组件库 · Interactive Helpers v1.0
 * 零依赖，兼容普通 <script> 引入与 ES Module 导入
 * ========================================================================== */

(function (global) {
  "use strict";

  const FLASK_SVG =
    '<svg class="il-brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M24 12h16M27 12v15L17 47a5 5 0 0 0 4.5 7h21a5 5 0 0 0 4.5-7L37 27V12" ' +
    'fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>' +
    '<path class="il-liquid" d="M21 41h22l3 7a3 3 0 0 1-2.6 4H20.6A3 3 0 0 1 18 48z"></path>' +
    "</svg>";

  function syncRange(input) {
    const min = parseFloat(input.min || "0");
    const max = parseFloat(input.max || "100");
    const val = parseFloat(input.value || "0");
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    input.style.setProperty("--il-pct", pct.toFixed(1) + "%");
    const outSel = input.getAttribute("data-il-output");
    if (outSel) {
      const out = document.querySelector(outSel);
      if (out) {
        const suffix = input.getAttribute("data-il-suffix") || "%";
        out.textContent = Math.round(val) + suffix;
      }
    }
  }

  function showToast(message, durationMs) {
    let el = document.getElementById("ilToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "ilToast";
      el.className = "il-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("is-show"), durationMs || 2000);
  }

  function init(root) {
    const scope = root || document;

    // 1. 烧瓶品牌标占位符自动注入
    scope.querySelectorAll("[data-il-flask]").forEach((host) => {
      if (!host.querySelector("svg")) host.insertAdjacentHTML("afterbegin", FLASK_SVG);
    });

    // 2. 滑杆进度填充同步
    scope.querySelectorAll("input.il-range").forEach((input) => {
      syncRange(input);
      input.addEventListener("input", () => syncRange(input));
    });

    // 3. 分段切换器 (Segmented Control)
    scope.querySelectorAll(".il-seg").forEach((seg) => {
      seg.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn || !seg.contains(btn)) return;
        seg.querySelectorAll("button").forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("is-on", active);
        });
        seg.dispatchEvent(new CustomEvent("il:change", { detail: { value: btn.dataset.value || btn.textContent.trim() }, bubbles: true }));
      });
    });

    // 4. 步骤胶囊切换 (Step Bar)
    scope.querySelectorAll(".il-steps[data-il-interactive]").forEach((bar) => {
      bar.addEventListener("click", (e) => {
        const btn = e.target.closest(".il-step");
        if (!btn || btn.disabled) return;
        const buttons = Array.from(bar.querySelectorAll(".il-step"));
        const idx = buttons.indexOf(btn);
        buttons.forEach((b, i) => {
          b.removeAttribute("aria-current");
          b.classList.remove("is-current", "is-past");
          if (i < idx) b.classList.add("is-past");
          if (i === idx) {
            b.setAttribute("aria-current", "step");
            b.classList.add("is-current");
          }
        });
        bar.dispatchEvent(new CustomEvent("il:step", { detail: { index: idx, label: btn.textContent.trim() }, bubbles: true }));
      });
    });

    // 5. 减少动效开关
    scope.querySelectorAll("[data-il-reduced-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = !document.body.classList.contains("il-reduced");
        document.body.classList.toggle("il-reduced", next);
        btn.setAttribute("aria-pressed", String(next));
        showToast(next ? "已开启减少动效" : "已恢复默认动效");
      });
    });
  }

  global.InkLabUI = {
    version: "1.0.0",
    FLASK_SVG,
    init,
    syncRange,
    showToast,
  };
})(window);

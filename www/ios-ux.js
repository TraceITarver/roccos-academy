/* iOS Liquid Glass UX: large titles, glass chrome, sheets, springs, haptics */
(function () {
  const TITLES = {
    home: "Rocco's Academy",
    plan: "Plan",
    lessons: "Lessons",
    lesson: "Lesson",
    train: "Train",
    fix: "Fix",
    log: "Log",
    profile: "Dog",
    account: "Account",
    suggest: "Suggestions",
    paywall: "Plus",
    gear: "Gear",
    ask: "Ask Rocco",
    health: "Health & Care",
    behavior: "Behavior",
    programs: "Programs",
    tricks: "Tricks",
    journal: "Journal",
    medical: "Medical",
    breed: "Breed tips",
    progress: "Progress",
    more: "More",
    backup: "Backup",
    program: "Program",
    trick: "Trick"
  };
  const SHEET_VIEWS = new Set(["paywall"]);
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CAP = window.Capacitor, PL = (CAP && CAP.Plugins) || {};
  const haptic = (style) => {
    try {
      if (CAP && CAP.isNativePlatform && CAP.isNativePlatform() && PL.Haptics) {
        PL.Haptics.impact({ style: style || "LIGHT" }).catch(() => {});
      }
    } catch (_) {}
  };

  function viewKey() {
    return (location.hash.slice(1) || "home").split("/")[0] || "home";
  }

  function applyTheme() {
    const saved = localStorage.getItem("roccos-theme");
    const root = document.documentElement;
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
      root.style.colorScheme = saved;
    } else {
      root.removeAttribute("data-theme");
      root.style.colorScheme = "";
    }
    const dark =
      root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0c1410" : "#2f6b3f");
  }

  function ensureChrome() {
    if (document.getElementById("lgTitle")) return;
    const header = document.querySelector("header");
    if (!header) return;
    header.classList.add("glass-nav");
    header.innerHTML =
      `<div class="nav-compact" id="navCompact" aria-hidden="true">` +
      `<img class="mav sm" src="icon-192.png" alt="">` +
      `<span class="nav-compact-title" id="compactTitle">Rocco's Academy</span>` +
      `<button type="button" class="theme-btn" id="themeBtn" aria-label="Toggle appearance">◐</button>` +
      `</div>` +
      `<div class="large-title-block" id="lgBlock">` +
      `<div class="brand large-brand"><img class="mav" src="icon-192.png" alt="Rocco"><h1 class="brand-text" id="lgTitle">Rocco's Academy</h1></div>` +
      `<p id="sub">Positive training, guided by Rocco</p>` +
      `</div>`;

    let sheet = document.getElementById("iosSheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "iosSheet";
      sheet.className = "ios-sheet";
      sheet.innerHTML =
        `<div class="ios-sheet-scrim" id="sheetScrim"></div>` +
        `<div class="ios-sheet-panel" id="sheetPanel" role="dialog" aria-modal="true" aria-label="Sheet">` +
        `<div class="ios-grabber" aria-hidden="true"></div>` +
        `<div class="ios-sheet-body" id="sheetBody"></div>` +
        `</div>`;
      document.body.appendChild(sheet);
      document.getElementById("sheetScrim").addEventListener("click", dismissSheet);
    }

    document.getElementById("themeBtn").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const sysDark = matchMedia("(prefers-color-scheme: dark)").matches;
      const next = cur === "dark" ? "light" : cur === "light" ? "" : sysDark ? "light" : "dark";
      if (next) localStorage.setItem("roccos-theme", next);
      else localStorage.removeItem("roccos-theme");
      applyTheme();
      haptic("LIGHT");
    });

    document.querySelectorAll("nav a").forEach((a) => {
      a.addEventListener(
        "click",
        () => {
          haptic("LIGHT");
          a.classList.add("tap");
          setTimeout(() => a.classList.remove("tap"), 220);
        },
        { passive: true }
      );
    });
  }

  function setTitles() {
    const v = viewKey();
    const title = TITLES[v] || "Rocco's Academy";
    const lg = document.getElementById("lgTitle");
    const compact = document.getElementById("compactTitle");
    const brand = document.querySelector(".large-brand");
    if (lg) lg.textContent = title;
    if (compact) compact.textContent = title;
    if (brand) brand.classList.toggle("show-mark", v === "home");
    document.body.dataset.view = v;
  }

  function onScroll() {
    const y = window.scrollY || 0;
    const collapsed = y > 28;
    document.body.classList.toggle("title-collapsed", collapsed);
    const compact = document.getElementById("navCompact");
    if (compact) compact.setAttribute("aria-hidden", collapsed ? "false" : "true");
  }

  function springIn() {
    const app = document.getElementById("app");
    if (!app || reduceMotion()) return;
    app.classList.remove("view-enter");
    void app.offsetWidth;
    app.classList.add("view-enter");
  }

  let lastPage = "home";
  let lastPageHtml = "";
  function syncSub() {
    const sub = document.getElementById("sub");
    if (!sub || typeof S === "undefined") return;
    sub.textContent = S.dog && S.dog.name ? "Training with " + S.dog.name : "Positive training, guided by Rocco";
  }
  function openSheet(html) {
    const sheet = document.getElementById("iosSheet");
    const body = document.getElementById("sheetBody");
    if (!sheet || !body) return;
    body.innerHTML = html;
    sheet.classList.add("open");
    document.body.classList.add("sheet-open");
    if (!reduceMotion()) {
      const panel = document.getElementById("sheetPanel");
      panel.classList.remove("spring");
      void panel.offsetWidth;
      panel.classList.add("spring");
    }
    haptic("MEDIUM");
  }
  function dismissSheet() {
    const sheet = document.getElementById("iosSheet");
    if (!sheet || !sheet.classList.contains("open")) return;
    sheet.classList.remove("open");
    document.body.classList.remove("sheet-open");
    haptic("LIGHT");
    const v = viewKey();
    if (SHEET_VIEWS.has(v)) location.hash = lastPage || "home";
  }
  function closeSheetKeepHash() {
    const sheet = document.getElementById("iosSheet");
    if (!sheet) return;
    sheet.classList.remove("open");
    document.body.classList.remove("sheet-open");
    const body = document.getElementById("sheetBody");
    if (body) body.innerHTML = "";
  }

  function afterRender() {
    ensureChrome();
    setTitles();
    syncSub();
    onScroll();
    springIn();
    const v = viewKey();
    const app = document.getElementById("app");
    if (!app) return;
    if (SHEET_VIEWS.has(v)) {
      const sheetHtml = app.innerHTML;
      if (lastPageHtml) app.innerHTML = lastPageHtml;
      else app.innerHTML = "";
      app.setAttribute("aria-hidden", "true");
      openSheet(sheetHtml);
    } else {
      lastPage = v;
      lastPageHtml = app.innerHTML;
      closeSheetKeepHash();
      app.removeAttribute("aria-hidden");
    }
    document.querySelectorAll("nav a, button, .btn, .chip, .lesson, .task .chk, .seg button").forEach((el) => {
      el.classList.add("hit");
    });
  }

  function boot() {
    applyTheme();
    ensureChrome();
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
    addEventListener("scroll", onScroll, { passive: true });
    // Wrap render once available
    const wrap = () => {
      if (typeof window.render !== "function") return false;
      if (window.render.__iosUx) return true;
      const prev = window.render;
      window.render = function () {
        prev.apply(this, arguments);
        afterRender();
      };
      window.render.__iosUx = true;
      afterRender();
      return true;
    };
    if (!wrap()) {
      const iv = setInterval(() => {
        if (wrap()) clearInterval(iv);
      }, 30);
      setTimeout(() => clearInterval(iv), 8000);
    }
    // Escape closes sheet
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") dismissSheet();
    });
  }

  if (document.readyState === "loading") addEventListener("DOMContentLoaded", boot);
  else boot();
})();

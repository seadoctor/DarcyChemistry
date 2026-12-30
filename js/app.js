(function () {
  window.ChemApp = window.ChemApp || {};
  let curView = "dashboard";
  let sessionSwitches = 0;
  let blurStartedAt = 0;

  function isClosedBookView(v) {
    return v === "practice" || v === "writing";
  }

  function onLeaveApp() {
    if (!isClosedBookView(curView)) return;
    if (!blurStartedAt) blurStartedAt = Date.now();
  }

  function onReturnApp() {
    if (!blurStartedAt) return;
    const awaySec = Math.max(1, Math.round((Date.now() - blurStartedAt) / 1000));
    blurStartedAt = 0;
    if (!isClosedBookView(curView)) return;
    sessionSwitches += 1;
    window.ChemApp.Store.recordFocusSwitch(awaySec);
    const badge = document.getElementById("cb-focus-badge");
    if (badge) {
      badge.className = "cb-badge warn";
      badge.textContent = `🛡️ Left App: ${sessionSwitches}×`;
    }
  }

  function renderGuidedRibbon(stageIdx, stageTitle) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const steps = Store.getDaySteps(state.activeDay);
    const keys = Store.STAGE_KEYS;
    const shortLabels = ["1 Vault", "2 Lab", "3 Drills", "4 Write"];
    const showCB = stageIdx === 2 || stageIdx === 3;
    const cbHtml = showCB
      ? `<span id="cb-focus-badge" class="cb-badge ${sessionSwitches > 0 ? 'warn' : ''}">${sessionSwitches > 0 ? `🛡️ Left App: ${sessionSwitches}×` : '🛡️ Closed-Book Focus'}</span>`
      : "";
    return `
      ${state.parentFreeMode ? `
        <div class="parent-banner">
          <span><strong>🔓 Parent Free-Explore Mode Active</strong> — All 6 days &amp; stages temporarily unlocked for preview.</span>
          <button class="btn btn-sm btn-outline" id="btn-exit-parent-mode">Return to Guided Lock</button>
        </div>` : ""}
      <div class="guided-ribbon">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="mono" style="font-size:0.78rem; color:#FFD9B0; font-weight:700;">DAY ${state.activeDay} · STAGE ${stageIdx + 1} OF 4</span>
          <strong style="font-size:0.95rem;">${stageTitle}</strong>
          ${cbHtml}
        </div>
        <div class="ribbon-dots">
          ${keys.map((k, i) => {
            const done = !!steps[k];
            const active = i === stageIdx;
            const icon = done ? "✓" : (active ? "●" : (Store.isStageUnlocked(state.activeDay, k) ? "○" : "🔒"));
            return `<span class="r-dot ${done ? 'done' : (active ? 'active' : '')}">${icon} ${shortLabels[i]}</span>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function updateGlobalChrome() {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();
    const steps = Store.getDaySteps(state.activeDay);
    const stageMap = { terms: "terms", labs: "lab", practice: "drill", writing: "writing" };

    const pct = document.getElementById("rail-readiness-pct");
    const fill = document.getElementById("rail-readiness-fill");
    const mob = document.getElementById("mob-readiness-pct");
    if (pct) pct.textContent = r.pct + "%";
    if (fill) fill.style.width = r.pct + "%";
    if (mob) mob.textContent = r.pct + "%";

    const eb = document.getElementById("nav-badge-mistakes");
    if (eb) eb.textContent = r.unresolvedMistakes > 0 ? String(r.unresolvedMistakes) : "✓";

    const st = document.getElementById("rail-streak-days");
    if (st) { const d = state.streakDays || 1; st.textContent = d + (d === 1 ? " day" : " days"); }

    document.querySelectorAll("[data-nav]").forEach(b => {
      const target = b.getAttribute("data-nav");
      const unlocked = Store.isViewUnlocked(target);
      b.classList.toggle("active", target === curView);
      b.classList.toggle("locked-nav", !unlocked);
      const badge = b.querySelector(".nav-badge");
      if (badge && stageMap[target]) {
        const sKey = stageMap[target];
        if (steps[sKey]) badge.textContent = "✓";
        else if (unlocked) badge.textContent = "●";
        else badge.textContent = "🔒";
      }
    });
  }

  function navigate(v, opts) {
    const Store = window.ChemApp.Store;
    Store.ensureActiveDayValid();
    if (!Store.isViewUnlocked(v)) {
      const next = Store.getNextStageForDay(Store.getState().activeDay);
      Store.toast(next ? `Complete Stage ${next.index + 1} (${next.label}) first to unlock the next stage!` : "Complete earlier stages first!");
      return;
    }
    if (window.ChemApp.clearPracticeTimer && v !== "practice") window.ChemApp.clearPracticeTimer();
    if (window.ChemApp.clearRecallTimer && v !== "terms") window.ChemApp.clearRecallTimer();
    if (curView !== v && isClosedBookView(v)) {
      sessionSwitches = 0;
      blurStartedAt = 0;
    }
    curView = v;
    const stage = document.getElementById("main-stage");
    if (!stage) return;
    const V = window.ChemApp.Views || {};
    const map = {
      dashboard: V.renderDashboard,
      terms: V.renderTerms,
      labs: V.renderLabs,
      practice: V.renderPractice,
      writing: V.renderWriting,
      analytics: V.renderAnalytics
    };
    const fn = map[v];
    try {
      if (typeof fn !== "function") {
        throw new Error(`Module for "${v}" did not load. Please refresh or clear cache.`);
      }
      fn(stage, opts);
    } catch (err) {
      stage.innerHTML = `
        <div class="card danger-callout" style="padding:22px;">
          <h3 style="margin:0 0 8px;">⚠️ Page Refresh Needed</h3>
          <p class="text-sm" style="margin:0 0 12px;">${String(err && err.message ? err.message : err)}</p>
          <button class="btn btn-primary btn-sm" id="btn-reload-app">Reload App Now</button>
        </div>`;
      const rb = document.getElementById("btn-reload-app");
      if (rb) rb.addEventListener("click", () => window.location.reload());
    }

    const exitBtn = document.getElementById("btn-exit-parent-mode");
    if (exitBtn) exitBtn.addEventListener("click", () => { Store.setParentFreeMode(false); Store.toast("Guided Mode restored!"); navigate("dashboard"); });
    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    window.ChemApp.Store.ensureActiveDayValid();
    document.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => navigate(b.getAttribute("data-nav"))));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) onLeaveApp();
      else onReturnApp();
    });
    window.addEventListener("blur", onLeaveApp);
    window.addEventListener("focus", onReturnApp);
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    navigate("dashboard");
  }

  window.ChemApp.navigate = navigate;
  window.ChemApp.updateGlobalChrome = updateGlobalChrome;
  window.ChemApp.renderGuidedRibbon = renderGuidedRibbon;
  window.ChemApp.getSessionSwitches = () => sessionSwitches;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

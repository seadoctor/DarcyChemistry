(function () {
  window.ChemApp = window.ChemApp || {};
  let curView = "dashboard";

  function renderGuidedRibbon(stageIdx, stageTitle) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const steps = Store.getDaySteps(state.activeDay);
    const keys = Store.STAGE_KEYS;
    const shortLabels = ["1 Vault", "2 Lab", "3 Drills", "4 Write"];
    return `
      ${state.parentFreeMode ? `
        <div class="parent-banner">
          <span><strong>🔓 Parent Free-Explore Mode Active</strong> — All 6 days &amp; stages temporarily unlocked for preview.</span>
          <button class="btn btn-sm btn-outline" id="btn-exit-parent-mode">Return to Guided Lock</button>
        </div>` : ""}
      <div class="guided-ribbon">
        <div>
          <span class="mono" style="font-size:0.78rem; color:#FFD9B0; font-weight:700;">DAY ${state.activeDay} · STAGE ${stageIdx + 1} OF 4</span>
          <strong style="margin-left:8px; font-size:0.95rem;">${stageTitle}</strong>
        </div>
        ${stageIdx >= 2 ? (() => {
          const cb = Store.getClosedBookSummary(state.activeDay);
          return cb.daySwitches === 0
            ? `<span class="focus-pill" id="live-focus-pill">🛡️ Closed-Book Focus</span>`
            : `<span class="focus-pill warn" id="live-focus-pill">⚠️ App Switched ×${cb.daySwitches}</span>`;
        })() : ""}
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
    curView = v;
    const stage = document.getElementById("main-stage");
    if (!stage) return;
    const V = window.ChemApp.Views || {};
    if (v === "dashboard" && V.renderDashboard) V.renderDashboard(stage, opts);
    else if (v === "terms" && V.renderTerms) V.renderTerms(stage, opts);
    else if (v === "labs" && V.renderLabs) V.renderLabs(stage, opts);
    else if (v === "practice" && V.renderPractice) V.renderPractice(stage, opts);
    else if (v === "writing" && V.renderWriting) V.renderWriting(stage, opts);
    else if (v === "analytics" && V.renderAnalytics) V.renderAnalytics(stage, opts);

    const exitBtn = document.getElementById("btn-exit-parent-mode");
    if (exitBtn) exitBtn.addEventListener("click", () => { Store.setParentFreeMode(false); Store.toast("Guided Mode restored!"); navigate("dashboard"); });
    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }


  // v2.2 Closed-Book Focus Monitor (active on Stage 3 Drills & Stage 4 Writing)
  let awayStartTs = null;
  function markAway() {
    const Store = window.ChemApp.Store;
    if (!Store) return;
    const st = Store.getState();
    if (st.parentFreeMode) return;
    if (curView !== "practice" && curView !== "writing") return;
    if (awayStartTs === null) awayStartTs = Date.now();
  }
  function markReturned() {
    if (awayStartTs === null) return;
    const Store = window.ChemApp.Store;
    const elapsedSec = Math.max(1, Math.round((Date.now() - awayStartTs) / 1000));
    awayStartTs = null;
    if (!Store) return;
    const st = Store.getState();
    if (st.parentFreeMode) return;
    if (curView !== "practice" && curView !== "writing") return;
    // Ignore tiny accidental <1s OS flickers (e.g. control centre edge swipe <1s)
    if (elapsedSec >= 1) {
      Store.recordAppSwitch(st.activeDay, curView, elapsedSec, window.ChemApp.currentActiveMcqId || null);
      const pill = document.getElementById("live-focus-pill");
      if (pill) {
        const cb = Store.getClosedBookSummary(st.activeDay);
        pill.className = "focus-pill warn";
        pill.textContent = "⚠️ App Switched ×" + cb.daySwitches;
      }
      Store.toast("Welcome back! Tip: Stay inside the app during Drills & Writing to keep your 🛡️ Closed-Book Focus badge.");
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) markAway();
    else markReturned();
  });
  window.addEventListener("blur", markAway);
  window.addEventListener("focus", markReturned);

  function init() {
    window.ChemApp.Store.ensureActiveDayValid();
    document.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => navigate(b.getAttribute("data-nav"))));
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    navigate("dashboard");
  }

  window.ChemApp.navigate = navigate;
  window.ChemApp.updateGlobalChrome = updateGlobalChrome;
  window.ChemApp.renderGuidedRibbon = renderGuidedRibbon;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

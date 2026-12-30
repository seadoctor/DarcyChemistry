(function () {
  window.ChemApp = window.ChemApp || {};
  let curView = "dashboard";

  function updateGlobalChrome() {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();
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

    document.querySelectorAll("[data-nav]").forEach(b => b.classList.toggle("active", b.getAttribute("data-nav") === curView));
  }

  function navigate(v, opts) {
    if (window.ChemApp.clearPracticeTimer && v !== "practice") window.ChemApp.clearPracticeTimer();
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
    updateGlobalChrome();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    document.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => navigate(b.getAttribute("data-nav"))));
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    navigate("dashboard");
  }

  window.ChemApp.navigate = navigate;
  window.ChemApp.updateGlobalChrome = updateGlobalChrome;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

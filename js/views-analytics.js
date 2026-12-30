(function () {
  window.ChemApp = window.ChemApp || {};
  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function renderAnalytics(container) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const r = Store.getOverallReadiness();
    const topics = Store.getTopicBreakdown();
    const open = state.mistakeLog.filter(m => !m.resolved);
    const cb = Store.getClosedBookSummary();
    const tc = {}; Store.ERROR_TAGS.forEach(t => tc[t] = 0); open.forEach(m => { tc[m.errorTag] = (tc[m.errorTag] || 0) + 1; });
    const rep = Store.generateParentReportText();

    container.innerHTML = `
      <div class="section-header">
        <div><div class="section-kicker">Diagnostics, Progress Backup &amp; Parent Sync</div><h2 class="section-title">Diagnostic Hub</h2></div>
        <div class="flex-wrap">
          <button class="btn btn-primary btn-sm" id="btn-cp1">📋 Copy Parent Summary</button>
          <button class="btn btn-outline btn-sm" id="btn-ej">⬇ Export JSON</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">⬆ Import JSON<input type="file" id="in-ij" accept="application/json" style="display:none;"></label>
        </div>
      </div>

      <div class="grid-4 mb-2">
        <div class="card" style="margin:0; text-align:center;"><div class="text-muted text-sm">Chemistry Readiness</div><div class="mono" style="font-size:2rem; font-weight:800; color:var(--bg-primary);">${r.pct}%</div><div class="bar-track mt-1"><div class="bar-fill teal" style="width:${r.pct}%;"></div></div></div>
        <div class="card" style="margin:0; text-align:center;"><div class="text-muted text-sm">PT Speed Score</div><div class="mono" style="font-size:2rem; font-weight:800; color:var(--accent-cyan);">${state.ptChallengeScore || 0}</div><div class="text-sm text-muted">Periodic Deductions</div></div>
        <div class="card" style="margin:0; text-align:center;"><div class="text-muted text-sm">Precision MCQs</div><div class="mono" style="font-size:2rem; font-weight:800; color:var(--accent-teal);">${r.mcqCorrect}<span style="font-size:1rem; color:var(--ink-muted);">/${r.mcqTotal}</span></div><div class="text-sm text-muted">Active Recall Bank</div></div>
        <div class="card" style="margin:0; text-align:center;"><div class="text-muted text-sm">Open Mistakes</div><div class="mono" style="font-size:2rem; font-weight:800; color:${open.length?'var(--accent-copper)':'var(--accent-teal)'};">${open.length}</div><div class="text-sm text-muted">Streak: ${state.streakDays} day(s)</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-kicker">Topics 1 &amp; 2 Coverage</div>
          <h3 style="margin-bottom:14px;">Topic-by-Topic Mastery</h3>
          ${topics.map(tp => `<div style="margin-bottom:13px;"><div class="flex-between text-sm" style="margin-bottom:4px;"><span><span class="pill pill-primary" style="padding:1px 7px; font-size:0.68rem;">${tp.unit}</span> <strong>${esc(tp.label)}</strong></span><span class="mono" style="font-weight:700;">${tp.pct}%</span></div><div class="bar-track"><div class="bar-fill ${tp.pct>=75?'teal':tp.pct>=40?'amber':'copper'}" style="width:${tp.pct}%;"></div></div></div>`).join("")}
        </div>
        <div class="card">
          <div class="section-kicker">Cognitive Error Diagnosis</div>
          <h3 style="margin-bottom:14px;">Error Pattern Breakdown</h3>
          ${Store.ERROR_TAGS.map(tag => {
            const c = tc[tag] || 0; const w = open.length ? Math.round((c / open.length) * 100) : 0;
            return `<div style="margin-bottom:12px;"><div class="flex-between text-sm" style="margin-bottom:4px;"><strong>${esc(tag)}</strong><span class="mono">${c} item(s)</span></div><div class="bar-track"><div class="bar-fill copper" style="width:${w}%;"></div></div></div>`;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-2"><div><div class="section-kicker">Targeted Redo Queue</div><h3 style="margin:0;">Active Mistakes (${open.length})</h3></div>${open.length?`<button class="btn btn-sm btn-copper" id="btn-go-pt">Practice Periodic Table Lab →</button>`:""}</div>
        ${!open.length ? `<div style="text-align:center; padding:20px; color:var(--accent-teal); font-weight:600;">${r.mcqAttempted === 0 ? '📌 No MCQ drills attempted yet — complete Stage 3 Precision Drills to diagnose gaps!' : (r.pct < 75 ? '✓ Clean slate so far — keep working through your daily stages!' : '✓ Clean slate! Ready for top marks in Chemistry.')}</div>` : `
          <div class="data-table-wrap"><table class="data-table"><thead><tr><th>Source</th><th>Item</th><th>Error Tag</th><th>Action</th></tr></thead><tbody>
            ${open.slice(0,25).map(m => `<tr><td><span class="pill pill-primary" style="font-size:0.7rem;">${esc(m.source)}</span></td><td>${esc(m.title)}</td><td><span class="pill pill-copper" style="font-size:0.72rem;">${esc(m.errorTag)}</span></td><td><button class="btn btn-sm btn-outline" data-res="${esc(m.id)}">Clear ✓</button></td></tr>`).join("")}
          </tbody></table></div>`}
      </div>

      <!-- Closed-Book Focus & Study Habits Telemetry -->
      <div class="card" style="border-left:4px solid ${cb.appSwitches === 0 && cb.pasteAttempts === 0 ? 'var(--accent-teal)' : 'var(--accent-copper)'};">
        <div class="flex-between mb-1">
          <div>
            <div class="section-kicker">Closed-Book Integrity &amp; Study Habits</div>
            <h3 style="margin:0;">${cb.appSwitches === 0 && cb.pasteAttempts === 0 ? '🛡️ Verified Closed-Book Focus' : '⚠️ App-Switch / Paste Telemetry Logged'}</h3>
          </div>
          <span class="text-sm text-muted">Monitored during Stage 3 Drills &amp; Stage 4 Writing</span>
        </div>
        <div class="grid-4 mt-2">
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.appSwitches ? 'var(--accent-copper)' : 'var(--accent-teal)'};">${cb.appSwitches}</div>
            <div class="text-sm text-muted">App Switches (${cb.awaySeconds}s)</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.pasteAttempts ? 'var(--accent-copper)' : 'var(--accent-teal)'};">${cb.pasteAttempts}</div>
            <div class="text-sm text-muted">Paste Blocked</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800; color:${cb.fastCards > 3 ? 'var(--accent-copper)' : 'var(--accent-teal)'};">${cb.fastCards}</div>
            <div class="text-sm text-muted">Fast Cards (&lt;6s)</div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:10px; padding:10px 12px; text-align:center;">
            <div class="mono" style="font-size:1.35rem; font-weight:800;">${cb.avgMcqSec ? cb.avgMcqSec + 's' : '—'}</div>
            <div class="text-sm text-muted">Avg MCQ Time</div>
          </div>
        </div>
      </div>

      <div class="card" style="border-left:4px solid var(--accent-amber);">
        <div class="flex-between">
          <div>
            <div class="section-kicker">Parent / Tutor Control</div>
            <h3 style="margin:0 0 4px;">Sequential Focus Lock (${state.parentFreeMode ? 'Temporarily Unlocked' : 'Active — Guided Mode'})</h3>
            <div class="text-sm text-muted">Keep ON for students so each day &amp; stage is completed step-by-step in order.</div>
          </div>
          <button class="btn btn-sm ${state.parentFreeMode ? 'btn-copper' : 'btn-outline'}" id="btn-toggle-parent-free">
            ${state.parentFreeMode ? '🔒 Restore Student Lock' : '🔓 Parent Free-Explore Mode'}
          </button>
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1"><div><div class="section-kicker">Shareable Snapshot</div><h3 style="margin:0;">Parent / Tutor Progress Report</h3></div><button class="btn btn-sm btn-primary" id="btn-cp2">📋 Copy Text</button></div>
        <pre style="background:var(--bg-subtle); padding:14px 16px; border-radius:10px; font-family:var(--font-mono); font-size:0.78rem; white-space:pre-wrap; margin:10px 0 16px;">${esc(rep)}</pre>
        <div class="flex-between" style="border-top:1px solid var(--border-light); padding-top:14px;">
          <span class="text-sm text-muted">Progress auto-saves locally on this iPad/browser.</span>
          <button class="btn btn-sm btn-ghost" style="color:var(--accent-danger);" id="btn-rst">Reset All Progress</button>
        </div>
      </div>
    `;

    function cp() {
      const txt = Store.generateParentReportText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => Store.toast("Parent summary copied!"));
      else { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); document.body.removeChild(t); Store.toast("Copied!"); }
    }
    ["btn-cp1","btn-cp2"].forEach(id => { const b = document.getElementById(id); if (b) b.addEventListener("click", cp); });
    const ej = document.getElementById("btn-ej"); if (ej) ej.addEventListener("click", () => { Store.exportJSON(); Store.toast("Backup JSON downloaded!"); });
    const ij = document.getElementById("in-ij"); if (ij) ij.addEventListener("change", e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => { try { Store.importJSON(rd.result); Store.toast("Backup restored!"); renderAnalytics(container); } catch (err) { Store.toast("Invalid JSON file."); } };
      rd.readAsText(f);
    });
    container.querySelectorAll("[data-res]").forEach(b => b.addEventListener("click", () => { Store.resolveMistake(b.getAttribute("data-res")); renderAnalytics(container); }));
    const gp = document.getElementById("btn-go-pt"); if (gp) gp.addEventListener("click", () => window.ChemApp.navigate("labs", { labId: "periodic_lab" }));
    const rs = document.getElementById("btn-rst"); if (rs) rs.addEventListener("click", () => { if (window.confirm("Reset all AtomForge progress?")) { Store.resetProgress(); renderAnalytics(container); } });
    const pToggle = document.getElementById("btn-toggle-parent-free");
    if (pToggle) pToggle.addEventListener("click", () => {
      if (!state.parentFreeMode) {
        if (!window.confirm("Parent Preview: temporarily unlock all 6 days & stages for inspection?")) return;
        Store.setParentFreeMode(true); Store.toast("Parent Free-Explore Mode enabled.");
      } else {
        Store.setParentFreeMode(false); Store.toast("Student Guided Lock restored!");
      }
      renderAnalytics(container);
    });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderAnalytics = renderAnalytics;
})();

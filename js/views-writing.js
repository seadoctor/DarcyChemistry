(function () {
  window.ChemApp = window.ChemApp || {};
  let activeId = null, showScaf = false, showMod = false, checked = false;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }

  function evalDraft(p, txt) {
    const low = " " + (txt || "").toLowerCase();
    const res = p.rubric.map(c => ({ label: c.label, hit: c.patterns.some(pat => low.includes(pat)) }));
    const hits = res.filter(r => r.hit).length;
    const warnings = (p.banned || []).filter(b => low.includes(b.pat));
    return { res, hits, total: p.rubric.length, warnings, est: Math.round((hits / p.rubric.length) * p.marks), passed: (hits / p.rubric.length) >= 0.75 && warnings.length === 0 };
  }

  function renderWriting(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const syllabus = window.ChemApp.SYLLABUS || [];
    const day = state.activeDay;
    const dayObj = syllabus.find(d => d.day === day) || syllabus[0];
    const allPrompts = window.ChemApp.WRITING || [];
    const allowed = state.parentFreeMode ? allPrompts : allPrompts.filter(x => (dayObj.writingIds || []).includes(x.id));

    if (opts && opts.promptId && allowed.some(x => x.id === opts.promptId)) {
      activeId = opts.promptId; showScaf = false; showMod = false; checked = false;
    } else if (!activeId || !allowed.some(x => x.id === activeId)) {
      activeId = (allowed[0] && allowed[0].id) || allPrompts[0].id;
      showScaf = false; showMod = false; checked = false;
    }

    const p = allPrompts.find(x => x.id === activeId) || allPrompts[0];
    const saved = state.writingDrafts[p.id] || { text: "", score: 0, max: p.rubric.length, hasBanned: false };
    const ev = evalDraft(p, saved.text);
    const words = (saved.text || "").trim() ? saved.text.trim().split(/\s+/).length : 0;
    const unlockedHelp = state.parentFreeMode || (words >= 20 && (checked || !!saved.checkedOnce));
    const dayDone = Store.isDayComplete(day);
    const hasNext = day < syllabus.length;
    const ribbon = window.ChemApp.renderGuidedRibbon(3, "3–4 Mark Chemistry Explanation");

    container.innerHTML = `
      ${ribbon}
      ${dayDone ? `
        <div class="handoff-banner">
          <div>
            <h3>🎉 Day ${day} Complete! ${hasNext ? `Day ${day + 1} is Now Unlocked!` : 'Full 6-Day Chemistry Sprint Complete!'}</h3>
            <p>All 4 stages verified! ${hasNext ? 'Ready for the next day whenever you are.' : 'Export your final summary for review!'}</p>
          </div>
          <div class="flex-wrap">
            <button class="btn btn-outline" style="background:rgba(255,255,255,0.16); color:#FFF; border-color:rgba(255,255,255,0.35);" id="btn-cw-stats">📋 Parent Summary</button>
            ${hasNext ? `<button class="btn btn-amber" id="btn-cw-nextday">Unlock &amp; Start Day ${day + 1} →</button>` : ""}
          </div>
        </div>` : ""}

      <div class="section-header">
        <div><div class="section-kicker">Stage 4 · Structured 3–4 Mark Explanations</div><h2 class="section-title">Day ${day} Chemistry Writing</h2></div>
        <span class="pill ${ev.passed ? 'pill-teal' : 'pill-amber'} mono">Pass Gate: ≥75% Rubric Criteria</span>
      </div>

      ${allowed.length > 1 ? `
        <div class="card" style="padding:14px 16px;">
          <div class="text-sm text-muted mb-1">${state.parentFreeMode ? 'All Prompts (Parent Mode):' : `Day ${day} Prompt(s) — pass at least 1 to complete Day ${day}:`}</div>
          <div class="flex-wrap">
            ${allowed.map(it => {
              const d = state.writingDrafts[it.id];
              const ok = d && d.max && (d.score / d.max) >= 0.75 && !d.hasBanned;
              return `<button class="btn btn-sm ${it.id===p.id?'btn-primary':'btn-outline'}" data-wid="${it.id}">${ok?'✓ ':''}${it.marks}m · ${esc(it.badge)}</button>`;
            }).join("")}
          </div>
        </div>` : ""}

      <div class="card">
        <div class="flex-between mb-1">
          <div class="flex-wrap">
            <span class="pill pill-copper">${esc(p.badge)}</span>
            <span class="pill pill-primary mono">${p.marks} Marks</span>
            ${saved.usedScaffold ? '<span class="pill pill-copper">Scaffold Used</span>' : ''}
          </div>
          <span class="mono text-muted">${words} words</span>
        </div>
        <h3 style="font-size:1.22rem; margin:8px 0 6px;">${esc(p.prompt)}</h3>
        <p class="text-sm text-muted mb-2"><strong>Examiner Guidance:</strong> ${esc(p.guidance)}</p>

        <div class="flex-wrap mb-2">
          <button class="btn btn-sm btn-outline" id="btn-cw-scaf" ${unlockedHelp ? '' : 'disabled'}>
            ${unlockedHelp ? (showScaf ? 'Hide Step-by-Step Scaffold' : 'Show Step-by-Step Scaffold') : '🔒 Write ≥20 words & Check first to unlock Scaffold'}
          </button>
          <span class="text-sm text-muted">Write closed-book first — earn an Independent Essay credit!</span>
        </div>
        ${showScaf && unlockedHelp ? `<div style="background:var(--accent-amber-soft); border-left:4px solid var(--accent-amber); padding:12px 16px; border-radius:0 10px 10px 0; margin-bottom:14px; font-size:0.88rem;"><ul style="margin:0; padding-left:18px;">${p.scaffolds.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}

        <textarea id="cw-ta" class="pee-textarea" placeholder="Write your full Chemistry explanation in your own words using precise terms and Periodic Table rules...">${esc(saved.text)}</textarea>

        ${ev.warnings.length ? `<div class="mt-2">${ev.warnings.map(w => `<div class="danger-callout mb-1"><strong>⚠️ Examiner Precision Alert:</strong> ${esc(w.warn)}</div>`).join("")}</div>` : ""}

        <div class="flex-between mt-2">
          <div class="flex-wrap">
            <button class="btn btn-primary" id="btn-cw-chk">Check Answer &amp; Verify Stage 4</button>
            <button class="btn btn-outline" id="btn-cw-mod" ${unlockedHelp ? '' : 'disabled'}>
              ${unlockedHelp ? (showMod ? 'Hide Model Answer' : 'Compare with Model Answer') : '🔒 Check ≥20-word Draft First'}
            </button>
          </div>
          ${checked ? `<span class="pill ${ev.passed?'pill-teal':'pill-copper'} mono" style="padding:6px 14px;">Points: ${ev.hits}/${ev.total} · Est. ${ev.est}/${p.marks}m</span>` : ""}
        </div>

        <div class="mt-2" style="background:var(--bg-elevated); border:1px solid var(--border-light); border-radius:12px; padding:14px 16px;">
          <div class="text-sm" style="font-weight:700; color:var(--bg-primary); margin-bottom:8px;">Marking Criteria Checklist:</div>
          <div class="flex-wrap">${ev.res.map(r => `<span class="rubric-chip ${checked||saved.text.length>15?(r.hit?'hit':'miss'):''}">${r.hit?'✓':'○'} ${esc(r.label)}</span>`).join("")}</div>
        </div>

        ${showMod && unlockedHelp ? `<div class="ok-callout mt-2" style="padding:16px 18px; border-radius:12px;"><div class="section-kicker" style="color:var(--accent-teal); margin-bottom:4px;">Full-Mark Model Answer</div><p style="margin:0; font-size:0.95rem; line-height:1.68;">${bold(p.modelAnswer)}</p></div>` : ""}
      </div>
    `;

    container.querySelectorAll("[data-wid]").forEach(b => b.addEventListener("click", () => { activeId = b.getAttribute("data-wid"); showScaf = false; showMod = false; checked = false; renderWriting(container); }));
    const ta = document.getElementById("cw-ta");
    if (ta) {
      ta.addEventListener("input", () => {
        const e2 = evalDraft(p, ta.value);
        state.writingDrafts[p.id] = Object.assign({}, state.writingDrafts[p.id] || {}, { text: ta.value, score: e2.hits, max: e2.total, hasBanned: e2.warnings.length > 0 });
        Store.saveState();
      });
      ta.addEventListener("paste", e => { e.preventDefault(); Store.recordPasteAttempt(); Store.toast("Type in your own words to lock it into exam memory!"); });
    }
    const sc = document.getElementById("btn-cw-scaf");
    if (sc) sc.addEventListener("click", () => {
      if (!unlockedHelp) return;
      showScaf = !showScaf;
      if (showScaf) Store.recordScaffoldUse(p.id);
      renderWriting(container);
    });
    const md = document.getElementById("btn-cw-mod");
    if (md) md.addEventListener("click", () => {
      if (!unlockedHelp) return;
      showMod = !showMod;
      if (showMod) Store.recordModelUse(p.id);
      renderWriting(container);
    });
    const ck = document.getElementById("btn-cw-chk");
    if (ck) ck.addEventListener("click", () => {
      const txt = ta ? ta.value : "";
      const wCount = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      const e2 = evalDraft(p, txt);
      state.writingDrafts[p.id] = Object.assign({}, state.writingDrafts[p.id] || {}, { text: txt, score: e2.hits, max: e2.total, hasBanned: e2.warnings.length > 0, checkedOnce: wCount >= 20 || !!(state.writingDrafts[p.id] && state.writingDrafts[p.id].checkedOnce) });
      checked = true;
      if (e2.warnings.length) {
        Store.logMistake("write:" + p.id, "3–4m Writing", p.prompt.slice(0, 68), p.topic, "Ion Charge / Formula Error");
        Store.toast("Fix the red Examiner Precision Alert to pass Stage 4!");
      } else if (!e2.passed) {
        Store.logMistake("write:" + p.id, "3–4m Writing", p.prompt.slice(0, 68), p.topic, "Periodic Table Lookup Error");
        Store.toast(wCount < 20 ? `Write at least 20 words first (${wCount}/20) — then check again!` : `Hit ${e2.hits}/${e2.total} criteria — add missing orange points to pass Stage 4!`);
      } else {
        Store.resolveMistake("write:" + p.id);
        Store.setDayStep(day, "writing", true);
        Store.toast(`🎉 Stage 4 passed (${e2.hits}/${e2.total})! Day ${day} complete!`);
      }
      renderWriting(container);
    });
    const cs = document.getElementById("btn-cw-stats"); if (cs) cs.addEventListener("click", () => window.ChemApp.navigate("analytics"));
    const cnd = document.getElementById("btn-cw-nextday"); if (cnd) cnd.addEventListener("click", () => { state.activeDay = Math.min(syllabus.length, day + 1); Store.saveState(); window.ChemApp.navigate("dashboard"); });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderWriting = renderWriting;
})();

(function () {
  window.ChemApp = window.ChemApp || {};
  let activeId = "w_pt_ions", showScaf = false, showMod = false, checked = false;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function bold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }

  function evalDraft(p, txt) {
    const low = " " + (txt || "").toLowerCase();
    const res = p.rubric.map(c => ({ label: c.label, hit: c.patterns.some(pat => low.includes(pat)) }));
    const hits = res.filter(r => r.hit).length;
    return { res, hits, total: p.rubric.length, est: Math.round((hits / p.rubric.length) * p.marks) };
  }

  function renderWriting(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const list = window.ChemApp.WRITING || [];
    if (opts && opts.promptId) { activeId = opts.promptId; showScaf = false; showMod = false; checked = false; }
    const p = list.find(x => x.id === activeId) || list[0];
    const saved = state.writingDrafts[p.id] || { text: "", score: 0, max: p.rubric.length };
    const ev = evalDraft(p, saved.text);
    const words = (saved.text || "").trim() ? saved.text.trim().split(/\s+/).length : 0;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Structured 3–4 Mark Chemistry Explanations</div>
          <h2 class="section-title">Chemistry Explanation Studio</h2>
        </div>
        <button class="btn btn-sm btn-outline" id="btn-cw-mark">✓ Mark Day ${state.activeDay} Writing Complete</button>
      </div>

      <div class="card" style="padding:16px 18px;">
        <div class="text-sm text-muted mb-1">Choose a structured exam question:</div>
        <div class="flex-wrap">
          ${list.map(it => {
            const d = state.writingDrafts[it.id];
            const ok = d && d.max && (d.score / d.max) >= 0.75;
            return `<button class="btn btn-sm ${it.id===p.id?'btn-primary':'btn-outline'}" data-wid="${it.id}">${ok?'✓ ':''}Day ${it.day} · ${it.marks}m · ${esc(it.badge)}</button>`;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="flex-between mb-1">
          <div class="flex-wrap"><span class="pill pill-copper">${esc(p.badge)}</span><span class="pill pill-primary mono">${p.marks} Marks</span></div>
          <span class="mono text-muted">${words} words</span>
        </div>
        <h3 style="font-size:1.22rem; margin:8px 0 6px;">${esc(p.prompt)}</h3>
        <p class="text-sm text-muted mb-2"><strong>Examiner Guidance:</strong> ${esc(p.guidance)}</p>

        <div class="flex-wrap mb-2">
          <button class="btn btn-sm btn-outline" id="btn-cw-scaf">${showScaf?'Hide':'Show'} Step-by-Step Scaffold</button>
        </div>
        ${showScaf ? `<div style="background:var(--accent-amber-soft); border-left:4px solid var(--accent-amber); padding:12px 16px; border-radius:0 10px 10px 0; margin-bottom:14px; font-size:0.88rem;"><ul style="margin:0; padding-left:18px;">${p.scaffolds.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}

        <textarea id="cw-ta" class="pee-textarea" placeholder="Write your full Chemistry explanation here using precise terms and Periodic Table rules...">${esc(saved.text)}</textarea>

        <div class="flex-between mt-2">
          <div class="flex-wrap">
            <button class="btn btn-primary" id="btn-cw-chk">Run Auto-Rubric Check</button>
            <button class="btn btn-outline" id="btn-cw-mod">${showMod?'Hide':'Compare with'} Full-Mark Model Answer</button>
          </div>
          ${checked ? `<span class="pill ${ev.hits>=ev.total-1?'pill-teal':'pill-copper'} mono">Points: ${ev.hits}/${ev.total} · Est. ${ev.est}/${p.marks}m</span>` : ""}
        </div>

        <div class="mt-2" style="background:var(--bg-elevated); border:1px solid var(--border-light); border-radius:12px; padding:14px 16px;">
          <div class="text-sm" style="font-weight:700; color:var(--bg-primary); margin-bottom:8px;">Marking Criteria Checklist:</div>
          <div class="flex-wrap">${ev.res.map(r => `<span class="rubric-chip ${checked||saved.text.length>15?(r.hit?'hit':'miss'):''}">${r.hit?'✓':'○'} ${esc(r.label)}</span>`).join("")}</div>
        </div>

        ${showMod ? `<div class="ok-callout mt-2" style="padding:16px 18px; border-radius:12px;"><div class="section-kicker" style="color:var(--accent-teal); margin-bottom:4px;">Full-Mark Model Answer</div><p style="margin:0; font-size:0.95rem; line-height:1.68;">${bold(p.modelAnswer)}</p></div>` : ""}
      </div>
    `;

    container.querySelectorAll("[data-wid]").forEach(b => b.addEventListener("click", () => { activeId = b.getAttribute("data-wid"); showScaf = false; showMod = false; checked = false; renderWriting(container); }));
    const ta = document.getElementById("cw-ta");
    if (ta) ta.addEventListener("input", () => { const e2 = evalDraft(p, ta.value); state.writingDrafts[p.id] = { text: ta.value, score: e2.hits, max: e2.total }; Store.saveState(); });
    const sc = document.getElementById("btn-cw-scaf"); if (sc) sc.addEventListener("click", () => { showScaf = !showScaf; renderWriting(container); });
    const md = document.getElementById("btn-cw-mod"); if (md) md.addEventListener("click", () => { showMod = !showMod; renderWriting(container); });
    const ck = document.getElementById("btn-cw-chk"); if (ck) ck.addEventListener("click", () => {
      const txt = ta ? ta.value : ""; const e2 = evalDraft(p, txt);
      state.writingDrafts[p.id] = { text: txt, score: e2.hits, max: e2.total }; checked = true;
      if ((e2.hits / e2.total) < 0.75) Store.logMistake("write:" + p.id, "3–4m Writing", p.prompt.slice(0, 68), p.topic, "Periodic Table Lookup Error");
      else Store.resolveMistake("write:" + p.id);
      Store.saveState(); Store.toast(`Rubric check: ${e2.hits}/${e2.total} criteria hit!`); renderWriting(container);
    });
    const mk = document.getElementById("btn-cw-mark"); if (mk) mk.addEventListener("click", () => { Store.setDayStep(state.activeDay, "writing", true); Store.toast("Day " + state.activeDay + " Writing complete!"); });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderWriting = renderWriting;
})();

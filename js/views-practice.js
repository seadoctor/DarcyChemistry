(function () {
  window.ChemApp = window.ChemApp || {};
  let mode = "mcq", mf = "day", idx = 0, ans = null, cIdx = 0, cChk = false, cSel = {};
  let mQ = [], mAns = {}, mSub = false, mSec = 0, mTid = null;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function clearT() { if (mTid) { clearInterval(mTid); mTid = null; } }
  function fmt(s) { return String(Math.floor(s/60)).padStart(2,"0") + ":" + String(s%60).padStart(2,"0"); }
  function shuf(arr) { const a = arr.slice(); for (let i=a.length-1; i>0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

  function startMock(container) {
    clearT();
    mQ = shuf(window.ChemApp.MCQS || []).slice(0, 20);
    mAns = {}; mSub = false; mSec = 20 * 60;
    mTid = setInterval(() => {
      mSec = Math.max(0, mSec - 1);
      const el = document.getElementById("chem-mock-t");
      if (el) el.textContent = fmt(mSec);
      if (mSec === 0 && !mSub) submitMock(container);
    }, 1000);
  }

  function submitMock(container) {
    clearT(); mSub = true;
    const Store = window.ChemApp.Store;
    mQ.forEach(q => Store.recordQuizAnswer(q, mAns[q.id] === q.ans, mAns[q.id] === q.ans ? "" : "Periodic Table Lookup Error"));
    renderPractice(container);
  }

  function getList() {
    const all = window.ChemApp.MCQS || [];
    const st = window.ChemApp.Store.getState();
    if (mf === "day") {
      if (st.activeDay === 6) return all;
      const cur = all.filter(q => q.day === st.activeDay);
      const prev = all.filter(q => q.day < st.activeDay && st.quizResults[q.id] && !st.quizResults[q.id].correct).slice(0, 2);
      return prev.concat(cur);
    }
    if (mf === "missed") return all.filter(q => st.quizResults[q.id] && !st.quizResults[q.id].correct);
    return all;
  }

  function renderPractice(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    if (opts && opts.mode) {
      clearT(); mode = opts.mode;
      if (opts.filterDay) { mf = "day"; idx = 0; ans = null; }
      if (mode === "mock") startMock(container);
    }

    const head = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Periodic Table, Formulae &amp; Reaction Precision</div>
          <h2 class="section-title">Precision Drills &amp; Timed Mock</h2>
        </div>
        <div class="segmented">
          <button class="seg-btn ${mode==='mcq'?'active':''}" data-pm="mcq">MCQs (36)</button>
          <button class="seg-btn ${mode==='cloze'?'active':''}" data-pm="cloze">Logic Cloze (3)</button>
          <button class="seg-btn ${mode==='mock'?'active':''}" data-pm="mock">20-Q Timed Mock</button>
        </div>
      </div>
    `;

    let body = "";
    if (mode === "mcq") {
      const list = getList();
      if (idx >= list.length) idx = 0;
      const q = list[idx];
      const res = q ? state.quizResults[q.id] : null;
      const curTag = (res && res.lastErrorTag) || Store.ERROR_TAGS[0];
      const letters = ["A","B","C","D"];

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">
              <button class="btn btn-sm ${mf==='day'?'btn-primary':'btn-outline'}" data-mf="day">Day ${state.activeDay} + Interleaved</button>
              <button class="btn btn-sm ${mf==='missed'?'btn-copper':'btn-outline'}" data-mf="missed">Redo Missed</button>
              <button class="btn btn-sm ${mf==='all'?'btn-primary':'btn-outline'}" data-mf="all">All 36 MCQs</button>
            </div>
            <span class="mono text-muted">${list.length ? (idx+1)+"/"+list.length : "0/0"}</span>
          </div>
          ${q ? `
            <span class="pill pill-primary mb-1">Day ${q.day}</span>
            <h3 style="font-size:1.16rem; line-height:1.42; margin:8px 0 12px;">${esc(q.q)}</h3>
            <div class="option-list">
              ${q.options.map((op, i) => {
                let cls = "option-btn";
                if (ans !== null) { if (i === q.ans) cls += " correct"; else if (i === ans) cls += " wrong"; }
                return `<button class="${cls}" data-ans="${i}" ${ans!==null?'disabled':''}><span class="option-letter">${letters[i]}</span><span>${esc(op)}</span></button>`;
              }).join("")}
            </div>
            ${ans !== null ? `
              <div class="${ans===q.ans?'ok-callout':'danger-callout'}">
                <strong>${ans===q.ans?'✓ Spot-on!':'✕ Review:'}</strong>
                <div class="mt-1 text-sm">${esc(q.exp)}</div>
                ${ans !== q.ans ? `
                  <div class="mt-2" style="padding-top:8px; border-top:1px solid rgba(184,50,66,0.2);">
                    <div style="font-size:0.78rem; font-weight:700;">Tag your error category:</div>
                    <div class="error-tag-bar">${Store.ERROR_TAGS.map(t => `<button class="err-chip ${curTag===t?'selected':''}" data-et="${esc(t)}">${esc(t)}</button>`).join("")}</div>
                  </div>` : ""}
              </div>` : ""}
            <div class="flex-between mt-3" style="border-top:1px solid var(--border-light); padding-top:14px;">
              <button class="btn btn-sm btn-ghost" id="q-prev">← Prev</button>
              <button class="btn btn-sm btn-outline" id="q-mark">✓ Mark Day ${state.activeDay} Drill Complete</button>
              <button class="btn btn-sm btn-primary" id="q-next">Next Question →</button>
            </div>
          ` : `<div style="text-align:center; padding:30px;"><h3>🎉 Zero missed questions!</h3><button class="btn btn-primary mt-1" data-mf="all">Practice All 36</button></div>`}
        </div>
      `;
    } else if (mode === "cloze") {
      const clozes = window.ChemApp.CLOZES || [];
      const c = clozes[cIdx] || clozes[0];
      const total = c.segments.filter(s => s.blank !== undefined).length;
      let hits = 0;
      const html = c.segments.map(seg => {
        if (seg.text) return esc(seg.text);
        const k = c.id + "_" + seg.blank;
        const val = cSel[k] || "";
        let cls = "cloze-select";
        if (cChk) { if (val === seg.ans) { cls += " correct"; hits++; } else cls += " wrong"; }
        return `<select class="${cls}" data-ck="${k}"><option value="">[ choose ]</option>${seg.options.map(op => `<option value="${esc(op)}" ${val===op?'selected':''}>${esc(op)}</option>`).join("")}</select>`;
      }).join("");
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">${clozes.map((cl, i) => `<button class="btn btn-sm ${i===cIdx?'btn-primary':'btn-outline'}" data-ci="${i}">${i+1}. ${esc(cl.badge)}</button>`).join("")}</div>
            ${state.clozeScores[c.id] ? `<span class="pill pill-teal mono">Best: ${state.clozeScores[c.id].best}/${state.clozeScores[c.id].total}</span>` : ""}
          </div>
          <h3 style="margin:6px 0 12px;">${esc(c.title)}</h3>
          <div style="background:#F9FAFD; border:1.5px solid var(--border-strong); border-radius:14px; padding:20px 22px; font-size:1.03rem; line-height:2.1;">${html}</div>
          <div class="flex-between mt-2">
            <div class="flex-wrap"><button class="btn btn-primary" id="btn-cc">Check Exact Terms</button><button class="btn btn-outline" id="btn-cr">Reset</button></div>
            ${cChk ? `<span class="pill ${hits===total?'pill-teal':'pill-copper'} mono">Score: ${hits}/${total}</span>` : ""}
          </div>
        </div>
      `;
    } else {
      if (!mQ.length) startMock(container);
      const answered = Object.keys(mAns).length;
      let sc = 0;
      if (mSub) mQ.forEach(q => { if (mAns[q.id] === q.ans) sc++; });
      const pct = mQ.length ? Math.round((sc / mQ.length) * 100) : 0;
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div><div class="section-kicker">Full 2-Topic Chemistry Readiness Test</div><h3 style="margin:0;">20-Question Timed Mock Exam</h3></div>
            <div class="flex-wrap"><span class="pill ${mSec<180?'pill-danger':'pill-primary'} mono" style="font-size:0.95rem; padding:6px 14px;">⏱ <span id="chem-mock-t">${fmt(mSec)}</span></span><button class="btn btn-sm btn-outline" id="btn-nm">New Paper</button></div>
          </div>
          ${mSub ? `<div class="${pct>=80?'ok-callout':'trap-callout'} mb-2" style="padding:16px; border-radius:12px;"><h3 style="margin:0 0 4px;">Final Score: ${sc}/${mQ.length} (${pct}%)</h3><div class="text-sm">${pct>=85?'🏆 Brilliant Chemistry mastery across both units!':'📌 Check every red item below and revisit the Periodic Table Lab.'}</div></div>` : ""}
          ${mQ.map((q, i) => {
            const pk = mAns[q.id];
            return `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:14px 16px; margin-bottom:12px; background:#F9FAFD;">
                <strong style="color:var(--bg-primary);">Q${i+1}. ${esc(q.q)}</strong>
                <div class="option-list" style="margin:8px 0 4px;">
                  ${q.options.map((op, oi) => {
                    let cls = "option-btn";
                    if (mSub) { if (oi === q.ans) cls += " correct"; else if (oi === pk) cls += " wrong"; }
                    const st = (!mSub && pk === oi) ? "border-color:var(--bg-primary); background:var(--bg-primary-soft); font-weight:700;" : "";
                    return `<button class="${cls}" style="min-height:38px; padding:8px 12px; font-size:0.88rem; ${st}" data-mq="${q.id}" data-mi="${oi}" ${mSub?'disabled':''}>${esc(op)}</button>`;
                  }).join("")}
                </div>
                ${mSub ? `<div class="text-sm mt-1" style="color:${pk===q.ans?'var(--accent-teal)':'var(--accent-danger)'};"><strong>${pk===q.ans?'✓':'✕'}</strong> ${esc(q.exp)}</div>` : ""}
              </div>`;
          }).join("")}
          ${!mSub ? `<div style="text-align:center; margin-top:14px;"><button class="btn btn-teal" id="btn-sm" style="min-width:250px;">Submit &amp; Mark Exam (${answered}/20)</button></div>` : ""}
        </div>
      `;
    }

    container.innerHTML = head + body;
    container.querySelectorAll("[data-pm]").forEach(b => b.addEventListener("click", () => { clearT(); mode = b.getAttribute("data-pm"); if (mode==="mock") startMock(container); renderPractice(container); }));
    container.querySelectorAll("[data-mf]").forEach(b => b.addEventListener("click", () => { mf = b.getAttribute("data-mf"); idx = 0; ans = null; renderPractice(container); }));
    container.querySelectorAll("[data-ans]").forEach(b => b.addEventListener("click", () => {
      const q = getList()[idx]; if (!q) return;
      ans = Number(b.getAttribute("data-ans"));
      Store.recordQuizAnswer(q, ans === q.ans, ans === q.ans ? "" : Store.ERROR_TAGS[0]);
      renderPractice(container);
    }));
    container.querySelectorAll("[data-et]").forEach(b => b.addEventListener("click", () => {
      const q = getList()[idx]; if (!q) return;
      const t = b.getAttribute("data-et");
      state.quizResults[q.id].lastErrorTag = t; Store.updateMistakeTag("mcq:" + q.id, t); Store.toast("Tagged: " + t); renderPractice(container);
    }));
    const qp = document.getElementById("q-prev"); if (qp) qp.addEventListener("click", () => { idx = (idx - 1 + Math.max(1, getList().length)) % Math.max(1, getList().length); ans = null; renderPractice(container); });
    const qn = document.getElementById("q-next"); if (qn) qn.addEventListener("click", () => { idx = (idx + 1) % Math.max(1, getList().length); ans = null; renderPractice(container); });
    const qm = document.getElementById("q-mark"); if (qm) qm.addEventListener("click", () => { Store.setDayStep(state.activeDay, "drill", true); Store.toast("Day " + state.activeDay + " Drill complete!"); });

    container.querySelectorAll("[data-ci]").forEach(b => b.addEventListener("click", () => { cIdx = Number(b.getAttribute("data-ci")); cChk = false; renderPractice(container); }));
    container.querySelectorAll("[data-ck]").forEach(s => s.addEventListener("change", () => { cSel[s.getAttribute("data-ck")] = s.value; cChk = false; }));
    const cc = document.getElementById("btn-cc"); if (cc) cc.addEventListener("click", () => {
      const c = window.ChemApp.CLOZES[cIdx]; const bl = c.segments.filter(s => s.blank !== undefined);
      let h = 0; bl.forEach(s => { if (cSel[c.id + "_" + s.blank] === s.ans) h++; });
      cChk = true; const prev = state.clozeScores[c.id];
      if (!prev || h >= prev.best) { state.clozeScores[c.id] = { best: h, total: bl.length }; Store.saveState(); }
      renderPractice(container);
    });
    const cr = document.getElementById("btn-cr"); if (cr) cr.addEventListener("click", () => {
      const c = window.ChemApp.CLOZES[cIdx]; c.segments.forEach(s => { if (s.blank !== undefined) delete cSel[c.id + "_" + s.blank]; }); cChk = false; renderPractice(container);
    });

    container.querySelectorAll("[data-mq]").forEach(b => b.addEventListener("click", () => { mAns[b.getAttribute("data-mq")] = Number(b.getAttribute("data-mi")); renderPractice(container); }));
    const sm = document.getElementById("btn-sm"); if (sm) sm.addEventListener("click", () => submitMock(container));
    const nm = document.getElementById("btn-nm"); if (nm) nm.addEventListener("click", () => { startMock(container); renderPractice(container); });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderPractice = renderPractice;
  window.ChemApp.clearPracticeTimer = clearT;
})();

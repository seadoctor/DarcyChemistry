(function () {
  window.ChemApp = window.ChemApp || {};
  let mode = "mcq", queueDay = null, mcqQueue = [], ans = null, qShownAt = Date.now();
  let optionOrders = {}, readPauseSec = 0, readPauseTid = null;
  let cIdx = 0, cChk = false, cSel = {};
  let mQ = [], mAns = {}, mSub = false, mSec = 0, mTid = null;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function clearReadPause() { if (readPauseTid) { clearInterval(readPauseTid); readPauseTid = null; } }
  function clearT() { clearReadPause(); if (mTid) { clearInterval(mTid); mTid = null; } }
  function fmt(s) { return String(Math.floor(s/60)).padStart(2,"0") + ":" + String(s%60).padStart(2,"0"); }
  function shuf(arr) { const a = arr.slice(); for (let i=a.length-1; i>0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

  function getOptionOrder(q) {
    if (!optionOrders[q.id] || optionOrders[q.id].length !== q.options.length) {
      optionOrders[q.id] = shuf(q.options.map((_, i) => i));
    }
    return optionOrders[q.id];
  }

  function startReadPause() {
    clearReadPause();
    qShownAt = Date.now();
    readPauseSec = 3;
    readPauseTid = setInterval(() => {
      readPauseSec = Math.max(0, readPauseSec - 1);
      const banner = document.getElementById("mcq-read-banner");
      const btns = document.querySelectorAll("[data-ans]");
      if (readPauseSec === 0) {
        clearReadPause();
        if (banner) banner.style.display = "none";
        btns.forEach(b => { b.disabled = false; });
      } else {
        if (banner) banner.innerHTML = `<span>👀 Read the question and all 4 options carefully before choosing…</span><span class="mono">${readPauseSec}s</span>`;
      }
    }, 1000);
  }

  function initQ(day, allIn) {
    const state = window.ChemApp.Store.getState();
    queueDay = day;
    const today = (window.ChemApp.MCQS || []).filter(q => q.day === day);
    const pending = today.filter(q => !(state.quizResults[q.id] && state.quizResults[q.id].correct));
    mcqQueue = (allIn ? today : pending).map(q => q.id);
    optionOrders = {};
    ans = null; readPauseSec = 0; clearReadPause();
  }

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
    const state = Store.getState();
    mQ.forEach(q => Store.recordQuizAnswer(q, mAns[q.id] === q.ans, mAns[q.id] === q.ans ? "" : "Periodic Table Lookup Error"));
    if (!state.mockSubmittedDays) state.mockSubmittedDays = {};
    state.mockSubmittedDays[String(state.activeDay)] = true;
    if (state.activeDay === 6) Store.setDayStep(6, "drill", true);
    else Store.saveState();
    renderPractice(container);
  }

  function renderPractice(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const day = state.activeDay;
    const dayObj = (window.ChemApp.SYLLABUS || []).find(d => d.day === day) || window.ChemApp.SYLLABUS[0];

    if (opts && opts.mode) {
      clearT(); mode = opts.mode;
      if (mode === "mcq") initQ(day, false);
      if (mode === "mock") startMock(container);
    } else if (queueDay !== day) {
      mode = day === 6 ? "mock" : "mcq";
      if (mode === "mcq") initQ(day, false);
      else startMock(container);
    }

    const stageDone = !!Store.getDaySteps(day).drill;
    const dayMcqs = (window.ChemApp.MCQS || []).filter(q => q.day === day);
    const dayOk = dayMcqs.filter(q => state.quizResults[q.id] && state.quizResults[q.id].correct).length;
    const ribbon = window.ChemApp.renderGuidedRibbon(2, day === 6 ? "20-Question Timed Chemistry Mock" : "Precision MCQ Verification");
    const handoff = stageDone ? `
      <div class="handoff-banner">
        <div><h3>✓ Stage 3 Complete — Day ${day} Drills Verified!</h3><p>Stage 4 (3–4 Mark Chemistry Explanation) is now unlocked.</p></div>
        <button class="btn btn-amber" id="btn-to-stage4">Continue to Stage 4: Writing →</button>
      </div>` : "";

    let body = "";
    if (mode === "mcq") {
      const q = mcqQueue[0] ? (window.ChemApp.MCQS || []).find(x => x.id === mcqQueue[0]) : null;
      const curTag = (q && state.quizResults[q.id] && state.quizResults[q.id].lastErrorTag) || Store.ERROR_TAGS[0];
      const letters = ["A","B","C","D"];
      const pct = dayMcqs.length ? Math.round((dayOk / dayMcqs.length) * 100) : 100;

      if (q && ans === null && !readPauseTid && readPauseSec === 0) startReadPause();
      else if (!q || ans !== null) clearReadPause();

      const ord = q ? getOptionOrder(q) : [];

      body = `
        <div class="card">
          <div class="flex-between mb-1">
            <div><span class="pill pill-primary">Day ${day} Verification Queue</span> <span class="text-sm text-muted">Options are shuffled &amp; missed questions loop back!</span></div>
            <span class="mono" style="font-weight:700; color:var(--bg-primary);">${dayOk} / ${dayMcqs.length} Correct</span>
          </div>
          <div class="bar-track mb-2"><div class="bar-fill teal" style="width:${pct}%;"></div></div>
          ${q ? `
            <span class="pill pill-primary mb-1">Day ${q.day}</span>
            <h3 style="font-size:1.16rem; line-height:1.42; margin:8px 0 12px;">${esc(q.q)}</h3>
            ${ans === null && readPauseSec > 0 ? `<div class="read-pause-banner" id="mcq-read-banner"><span>👀 Read the question and all 4 options carefully before choosing…</span><span class="mono">${readPauseSec}s</span></div>` : ""}
            <div class="option-list">
              ${ord.map((origIdx, dispIdx) => {
                const op = q.options[origIdx];
                let cls = "option-btn";
                if (ans !== null) { if (origIdx === q.ans) cls += " correct"; else if (origIdx === ans) cls += " wrong"; }
                const dis = ans !== null || readPauseSec > 0;
                return `<button class="${cls}" data-ans="${origIdx}" ${dis?'disabled':''}><span class="option-letter">${letters[dispIdx]}</span><span>${esc(op)}</span></button>`;
              }).join("")}
            </div>
            ${ans !== null ? `
              <div class="${ans===q.ans?'ok-callout':'danger-callout'}">
                <strong>${ans===q.ans?'✓ Spot-on!':'✕ Missed — this question will return once more!'}</strong>
                <div class="mt-1 text-sm">${esc(q.exp)}</div>
                ${ans !== q.ans ? `<div class="mt-2" style="padding-top:8px; border-top:1px solid rgba(184,50,66,0.2);"><div style="font-size:0.78rem; font-weight:700;">Tag error category:</div><div class="error-tag-bar">${Store.ERROR_TAGS.map(t => `<button class="err-chip ${curTag===t?'selected':''}" data-et="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>` : ""}
              </div>
              <div class="mt-2" style="text-align:right;"><button class="btn btn-primary" id="btn-mcq-adv">${mcqQueue.length > 1 || ans !== q.ans ? 'Next Question →' : 'Finish Stage 3 →'}</button></div>` : ""}
          ` : `
            <div style="text-align:center; padding:26px;">
              <h3>🎉 All Day ${day} Exam Questions Mastered!</h3>
              <div class="flex-wrap mt-2" style="justify-content:center;">
                <button class="btn btn-outline btn-sm" id="btn-rep-q">Practice Day ${day} Again</button>
                <button class="btn btn-primary" id="btn-to-stage4-b">Continue to Stage 4: Writing →</button>
              </div>
            </div>`}
        </div>
      `;
    } else if (mode === "cloze") {
      clearReadPause();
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
          <div class="flex-between mb-2"><div class="flex-wrap">${clozes.map((cl, i) => `<button class="btn btn-sm ${i===cIdx?'btn-primary':'btn-outline'}" data-ci="${i}">${i+1}. ${esc(cl.badge)}</button>`).join("")}</div>${state.clozeScores[c.id] ? `<span class="pill pill-teal mono">Best: ${state.clozeScores[c.id].best}/${state.clozeScores[c.id].total}</span>` : ""}</div>
          <h3 style="margin:6px 0 12px;">${esc(c.title)}</h3>
          <div style="background:#F9FAFD; border:1.5px solid var(--border-strong); border-radius:14px; padding:18px 20px; font-size:1.02rem; line-height:2.1;">${html}</div>
          <div class="flex-between mt-2"><div class="flex-wrap"><button class="btn btn-primary" id="btn-cc">Check Terms</button><button class="btn btn-outline" id="btn-cr">Reset</button></div>${cChk ? `<span class="pill ${hits===total?'pill-teal':'pill-copper'} mono">Score: ${hits}/${total}</span>` : ""}</div>
        </div>
      `;
    } else {
      clearReadPause();
      if (!mQ.length) startMock(container);
      const answered = Object.keys(mAns).length;
      let sc = 0; if (mSub) mQ.forEach(q => { if (mAns[q.id] === q.ans) sc++; });
      const pct = mQ.length ? Math.round((sc / mQ.length) * 100) : 0;
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div><div class="section-kicker">Full 2-Topic Chemistry Readiness Test</div><h3 style="margin:0;">20-Question Timed Mock Exam</h3></div>
            <div class="flex-wrap"><span class="pill ${mSec<180?'pill-danger':'pill-primary'} mono" style="font-size:0.95rem; padding:6px 14px;">⏱ <span id="chem-mock-t">${fmt(mSec)}</span></span><button class="btn btn-sm btn-outline" id="btn-nm">New Paper</button></div>
          </div>
          ${mSub ? `<div class="${pct>=80?'ok-callout':'trap-callout'} mb-2" style="padding:16px; border-radius:12px;"><h3 style="margin:0 0 4px;">Final Score: ${sc}/${mQ.length} (${pct}%)</h3></div>` : ""}
          ${mQ.map((q, i) => {
            const pk = mAns[q.id];
            const ord = getOptionOrder(q);
            return `<div style="border:1px solid var(--border-light); border-radius:12px; padding:13px 15px; margin-bottom:10px; background:#F9FAFD;"><strong style="color:var(--bg-primary);">Q${i+1}. ${esc(q.q)}</strong><div class="option-list" style="margin:8px 0 4px;">${ord.map(oi => {
              const op = q.options[oi];
              let cls = "option-btn";
              if (mSub) { if (oi === q.ans) cls += " correct"; else if (oi === pk) cls += " wrong"; }
              const st = (!mSub && pk === oi) ? "border-color:var(--bg-primary); background:var(--bg-primary-soft); font-weight:700;" : "";
              return `<button class="${cls}" style="min-height:38px; padding:8px 12px; font-size:0.88rem; ${st}" data-mq="${q.id}" data-mi="${oi}" ${mSub?'disabled':''}>${esc(op)}</button>`;
            }).join("")}</div>${mSub ? `<div class="text-sm mt-1" style="color:${pk===q.ans?'var(--accent-teal)':'var(--accent-danger)'};"><strong>${pk===q.ans?'✓':'✕'}</strong> ${esc(q.exp)}</div>` : ""}</div>`;
          }).join("")}
          ${!mSub ? `<div style="text-align:center; margin-top:14px;"><button class="btn btn-teal" id="btn-sm" style="min-width:250px;">Submit &amp; Mark Exam (${answered}/20)</button></div>` : ""}
        </div>
      `;
    }

    container.innerHTML = ribbon + handoff + `
      <div class="section-header">
        <div><div class="section-kicker">Stage 3 · Retrieval Verification</div><h2 class="section-title">Day ${day} Precision Drills</h2></div>
        <div class="segmented">
          ${day < 6 ? `<button class="seg-btn ${mode==='mcq'?'active':''}" data-pm="mcq">Day ${day} MCQs (${dayMcqs.length})</button>` : ""}
          <button class="seg-btn ${mode==='cloze'?'active':''}" data-pm="cloze">Bonus Cloze</button>
          ${(day === 6 || state.parentFreeMode) ? `<button class="seg-btn ${mode==='mock'?'active':''}" data-pm="mock">20-Q Timed Mock</button>` : ""}
        </div>
      </div>
      ${body}
    `;

    container.querySelectorAll("[data-pm]").forEach(b => b.addEventListener("click", () => { clearT(); mode = b.getAttribute("data-pm"); if (mode==="mcq") initQ(day, false); if (mode==="mock") startMock(container); renderPractice(container); }));
    container.querySelectorAll("[data-ans]").forEach(b => b.addEventListener("click", () => {
      if (readPauseSec > 0) return;
      const q = (window.ChemApp.MCQS || []).find(x => x.id === mcqQueue[0]); if (!q) return;
      ans = Number(b.getAttribute("data-ans"));
      clearReadPause();
      Store.recordQuizAnswer(q, ans === q.ans, ans === q.ans ? "" : Store.ERROR_TAGS[0], Date.now() - qShownAt);
      renderPractice(container);
    }));
    container.querySelectorAll("[data-et]").forEach(b => b.addEventListener("click", () => {
      const q = (window.ChemApp.MCQS || []).find(x => x.id === mcqQueue[0]); if (!q) return;
      const t = b.getAttribute("data-et"); state.quizResults[q.id].lastErrorTag = t; Store.updateMistakeTag("mcq:" + q.id, t); Store.toast("Tagged: " + t); renderPractice(container);
    }));
    const adv = document.getElementById("btn-mcq-adv");
    if (adv) adv.addEventListener("click", () => {
      const q = (window.ChemApp.MCQS || []).find(x => x.id === mcqQueue[0]);
      const id = mcqQueue.shift();
      if (q && ans !== q.ans) { delete optionOrders[id]; mcqQueue.push(id); }
      ans = null; readPauseSec = 0; clearReadPause(); renderPractice(container);
    });
    const rep = document.getElementById("btn-rep-q"); if (rep) rep.addEventListener("click", () => { initQ(day, true); renderPractice(container); });
    ["btn-to-stage4","btn-to-stage4-b"].forEach(id => { const b = document.getElementById(id); if (b) b.addEventListener("click", () => window.ChemApp.navigate("writing", { promptId: dayObj.writingIds[0] })); });

    container.querySelectorAll("[data-ci]").forEach(b => b.addEventListener("click", () => { cIdx = Number(b.getAttribute("data-ci")); cChk = false; renderPractice(container); }));
    container.querySelectorAll("[data-ck]").forEach(s => s.addEventListener("change", () => { cSel[s.getAttribute("data-ck")] = s.value; cChk = false; }));
    const cc = document.getElementById("btn-cc"); if (cc) cc.addEventListener("click", () => {
      const c = window.ChemApp.CLOZES[cIdx]; const bl = c.segments.filter(s => s.blank !== undefined);
      let h = 0; bl.forEach(s => { if (cSel[c.id + "_" + s.blank] === s.ans) h++; });
      cChk = true; const prev = state.clozeScores[c.id];
      if (!prev || h >= prev.best) { state.clozeScores[c.id] = { best: h, total: bl.length }; Store.saveState(); }
      renderPractice(container);
    });
    const cr = document.getElementById("btn-cr"); if (cr) cr.addEventListener("click", () => { const c = window.ChemApp.CLOZES[cIdx]; c.segments.forEach(s => { if (s.blank !== undefined) delete cSel[c.id + "_" + s.blank]; }); cChk = false; renderPractice(container); });

    container.querySelectorAll("[data-mq]").forEach(b => b.addEventListener("click", () => { mAns[b.getAttribute("data-mq")] = Number(b.getAttribute("data-mi")); renderPractice(container); }));
    const sm = document.getElementById("btn-sm"); if (sm) sm.addEventListener("click", () => submitMock(container));
    const nm = document.getElementById("btn-nm"); if (nm) nm.addEventListener("click", () => { startMock(container); renderPractice(container); });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderPractice = renderPractice;
  window.ChemApp.clearPracticeTimer = clearT;
})();

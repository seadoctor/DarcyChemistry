(function () {
  window.ChemApp = window.ChemApp || {};
  let sub = "deck", queueDay = null, sessionQueue = [], flipped = false;
  let recallSec = 0, backSec = 0, recallTimerId = null, cardShownAt = 0;
  let duelIdx = 0, duelAns = null, gQ = "";

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function clearRecallTimer() { if (recallTimerId) { clearInterval(recallTimerId); recallTimerId = null; } }

  function startFrontPause() {
    clearRecallTimer();
    recallSec = 3;
    backSec = 0;
    cardShownAt = Date.now();
    recallTimerId = setInterval(() => {
      recallSec = Math.max(0, recallSec - 1);
      const btn = document.getElementById("btn-cflip");
      const hint = document.getElementById("chem-recall-hint");
      if (recallSec === 0) {
        clearRecallTimer();
        if (btn) { btn.disabled = false; btn.textContent = "Flip to Check Answer"; }
        if (hint) hint.textContent = "Ready — tap to check your spoken rule!";
      } else {
        if (btn) btn.textContent = `Say exact rule aloud first… (${recallSec}s)`;
      }
    }, 1000);
  }

  function startBackPause() {
    clearRecallTimer();
    backSec = 2;
    recallTimerId = setInterval(() => {
      backSec = Math.max(0, backSec - 1);
      const btns = document.querySelectorAll("[data-rate]");
      const bHint = document.getElementById("chem-back-hint");
      if (backSec === 0) {
        clearRecallTimer();
        btns.forEach(b => { b.disabled = false; });
        if (bHint) bHint.textContent = "Now rate honestly — tap Needs Practice if anything was fuzzy!";
      } else {
        if (bHint) bHint.textContent = `Read the exact Chemistry rule & trap carefully… (${backSec}s)`;
      }
    }, 1000);
  }

  function initQueue(day, forceAll) {
    const terms = window.ChemApp.TERMS || [];
    const state = window.ChemApp.Store.getState();
    queueDay = day;
    let list;
    if (day === 6) {
      list = terms.filter(t => !state.termProgress[t.id] || state.termProgress[t.id].status !== "mastered");
      if (!list.length && forceAll) list = terms.slice(0, 8);
    } else {
      const todayAll = terms.filter(t => t.day === day);
      const pending = todayAll.filter(t => !state.termProgress[t.id] || state.termProgress[t.id].status !== "mastered");
      const weakPrev = terms.filter(t => t.day < day && state.termProgress[t.id] && state.termProgress[t.id].status === "weak").slice(0, 2);
      list = forceAll ? todayAll : weakPrev.concat(pending);
    }
    sessionQueue = list.map(t => t.id);
    flipped = false;
    recallSec = 0;
    backSec = 0;
  }

  function renderTerms(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const day = state.activeDay;
    const dayObj = (window.ChemApp.SYLLABUS || []).find(d => d.day === day) || window.ChemApp.SYLLABUS[0];

    if (opts && opts.day) {
      sub = (day === 6 && (window.ChemApp.TERMS || []).every(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered")) ? "duels" : "deck";
      initQueue(day, false);
    } else if (queueDay !== day) {
      initQueue(day, false);
    }

    const stageDone = !!Store.getDaySteps(day).terms;
    const dayTerms = (window.ChemApp.TERMS || []).filter(t => t.day === day);
    const mastToday = dayTerms.filter(t => state.termProgress[t.id] && state.termProgress[t.id].status === "mastered").length;
    const cur = sessionQueue[0] ? (window.ChemApp.TERMS || []).find(t => t.id === sessionQueue[0]) : null;

    if (sub === "deck" && cur && !flipped && !recallTimerId && recallSec === 0 && cardShownAt === 0) startFrontPause();
    else if (!cur || sub !== "deck") clearRecallTimer();

    const ribbon = window.ChemApp.renderGuidedRibbon(0, "Active-Recall Concept Vault");
    const handoff = stageDone ? `
      <div class="handoff-banner">
        <div>
          <h3>✓ Stage 1 Complete — Day ${day} Concepts Mastered!</h3>
          <p>Zero skipped cards! Stage 2 (Interactive Chem-Lab) is now unlocked.</p>
        </div>
        <button class="btn btn-amber" id="btn-to-stage2">Continue to Stage 2: Chem-Lab →</button>
      </div>` : "";

    let body = "";
    if (sub === "deck") {
      const pct = dayTerms.length ? Math.round((mastToday / dayTerms.length) * 100) : (stageDone ? 100 : 0);
      body = `
        <div class="card">
          <div class="noshots-tip">💡 <strong>No need to screenshot:</strong> You can check the <em>Unlocked Reference</em> tab anytime between stages — then keep Stage 3 &amp; 4 closed-book to test real exam memory!</div>
          <div class="flex-between mb-1">
            <div><span class="pill pill-primary">Day ${day} Focused Queue</span> <span class="text-sm text-muted">Cards needing practice loop back automatically!</span></div>
            <span class="mono" style="font-weight:700; color:var(--bg-primary);">${dayTerms.length ? `${mastToday} / ${dayTerms.length} Mastered` : `${sessionQueue.length} Remaining`}</span>
          </div>
          <div class="bar-track mb-2"><div class="bar-fill teal" style="width:${pct}%;"></div></div>

          ${cur ? `
            <div class="flashcard-stage">
              <div class="flashcard ${flipped?'flipped':''}" id="chem-fc">
                <div class="flashcard-face">
                  <div class="flex-between">
                    <span class="pill pill-primary">Day ${cur.day}</span>
                    <div class="flex-wrap"><span class="pill pill-amber mono">${sessionQueue.length} left in queue</span><button class="btn btn-sm btn-outline" id="btn-cspeak">🔊 Listen</button></div>
                  </div>
                  <div style="text-align:center; padding:18px 0;">
                    <div class="text-muted text-sm" style="text-transform:uppercase; letter-spacing:0.08em;">Speak the exact rule or definition aloud before flipping</div>
                    <div class="term-word">${esc(cur.term)}</div>
                  </div>
                  <div class="flex-between text-muted text-sm">
                    <span id="chem-recall-hint">${recallSec > 0 ? "Pause & recall key words aloud…" : "Ready — tap to check your spoken rule!"}</span>
                    <span>Active Recall</span>
                  </div>
                </div>
                <div class="flashcard-face flashcard-back">
                  <div class="flex-between"><strong style="color:var(--bg-primary); font-family:var(--font-serif); font-size:1.14rem;">${esc(cur.term)}</strong><button class="btn btn-sm btn-outline" id="btn-cspeak2">🔊</button></div>
                  <div style="margin:10px 0;">
                    <div class="ok-callout mb-2"><strong>✓ Exact Chemistry Rule:</strong> ${esc(cur.def)}</div>
                    <div class="trap-callout"><strong>⚠️ Exam Trap:</strong> ${esc(cur.trap)}</div>
                  </div>
                  <div id="chem-back-hint" class="text-muted text-sm">${backSec > 0 ? `Read the exact Chemistry rule & trap carefully… (${backSec}s)` : "Now rate honestly — tap Needs Practice if anything was fuzzy!"}</div>
                </div>
              </div>
            </div>
            <div class="flex-wrap" style="justify-content:center; gap:12px;">
              ${!flipped ? `<button class="btn btn-primary" id="btn-cflip" ${recallSec > 0 ? 'disabled' : ''} style="min-width:250px;">${recallSec > 0 ? `Say exact rule aloud first… (${recallSec}s)` : 'Flip to Check Answer'}</button>` : `
                <button class="btn btn-copper" data-rate="again" ${backSec > 0 ? 'disabled' : ''}>✕ Needs Practice (Loop Back)</button>
                <button class="btn btn-amber" data-rate="hard" ${backSec > 0 ? 'disabled' : ''}>◐ Almost There (Loop Back)</button>
                <button class="btn btn-teal" data-rate="good" ${backSec > 0 ? 'disabled' : ''}>✓ Said It Accurately</button>`}
            </div>
          ` : `
            <div style="text-align:center; padding:26px;">
              <h3>🎉 Day ${day} Concept Queue Cleared!</h3>
              <div class="flex-wrap mt-2" style="justify-content:center;">
                <button class="btn btn-outline btn-sm" id="btn-rep-ccards">Review Day ${day} Cards Again</button>
                <button class="btn btn-primary" id="btn-to-stage2-b">Continue to Stage 2: Chem-Lab →</button>
              </div>
            </div>`}
        </div>
      `;
    } else if (sub === "duels") {
      const duels = window.ChemApp.DUELS || [];
      const d = duels[duelIdx % duels.length];
      body = `
        <div class="card">
          <div class="flex-between mb-2"><span class="pill pill-copper">Confusable-Pair Trap Duel</span><span class="pill pill-teal mono">Solved: ${state.duelCorrectCount || 0}</span></div>
          <div style="background:var(--bg-subtle); padding:16px 18px; border-radius:12px; border-left:4px solid var(--bg-primary); font-weight:500;">"${esc(d.prompt)}"</div>
          <div class="grid-2 mt-2">
            ${d.pair.map((lbl, idx) => {
              let cls = "option-btn";
              if (duelAns !== null) { if (idx === d.ans) cls += " correct"; else if (idx === duelAns) cls += " wrong"; }
              return `<button class="${cls}" style="justify-content:center; text-align:center; min-height:70px; font-weight:700;" data-dpick="${idx}" ${duelAns!==null?'disabled':''}>${esc(lbl)}</button>`;
            }).join("")}
          </div>
          ${duelAns !== null ? `<div class="${duelAns===d.ans?'ok-callout':'danger-callout'} mt-2"><strong>${duelAns===d.ans?'✓ Spot-on!':'✕ Careful:'}</strong> ${esc(d.why)}</div><div class="mt-2" style="text-align:right;"><button class="btn btn-primary btn-sm" id="btn-nduel">Next Pair →</button></div>` : ""}
        </div>
      `;
    } else {
      const q = gQ.trim().toLowerCase();
      const filtered = (window.ChemApp.TERMS || []).filter(t => (state.parentFreeMode || t.day <= Store.getHighestUnlockedDay()) && (!q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)));
      body = `
        <div class="card">
          <input type="search" id="cg-search" value="${esc(gQ)}" placeholder="Search unlocked Chemistry concepts…" style="width:100%; min-height:42px; padding:8px 14px; border:1.5px solid var(--border-strong); border-radius:10px; margin-bottom:14px;">
          <div class="grid-2">${filtered.map(t => `<div style="border:1px solid var(--border-light); border-radius:12px; padding:13px 15px; background:#F9FAFD;"><strong style="color:var(--bg-primary); font-family:var(--font-serif);">${esc(t.term)}</strong><div class="text-sm mt-1 mb-1">${esc(t.def)}</div><div class="trap-callout" style="font-size:0.8rem; padding:6px 9px;">⚠️ ${esc(t.trap)}</div></div>`).join("")}</div>
        </div>
      `;
    }

    container.innerHTML = ribbon + handoff + `
      <div class="section-header">
        <div><div class="section-kicker">Stage 1 · Core Chemistry Precision</div><h2 class="section-title">Day ${day} Concept Vault</h2></div>
        <div class="segmented">
          <button class="seg-btn ${sub==='deck'?'active':''}" data-sub="deck">Day ${day} Cards</button>
          <button class="seg-btn ${sub==='duels'?'active':''}" data-sub="duels">⚡ Trap Duels</button>
          <button class="seg-btn ${sub==='glossary'?'active':''}" data-sub="glossary">Unlocked Reference</button>
        </div>
      </div>
      ${body}
    `;

    container.querySelectorAll("[data-sub]").forEach(b => b.addEventListener("click", () => { clearRecallTimer(); recallSec = 0; backSec = 0; cardShownAt = 0; sub = b.getAttribute("data-sub"); renderTerms(container); }));
    const fc = document.getElementById("chem-fc");
    if (fc) fc.addEventListener("click", e => {
      if (e.target.closest("button")) return;
      if (!flipped && recallSec > 0) { Store.toast("Say the exact rule aloud first!"); return; }
      if (!flipped) { flipped = true; startBackPause(); renderTerms(container); }
    });
    const fb = document.getElementById("btn-cflip");
    if (fb) fb.addEventListener("click", () => { flipped = true; startBackPause(); renderTerms(container); });
    ["btn-cspeak","btn-cspeak2"].forEach(id => { const b = document.getElementById(id); if (b && cur) b.addEventListener("click", e => { e.stopPropagation(); Store.speak(cur.term); }); });
    container.querySelectorAll("[data-rate]").forEach(b => b.addEventListener("click", () => {
      if (!cur || backSec > 0) return;
      const q = b.getAttribute("data-rate");
      const elapsed = cardShownAt ? (Date.now() - cardShownAt) : 6000;
      Store.recordTermReview(cur.id, q, elapsed);
      const id = sessionQueue.shift();
      if (q !== "good") sessionQueue.push(id);
      flipped = false; recallSec = 0; backSec = 0; cardShownAt = 0; clearRecallTimer();
      renderTerms(container);
    }));
    const rep = document.getElementById("btn-rep-ccards"); if (rep) rep.addEventListener("click", () => { initQueue(day, true); cardShownAt = 0; renderTerms(container); });
    ["btn-to-stage2","btn-to-stage2-b"].forEach(id => { const b = document.getElementById(id); if (b) b.addEventListener("click", () => window.ChemApp.navigate("labs", { labId: dayObj.labId })); });

    container.querySelectorAll("[data-dpick]").forEach(b => b.addEventListener("click", () => {
      const d = window.ChemApp.DUELS[duelIdx % window.ChemApp.DUELS.length];
      duelAns = Number(b.getAttribute("data-dpick"));
      if (duelAns === d.ans) {
        state.duelCorrectCount = (state.duelCorrectCount || 0) + 1;
        Store.resolveMistake("duel:" + d.id);
        if (day === 6 && state.duelCorrectCount >= 3) Store.setDayStep(6, "terms", true);
        else Store.saveState();
      } else {
        Store.logMistake("duel:" + d.id, "Trap Duel", d.pair.join(" vs "), "pt_subatomic", "Periodic Table Lookup Error");
      }
      renderTerms(container);
    }));
    const nd = document.getElementById("btn-nduel"); if (nd) nd.addEventListener("click", () => { duelIdx++; duelAns = null; renderTerms(container); });
    const gs = document.getElementById("cg-search");
    if (gs) gs.addEventListener("input", () => { gQ = gs.value; const pos = gs.selectionStart; renderTerms(container); const g2 = document.getElementById("cg-search"); if (g2) { g2.focus(); g2.setSelectionRange(pos, pos); } });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderTerms = renderTerms;
  window.ChemApp.clearRecallTimer = clearRecallTimer;
})();

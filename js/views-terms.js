(function () {
  window.ChemApp = window.ChemApp || {};
  let sub = "deck", df = "day", dIdx = 0, flipped = false, duelIdx = 0, duelStreak = 0, duelAns = null, gQ = "";

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function getDeck() {
    const all = window.ChemApp.TERMS || [];
    const st = window.ChemApp.Store.getState();
    let list = all.slice();
    if (df === "day") {
      if (st.activeDay === 6) list = all.filter(t => !st.termProgress[t.id] || st.termProgress[t.id].status !== "mastered");
      else {
        const cur = all.filter(t => t.day === st.activeDay);
        const weak = all.filter(t => t.day < st.activeDay && st.termProgress[t.id] && st.termProgress[t.id].status === "weak").slice(0, 3);
        list = weak.concat(cur);
      }
    } else if (df === "weak") {
      list = all.filter(t => !st.termProgress[t.id] || st.termProgress[t.id].status !== "mastered");
    }
    const rank = { weak: 0, new: 1, learning: 2, mastered: 3 };
    list.sort((a, b) => rank[(st.termProgress[a.id] && st.termProgress[a.id].status) || "new"] - rank[(st.termProgress[b.id] && st.termProgress[b.id].status) || "new"]);
    return list;
  }

  function renderTerms(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    if (opts && opts.day) { sub = "deck"; df = "day"; dIdx = 0; flipped = false; }

    const head = `
      <div class="section-header">
        <div>
          <div class="section-kicker">Core Chemistry Precision · 34 Key Concepts</div>
          <h2 class="section-title">Concept Vault &amp; Trap Duels</h2>
        </div>
        <div class="segmented">
          <button class="seg-btn ${sub==='deck'?'active':''}" data-sub="deck">Active Recall Deck</button>
          <button class="seg-btn ${sub==='duels'?'active':''}" data-sub="duels">⚡ Trap Duels (12)</button>
          <button class="seg-btn ${sub==='glossary'?'active':''}" data-sub="glossary">Quick Reference</button>
        </div>
      </div>
    `;

    let body = "";
    if (sub === "deck") {
      const deck = getDeck();
      if (dIdx >= deck.length) dIdx = 0;
      const cur = deck[dIdx];
      const prog = cur ? (state.termProgress[cur.id] || { status: "new" }) : null;

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div class="flex-wrap">
              <button class="btn btn-sm ${df==='day'?'btn-primary':'btn-outline'}" data-df="day">Day ${state.activeDay} + Spaced</button>
              <button class="btn btn-sm ${df==='weak'?'btn-copper':'btn-outline'}" data-df="weak">Unmastered Queue</button>
              <button class="btn btn-sm ${df==='all'?'btn-primary':'btn-outline'}" data-df="all">All 34</button>
            </div>
            <span class="mono text-muted">${deck.length ? (dIdx+1) + " / " + deck.length : "0 / 0"}</span>
          </div>
          ${cur ? `
            <div class="flashcard-stage">
              <div class="flashcard ${flipped?'flipped':''}" id="chem-fc">
                <div class="flashcard-face">
                  <div class="flex-between">
                    <span class="pill pill-primary">Day ${cur.day}</span>
                    <div class="flex-wrap">
                      <span class="pill ${prog.status==='mastered'?'pill-teal':prog.status==='weak'?'pill-danger':'pill-amber'}">${prog.status}</span>
                      <button class="btn btn-sm btn-outline" id="btn-cspeak">🔊 Listen</button>
                    </div>
                  </div>
                  <div style="text-align:center; padding:18px 0;">
                    <div class="text-muted text-sm" style="text-transform:uppercase; letter-spacing:0.08em;">Recall the exact rule or definition aloud before flipping</div>
                    <div class="term-word">${esc(cur.term)}</div>
                  </div>
                  <div class="flex-between text-muted text-sm"><span>Tap card to reveal</span><span>Active Recall</span></div>
                </div>
                <div class="flashcard-face flashcard-back">
                  <div class="flex-between">
                    <strong style="color:var(--bg-primary); font-family:var(--font-serif); font-size:1.14rem;">${esc(cur.term)}</strong>
                    <button class="btn btn-sm btn-outline" id="btn-cspeak2">🔊</button>
                  </div>
                  <div style="margin:10px 0;">
                    <div class="ok-callout mb-2"><strong>✓ Exact Chemistry Rule:</strong> ${esc(cur.def)}</div>
                    <div class="trap-callout"><strong>⚠️ Exam Trap:</strong> ${esc(cur.trap)}</div>
                  </div>
                  <div class="text-muted text-sm">Rate honestly to update your spaced repetition queue.</div>
                </div>
              </div>
            </div>
            <div class="flex-wrap" style="justify-content:center; gap:12px;">
              ${!flipped ? `<button class="btn btn-primary" id="btn-cflip" style="min-width:220px;">Flip to Check Answer</button>` : `
                <button class="btn btn-copper" data-rate="again">✕ Needs Practice</button>
                <button class="btn btn-amber" data-rate="hard">◐ Almost There</button>
                <button class="btn btn-teal" data-rate="good">✓ Mastered</button>`}
            </div>
            <div class="flex-between mt-3" style="border-top:1px solid var(--border-light); padding-top:14px;">
              <button class="btn btn-sm btn-ghost" id="btn-cprev">← Prev</button>
              <button class="btn btn-sm btn-outline" id="btn-cmark">✓ Mark Day ${state.activeDay} Concepts Complete</button>
              <button class="btn btn-sm btn-ghost" id="btn-cnext">Skip →</button>
            </div>
          ` : `<div style="text-align:center; padding:30px;"><h3>🎉 Queue completely mastered!</h3><button class="btn btn-primary mt-1" data-df="all">Review All 34 Concepts</button></div>`}
        </div>
      `;
    } else if (sub === "duels") {
      const duels = window.ChemApp.DUELS || [];
      const d = duels[duelIdx % duels.length];
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <span class="pill pill-copper">Confusable-Pair Precision Duel</span>
            <div class="flex-wrap"><span class="pill pill-teal mono">Streak: ${duelStreak}</span><span class="mono text-muted">${(duelIdx % duels.length)+1}/${duels.length}</span></div>
          </div>
          <h3 style="margin:10px 0 8px;">Which exact Chemistry term matches?</h3>
          <div style="background:var(--bg-subtle); padding:16px 18px; border-radius:12px; border-left:4px solid var(--bg-primary); font-weight:500;">"${esc(d.prompt)}"</div>
          <div class="grid-2 mt-2">
            ${d.pair.map((lbl, idx) => {
              let cls = "option-btn";
              if (duelAns !== null) { if (idx === d.ans) cls += " correct"; else if (idx === duelAns) cls += " wrong"; }
              return `<button class="${cls}" style="justify-content:center; text-align:center; min-height:72px; font-weight:700;" data-dpick="${idx}" ${duelAns!==null?'disabled':''}>${esc(lbl)}</button>`;
            }).join("")}
          </div>
          ${duelAns !== null ? `
            <div class="${duelAns===d.ans?'ok-callout':'danger-callout'} mt-2"><strong>${duelAns===d.ans?'✓ Spot-on!':'✕ Careful:'}</strong> ${esc(d.why)}</div>
            <div class="mt-2" style="text-align:right;"><button class="btn btn-primary" id="btn-nduel">Next Pair →</button></div>` : ""}
        </div>
      `;
    } else {
      const q = gQ.trim().toLowerCase();
      const filtered = (window.ChemApp.TERMS || []).filter(t => !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q) || t.trap.toLowerCase().includes(q));
      body = `
        <div class="card">
          <input type="search" id="cg-search" value="${esc(gQ)}" placeholder="Search concepts, Periodic Table rules, gas tests, or traps…" style="width:100%; min-height:42px; padding:8px 14px; border:1.5px solid var(--border-strong); border-radius:10px; margin-bottom:14px;">
          <div class="grid-2">
            ${filtered.map(t => `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:14px 16px; background:#F9FAFD;">
                <strong style="color:var(--bg-primary); font-family:var(--font-serif);">${esc(t.term)}</strong>
                <div class="text-sm mt-1 mb-1">${esc(t.def)}</div>
                <div class="trap-callout" style="font-size:0.8rem; padding:7px 10px;">⚠️ ${esc(t.trap)}</div>
              </div>`).join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = head + body;
    container.querySelectorAll("[data-sub]").forEach(b => b.addEventListener("click", () => { sub = b.getAttribute("data-sub"); renderTerms(container); }));
    container.querySelectorAll("[data-df]").forEach(b => b.addEventListener("click", () => { df = b.getAttribute("data-df"); dIdx = 0; flipped = false; renderTerms(container); }));
    const fc = document.getElementById("chem-fc");
    if (fc) fc.addEventListener("click", e => { if (!e.target.closest("button")) { flipped = !flipped; renderTerms(container); } });
    const fb = document.getElementById("btn-cflip");
    if (fb) fb.addEventListener("click", () => { flipped = true; renderTerms(container); });

    const deck = getDeck(), cur = deck[dIdx];
    ["btn-cspeak","btn-cspeak2"].forEach(id => { const b = document.getElementById(id); if (b && cur) b.addEventListener("click", e => { e.stopPropagation(); Store.speak(cur.term); }); });
    container.querySelectorAll("[data-rate]").forEach(b => b.addEventListener("click", () => {
      if (!cur) return; Store.recordTermReview(cur.id, b.getAttribute("data-rate")); flipped = false; dIdx = (dIdx + 1) % Math.max(1, getDeck().length); renderTerms(container);
    }));
    const cp = document.getElementById("btn-cprev"); if (cp) cp.addEventListener("click", () => { flipped = false; dIdx = (dIdx - 1 + deck.length) % Math.max(1, deck.length); renderTerms(container); });
    const cn = document.getElementById("btn-cnext"); if (cn) cn.addEventListener("click", () => { flipped = false; dIdx = (dIdx + 1) % Math.max(1, deck.length); renderTerms(container); });
    const cm = document.getElementById("btn-cmark"); if (cm) cm.addEventListener("click", () => { Store.setDayStep(state.activeDay, "terms", true); Store.toast("Day " + state.activeDay + " Concepts complete!"); });

    container.querySelectorAll("[data-dpick]").forEach(b => b.addEventListener("click", () => {
      const d = window.ChemApp.DUELS[duelIdx % window.ChemApp.DUELS.length];
      duelAns = Number(b.getAttribute("data-dpick"));
      if (duelAns === d.ans) { duelStreak++; Store.resolveMistake("duel:" + d.id); }
      else { duelStreak = 0; Store.logMistake("duel:" + d.id, "Trap Duel", d.pair.join(" vs "), "pt_subatomic", "Periodic Table Lookup Error"); }
      renderTerms(container);
    }));
    const nd = document.getElementById("btn-nduel"); if (nd) nd.addEventListener("click", () => { duelIdx++; duelAns = null; renderTerms(container); });
    const gs = document.getElementById("cg-search");
    if (gs) gs.addEventListener("input", () => { gQ = gs.value; const pos = gs.selectionStart; renderTerms(container); const g2 = document.getElementById("cg-search"); if (g2) { g2.focus(); g2.setSelectionRange(pos, pos); } });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderTerms = renderTerms;
})();

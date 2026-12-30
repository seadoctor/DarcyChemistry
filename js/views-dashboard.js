(function () {
  window.ChemApp = window.ChemApp || {};
  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function renderDashboard(container) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const syllabus = window.ChemApp.SYLLABUS || [];
    const r = Store.getOverallReadiness();
    const dayObj = syllabus.find(d => d.day === state.activeDay) || syllabus[0];
    const steps = Store.getDaySteps(dayObj.day);
    const doneSteps = ["terms", "lab", "drill", "writing"].filter(k => steps[k]).length;

    container.innerHTML = `
      <div class="card card-hero">
        <div class="hero-grid">
          <div>
            <div class="pill pill-amber" style="margin-bottom:10px;">KS3 Year 8 · Chemistry Pre-Term Mastery</div>
            <h1 style="font-size:1.92rem; margin-bottom:8px; line-height:1.18;">Connect the Periodic Table to Every Subatomic Particle &amp; Reaction</h1>
            <p style="margin:0 0 18px; font-size:0.95rem;">
              Built to turn strong Atomic Structure recall into effortless <strong>Periodic Table deduction</strong> (including beyond-20 elements), sharp <strong>Word Equations</strong>, <strong>5 Gas Tests</strong>, and <strong>Conservation of Mass</strong> mastery.
            </p>
            <div class="flex-wrap">
              <button class="btn btn-amber" id="hero-start-pt">Launch Periodic Table Lab →</button>
              <button class="btn btn-outline" style="background:rgba(255,255,255,0.12); color:#FFF; border-color:rgba(255,255,255,0.28);" id="hero-start-day">Start Day ${dayObj.day} Sprint</button>
            </div>
          </div>
          <div style="background:rgba(14,22,48,0.5); border:1px solid rgba(255,255,255,0.15); border-radius:16px; padding:18px 20px;">
            <div class="flex-between mb-1">
              <span style="font-size:0.78rem; text-transform:uppercase; letter-spacing:0.08em; color:#9BB4DE;">Chemistry Readiness</span>
              <span class="mono" style="font-size:1.45rem; font-weight:800; color:#FFD9B0;">${r.pct}%</span>
            </div>
            <div class="bar-track" style="background:rgba(255,255,255,0.14); height:10px; margin-bottom:14px;">
              <div class="bar-fill" style="width:${r.pct}%; background:linear-gradient(90deg,#F2A65A,#38BDF8);"></div>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${r.termMastered}/${r.termTotal}</div>
                <div style="font-size:0.72rem; color:#B7C9EA;">Concepts</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${r.mcqCorrect}/${r.mcqTotal}</div>
                <div style="font-size:0.72rem; color:#B7C9EA;">MCQs</div>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:9px 6px; border-radius:10px;">
                <div class="mono" style="font-size:1.05rem; font-weight:700; color:#FFF;">${r.writingDone}/${r.writingTotal}</div>
                <div style="font-size:0.72rem; color:#B7C9EA;">Explains</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3 Golden Subatomic Rules Strip -->
      <div class="grid-3 mb-2">
        <div class="card" style="margin:0; border-top:4px solid var(--bg-primary); padding:15px 18px;">
          <div class="section-kicker">Rule 1 · Protons (Z)</div>
          <strong>Change Protons → New Element</strong>
          <div class="text-sm text-muted mt-1">Atomic number uniquely identifies the element on the Periodic Table.</div>
        </div>
        <div class="card" style="margin:0; border-top:4px solid var(--accent-cyan); padding:15px 18px;">
          <div class="section-kicker" style="color:var(--accent-cyan);">Rule 2 · Neutrons (A − Z)</div>
          <strong>Change Neutrons → Isotope</strong>
          <div class="text-sm text-muted mt-1">Same protons &amp; electrons, different mass number (e.g. ³⁵Cl &amp; ³⁷Cl).</div>
        </div>
        <div class="card" style="margin:0; border-top:4px solid var(--accent-copper); padding:15px 18px;">
          <div class="section-kicker">Rule 3 · Electrons (Group)</div>
          <strong>Change Electrons → Ion</strong>
          <div class="text-sm text-muted mt-1">Metals lose (+Group); Non-metals gain (Group − 8) to match Group 0.</div>
        </div>
      </div>

      <!-- Selected Day 4-Block Checklist -->
      <div class="card">
        <div class="flex-between">
          <div>
            <div class="section-kicker">Selected Session · Day ${dayObj.day} of 6 · ${esc(dayObj.unit)}</div>
            <h2 class="section-title" style="font-size:1.4rem;">${esc(dayObj.title)}</h2>
          </div>
          <span class="pill ${doneSteps===4?'pill-teal':'pill-copper'} mono">${doneSteps}/4 Blocks Done</span>
        </div>
        <p class="mt-1 mb-1" style="color:var(--ink-secondary);">${esc(dayObj.focus)}</p>

        <div class="mission-steps">
          <div class="step-tile ${steps.terms?'done':''}" data-go="terms">
            <div class="flex-between"><span class="pill pill-primary">1 · 10 min</span><input type="checkbox" class="s-chk" data-step="terms" ${steps.terms?'checked':''} style="width:20px;height:20px;cursor:pointer;"></div>
            <strong style="color:var(--bg-primary);">Concepts &amp; Duels</strong>
            <div class="text-sm text-muted">Active recall flashcards + confusable-pair traps</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-copper); margin-top:auto;">Open Vault →</span>
          </div>
          <div class="step-tile ${steps.lab?'done':''}" data-go="labs">
            <div class="flex-between"><span class="pill pill-primary">2 · 15 min</span><input type="checkbox" class="s-chk" data-step="lab" ${steps.lab?'checked':''} style="width:20px;height:20px;cursor:pointer;"></div>
            <strong style="color:var(--bg-primary);">Interactive Chem-Lab</strong>
            <div class="text-sm text-muted">Periodic Table shells, tables, naming, gases &amp; scales</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-copper); margin-top:auto;">Open Lab →</span>
          </div>
          <div class="step-tile ${steps.drill?'done':''}" data-go="practice">
            <div class="flex-between"><span class="pill pill-primary">3 · 10 min</span><input type="checkbox" class="s-chk" data-step="drill" ${steps.drill?'checked':''} style="width:20px;height:20px;cursor:pointer;"></div>
            <strong style="color:var(--bg-primary);">Precision Drills</strong>
            <div class="text-sm text-muted">${dayObj.day===6 ? "20-Q Timed Full Mock Exam" : "Targeted MCQs + exact cloze"}</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-copper); margin-top:auto;">Start Drill →</span>
          </div>
          <div class="step-tile ${steps.writing?'done':''}" data-go="writing">
            <div class="flex-between"><span class="pill pill-primary">4 · 10 min</span><input type="checkbox" class="s-chk" data-step="writing" ${steps.writing?'checked':''} style="width:20px;height:20px;cursor:pointer;"></div>
            <strong style="color:var(--bg-primary);">Structured Explains</strong>
            <div class="text-sm text-muted">3–4 mark exam answers with live mark-scheme check</div>
            <span style="font-size:0.8rem; font-weight:700; color:var(--accent-copper); margin-top:auto;">Open Studio →</span>
          </div>
        </div>
      </div>

      <!-- 6-Day Sprint Map -->
      <div class="section-header mt-2">
        <div>
          <div class="section-kicker">Complete Pre-Term Plan</div>
          <h2 class="section-title" style="font-size:1.36rem;">6-Day Chemistry Sprint</h2>
        </div>
        <span class="text-muted">Tap any day to preview &amp; launch its targeted Periodic Table, Lab &amp; Drill workflow</span>
      </div>
      <div class="day-grid">
        ${syllabus.map(d => {
          const st = Store.getDaySteps(d.day);
          const cnt = ["terms","lab","drill","writing"].filter(k => st[k]).length;
          return `
            <div class="day-card ${d.day===state.activeDay?'active-day':''} ${cnt===4?'completed-day':''}" data-sday="${d.day}">
              <div class="day-num">
                <span>DAY ${d.day} · ${d.estimatedMin}m</span>
                <span class="pill ${cnt===4?'pill-teal':cnt>0?'pill-amber':'pill-primary'}" style="padding:2px 8px; font-size:0.7rem;">${cnt===4?'✓ Complete':cnt+'/4'}</span>
              </div>
              <div class="day-title">${esc(d.title)}</div>
              <div class="day-meta">${esc(d.unit)}</div>
            </div>`;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-sday]").forEach(c => c.addEventListener("click", () => {
      state.activeDay = Number(c.getAttribute("data-sday")); Store.saveState(); renderDashboard(container);
    }));
    container.querySelectorAll(".s-chk").forEach(chk => chk.addEventListener("click", e => {
      e.stopPropagation(); Store.setDayStep(dayObj.day, chk.getAttribute("data-step"), chk.checked); renderDashboard(container);
    }));
    container.querySelectorAll(".step-tile").forEach(t => t.addEventListener("click", () => {
      const g = t.getAttribute("data-go");
      if (g === "terms") window.ChemApp.navigate("terms", { day: dayObj.day });
      else if (g === "labs") window.ChemApp.navigate("labs", { labId: dayObj.labId });
      else if (g === "practice") window.ChemApp.navigate("practice", { mode: dayObj.day === 6 ? "mock" : "mcq", filterDay: dayObj.day });
      else window.ChemApp.navigate("writing", { promptId: dayObj.writingIds[0] });
    }));
    const hp = document.getElementById("hero-start-pt");
    if (hp) hp.addEventListener("click", () => window.ChemApp.navigate("labs", { labId: "periodic_lab" }));
    const hd = document.getElementById("hero-start-day");
    if (hd) hd.addEventListener("click", () => window.ChemApp.navigate("terms", { day: dayObj.day }));
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderDashboard = renderDashboard;
})();

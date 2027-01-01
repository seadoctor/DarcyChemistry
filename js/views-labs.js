(function () {
  window.ChemApp = window.ChemApp || {};

  let activeLab = "periodic_lab"; // "periodic_lab" | "particle_table" | "particles_obs" | "naming_lab" | "mass_gas_scales"
  let selZ = 13; // Aluminium default (classic exam target!)
  let ptQuiz = null;
  let ptQuizInput = "";
  let ptQuizResult = null;

  let mgArIn = "", clArIn = "", arChecked = false;
  let pdIdx = 0, pdGuess = null;
  let nameSub = "cards", eqReveal = {};
  let nameQuizIdx = 0, nameQuizPick = null;
  let gasIdx = 0, gasTested = false;
  let massPicks = {};
  let sabaIn = "", keziIn = "", massCalcChecked = false;
  let scaleInputs = {}, scalesChecked = false;

  function esc(s) { return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function buildPtChallenge() {
    const els = window.ChemApp.ELEMENTS || [];
    const pool = [
      { sym: "Mg", z: 12, q: "Use the Periodic Table above: How many PROTONS are in an atom of Magnesium (Mg)?", ans: "12", exp: "Mg has atomic number Z = 12 → 12 protons." },
      { sym: "S", z: 16, q: "Use the Periodic Table: What is the charge of a Sulfide ion (S, Group 6)? (Write e.g. 2- or -2)", ans: ["-2","2-"], exp: "Sulfur is a Group 6 non-metal → charge = 6 − 8 = 2− (S²⁻)." },
      { sym: "Cs", z: 55, q: "Beyond-20 Challenge! Use the Periodic Table: What is the charge of a Caesium ion (Cs)? (e.g. 1+ or +1)", ans: ["+1","1+","+"], exp: "Caesium is in Group 1 (metal) → loses 1 outer electron → 1+ (Cs⁺)." },
      { sym: "Sr", z: 38, q: "Beyond-20 Challenge! Use the Periodic Table: What is the charge of a Strontium ion (Sr)? (e.g. 2+)", ans: ["+2","2+"], exp: "Strontium is in Group 2 (metal) → loses 2 outer electrons → 2+ (Sr²⁺)." },
      { sym: "Ga", z: 31, q: "Beyond-20 Challenge! Use the Periodic Table: What is the charge of a Gallium ion (Ga)? (e.g. 3+)", ans: ["+3","3+"], exp: "Gallium is in Group 3 (metal) → loses 3 outer electrons → 3+ (Ga³⁺)." },
      { sym: "Te", z: 52, q: "Beyond-20 Challenge! Use the Periodic Table: What is the charge of a Telluride ion (Te)? (e.g. 2-)", ans: ["-2","2-"], exp: "Tellurium is a Group 6 non-metal → charge = 6 − 8 = 2− (Te²⁻)." },
      { sym: "K", z: 19, q: "Use the Periodic Table: How many OCCUPIED ELECTRON SHELLS does a neutral Potassium (K) atom have?", ans: "4", exp: "Potassium sits in Period 4 (row 4) → 4 occupied shells (2,8,8,1)." },
      { sym: "P", z: 15, q: "Use the Periodic Table: How many NEUTRONS are in an atom of ³¹P (Phosphorus, mass 31)?", ans: "16", exp: "P has Z = 15 → Neutrons = 31 − 15 = 16." },
      { sym: "Kr", z: 36, q: "Beyond-20 Isotope! Use the Periodic Table to find Z for Krypton (Kr), then calculate NEUTRONS in Kr-89:", ans: "53", exp: "Kr has Z = 36 → Neutrons = 89 − 36 = 53!" },
      { sym: "O", z: 8, q: "Use the Periodic Table: How many TOTAL ELECTRONS are in an Oxide ion (O²⁻)?", ans: "10", exp: "Oxygen has 8 protons/electrons as an atom; O²⁻ gains 2 electrons → 10 electrons ([2,8]²⁻)." },
      { sym: "Na", z: 11, q: "Use the Periodic Table: How many TOTAL ELECTRONS are in a Sodium ion (Na⁺)?", ans: "10", exp: "Sodium has 11 electrons as an atom; Na⁺ loses 1 outer electron → 10 electrons ([2,8]⁺)." },
      { sym: "Al", z: 13, q: "Use the Periodic Table: Write the electronic configuration of a neutral Aluminium (Al) atom (e.g. 2,8,3):", ans: "2,8,3", exp: "Al is in Period 3 (3 shells), Group 3 (3 outer electrons), Z = 13 → 2,8,3." }
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderLabs(container, opts) {
    const Store = window.ChemApp.Store;
    const state = Store.getState();
    const dayObj = (window.ChemApp.SYLLABUS || []).find(d => d.day === state.activeDay) || window.ChemApp.SYLLABUS[0];
    if (!state.parentFreeMode && dayObj && dayObj.labId) activeLab = dayObj.labId;
    else if (opts && opts.labId) activeLab = opts.labId;
    const LABS = window.ChemApp.LABS;
    const ELS = window.ChemApp.ELEMENTS;
    const SVGs = window.ChemApp.SVGs;

    const tabs = [
      { id: "periodic_lab", label: "1. Periodic Table ↔ Particles ★" },
      { id: "particle_table", label: "2. Ion Table & Ar Maths" },
      { id: "particles_obs", label: "3. Particle Diagrams & Obs" },
      { id: "naming_lab", label: "4. Naming & Word Eq" },
      { id: "mass_gas_scales", label: "5. Mass, 5 Gases & Scales" }
    ];

    let body = "";

    if (activeLab === "periodic_lab") {
      const el = ELS.find(x => x.z === selZ) || ELS[12];
      const neutralN = Number.isInteger(el.a) ? (el.a - el.z) : "18 (³⁵Cl) or 20 (³⁷Cl)";
      const ionE = el.ionCharge === 0 ? el.z : (el.z - el.ionCharge);
      const chargeStr = el.ionCharge > 0 ? (el.ionCharge === 1 ? "+" : el.ionCharge + "+") : (el.ionCharge < 0 ? (el.ionCharge === -1 ? "−" : Math.abs(el.ionCharge) + "−") : "");

      if (!ptQuiz) ptQuiz = buildPtChallenge();

      // Build 6-row x 8-col Periodic Table Grid
      const groupHeaders = [
        "G1 (+1)", "G2 (+2)", "G3 (+3)", "G4", "G5 (−3)", "G6 (−2)", "G7 (−1)", "G0 (0)"
      ];
      let gridHtml = `<div class="pt-header">Period</div>` + groupHeaders.map(g => `<div class="pt-header">${g}</div>`).join("");
      for (let per = 1; per <= 6; per++) {
        gridHtml += `<div class="pt-period"><span>P${per}</span><span style="font-size:0.62rem; font-weight:500;">${per} sh.</span></div>`;
        for (let col = 1; col <= 8; col++) {
          const item = ELS.find(x => x.period === per && x.col === col);
          if (!item) {
            gridHtml += `<div class="pt-empty"></div>`;
          } else {
            gridHtml += `
              <button class="pt-tile ${item.kind} ${item.z === el.z ? 'selected' : ''}" data-ptz="${item.z}" title="${item.name}">
                <div class="pt-top"><span>${item.a}</span><strong>${item.z}</strong></div>
                <div class="pt-sym">${item.sym}</div>
                <div class="pt-name">${item.name}</div>
              </button>`;
          }
        }
      }

      body = `
        <div class="card">
          <div class="flex-between mb-1">
            <div>
              <div class="section-kicker">Teacher Report #1 Priority · Interactive Periodic Table</div>
              <h3 style="margin:0;">Tap Any Element (First 20 + Exam Beyond-20) to Link Table Position → Subatomic Particles</h3>
            </div>
            <div class="flex-wrap">
              <span class="pill pill-primary">Blue = Metal (+Group)</span>
              <span class="pill pill-copper">Orange = Non-Metal (Group−8)</span>
              <span class="pill pill-teal">Green = Noble Gas (0)</span>
            </div>
          </div>

          <div class="pt-wrap mt-2"><div class="pt-grid">${gridHtml}</div></div>

          <!-- Selected Element Live Breakdown + Side-by-Side Atom vs Ion SVG -->
          <div class="grid-2 mt-2" style="align-items:start;">
            <div style="border:2px solid var(--bg-primary); border-radius:14px; padding:16px 18px; background:#FFFFFF;">
              <div class="flex-between mb-1">
                <h3 style="margin:0;">${el.name} (${el.sym}) · Z = ${el.z}, Mass = ${el.a}</h3>
                <span class="pill ${el.kind==='metal'?'pill-primary':el.kind==='noble'?'pill-teal':'pill-copper'}">${el.kind.toUpperCase()}</span>
              </div>
              <div class="data-table-wrap mt-1">
                <table class="data-table">
                  <tbody>
                    <tr><td><strong>Period (Row)</strong></td><td class="mono">Period ${el.period} → <strong>${el.period} electron shell(s)</strong></td></tr>
                    <tr><td><strong>Group (Column)</strong></td><td class="mono">Group ${el.group} → <strong>${el.shells ? el.shells[el.shells.length-1] : (el.col===8?8:el.col)} outer e⁻</strong></td></tr>
                    <tr><td><strong>Neutral Atom</strong></td><td class="mono">p = ${el.z} · n = ${neutralN} · e = ${el.z}</td></tr>
                    <tr><td><strong>Ion Formed</strong></td><td class="mono"><strong>${el.ionSym}</strong> · p = ${el.z} · e = <strong>${ionE}</strong></td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ok-callout mt-2 text-sm">${esc(el.note)}</div>
            </div>

            <div class="grid-2" style="gap:10px;">
              <div class="svg-stage" style="padding:8px;">${SVGs.renderBohrSVG(el.sym, el.shells, "", "Neutral " + el.sym + " Atom")}</div>
              <div class="svg-stage" style="padding:8px;">${SVGs.renderBohrSVG(el.sym, el.ionShells, chargeStr, el.ionCharge === 0 ? "Stable (No Ion)" : "Ion: " + el.ionSym)}</div>
            </div>
          </div>
        </div>

        <!-- Built-in Periodic Table Deduction Speed Challenge -->
        <div class="card" style="border-left:5px solid var(--accent-copper);">
          <div class="flex-between mb-1">
            <div>
              <div class="section-kicker">Active Retrieval Using the Table Above</div>
              <h3 style="margin:0;">Periodic Table Subatomic Deduction Trainer</h3>
            </div>
            <span class="pill pill-teal mono">Score: ${state.ptChallengeScore || 0} solved</span>
          </div>
          <p style="font-size:1.02rem; font-weight:600; color:var(--bg-primary); margin:8px 0 12px;">${esc(ptQuiz.q)}</p>
          <div class="flex-wrap">
            <input type="text" id="in-pt-quiz" class="table-input table-input-wide ${ptQuizResult === true ? 'input-ok' : ptQuizResult === false ? 'input-bad' : ''}" value="${esc(ptQuizInput)}" placeholder="Answer…">
            <button class="btn btn-primary btn-sm" id="btn-chk-ptq">Check Answer</button>
            <button class="btn btn-outline btn-sm" id="btn-next-ptq">Next Element Challenge →</button>
          </div>
          ${ptQuizResult !== null ? `<div class="${ptQuizResult?'ok-callout':'danger-callout'} mt-2 text-sm"><strong>${ptQuizResult?'✓ Correct!':'✕ Check:'}</strong> ${esc(ptQuiz.exp)}</div>` : ""}
        </div>
      `;
    } else if (activeLab === "particle_table") {
      const saved = state.particleTable || {};
      let okRows = 0;
      LABS.particleRows.forEach(r => { if (saved[r.id] && saved[r.id].allOk) okRows++; });
      const mgOk = Math.abs(Number(mgArIn) - 24.31) <= 0.03;
      const clOk = Math.abs(Number(clArIn) - 35.5) <= 0.05;

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Chemsheets 002 / 006 / 007 / 008 · Auto-Graded (Typos Fixed!)</div>
              <h3 style="margin:0;">Atoms, Ions &amp; Isotopes Subatomic Table</h3>
            </div>
            <div class="flex-wrap">
              <span class="pill pill-teal mono">${okRows} / ${LABS.particleRows.length} Verified</span>
              <button class="btn btn-sm btn-primary" id="btn-chk-ptable">Check All 10</button>
              <button class="btn btn-sm btn-outline" id="btn-fill-ptable" ${(state.ptableCheckedOnce || state.parentFreeMode) ? "" : "disabled title=\"Fill at least 5 rows and click Check All 10 first\""}>${(state.ptableCheckedOnce || state.parentFreeMode) ? "Show Answers" : "🔒 Check First"}</button>
            </div>
          </div>
          <p class="text-sm text-muted mb-2">Fill in <strong>Protons (p)</strong>, <strong>Neutrons (n)</strong>, and <strong>Electrons (e)</strong> for each atom or ion. Use the Periodic Table rules (protons = Z; neutrons = A − Z; adjust electrons for charge!).</p>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Particle</th><th>Type</th><th>Z</th><th>Mass (A)</th><th>Protons (p)</th><th>Neutrons (n)</th><th>Electrons (e)</th><th>Config</th></tr></thead>
              <tbody>
                ${LABS.particleRows.map(r => {
                  const s = saved[r.id] || {};
                  return `
                    <tr>
                      <td class="mono"><strong>${r.sym}</strong></td>
                      <td><span class="pill ${r.kind==='ion'?'pill-copper':'pill-primary'}" style="font-size:0.7rem;">${r.kind}</span></td>
                      <td class="mono">${r.z}</td>
                      <td class="mono">${r.a}</td>
                      <td><input class="table-input ${s.chk?(s.pOk?'input-ok':'input-bad'):''}" data-ptp="${r.id}" value="${esc(s.p??'')}" placeholder="p"></td>
                      <td><input class="table-input ${s.chk?(s.nOk?'input-ok':'input-bad'):''}" data-ptn="${r.id}" value="${esc(s.n??'')}" placeholder="n"></td>
                      <td><input class="table-input ${s.chk?(s.eOk?'input-ok':'input-bad'):''}" data-pte="${r.id}" value="${esc(s.e??'')}" placeholder="e"></td>
                      <td class="mono text-sm text-muted">${s.chk ? r.cfg : '—'}</td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">RST Q23 &amp; Syllabus Isotope Maths</div>
              <h3 style="margin:0;">Relative Atomic Mass (Ar) Calculator</h3>
            </div>
            <button class="btn btn-sm btn-primary" id="btn-chk-ar">Check Ar Maths</button>
          </div>
          <div class="grid-2">
            <div style="background:var(--bg-subtle); padding:14px 16px; border-radius:12px;">
              <strong>1. Magnesium (RST Q23):</strong><br>
              <span class="text-sm">²⁴Mg: 23.99 (78.70%) · ²⁵Mg: 24.99 (10.13%) · ²⁶Mg: 25.98 (11.17%)</span>
              <div class="mt-1">Ar (to 2 d.p.) = <input class="table-input ${arChecked?(mgOk?'input-ok':'input-bad'):''}" id="in-mg-ar" value="${esc(mgArIn)}" placeholder="24.??"></div>
              ${arChecked ? `<div class="text-sm mt-1" style="color:${mgOk?'var(--accent-teal)':'var(--accent-danger)'};">(23.99×0.7870)+(24.99×0.1013)+(25.98×0.1117) = <strong>24.31</strong></div>` : ""}
            </div>
            <div style="background:var(--bg-subtle); padding:14px 16px; border-radius:12px;">
              <strong>2. Chlorine (Syllabus Core):</strong><br>
              <span class="text-sm">³⁵Cl (75%) and ³⁷Cl (25%)</span>
              <div class="mt-1">Ar (to 1 d.p.) = <input class="table-input ${arChecked?(clOk?'input-ok':'input-bad'):''}" id="in-cl-ar" value="${esc(clArIn)}" placeholder="35.?"></div>
              ${arChecked ? `<div class="text-sm mt-1" style="color:${clOk?'var(--accent-teal)':'var(--accent-danger)'};">(35×0.75)+(37×0.25) = 26.25 + 9.25 = <strong>35.5</strong></div>` : ""}
            </div>
          </div>
        </div>
      `;
    } else if (activeLab === "particles_obs") {
      const pd = LABS.particleDiagrams[pdIdx % LABS.particleDiagrams.length];
      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Chemsheets KS3 027 · Interactive Particle Detective</div>
              <h3 style="margin:0;">${esc(pd.title)}</h3>
            </div>
            <div class="flex-wrap">
              ${LABS.particleDiagrams.map((x, i) => `<button class="btn btn-sm ${i===pdIdx?'btn-primary':'btn-outline'}" data-pdi="${i}">#${i+1}</button>`).join("")}
            </div>
          </div>
          <div class="svg-stage">${SVGs.renderParticleChangeSVG(pd.id)}</div>
          <div class="flex-wrap mt-2" style="justify-content:center;">
            <button class="btn ${pdGuess==='Physical'?(pd.type==='Physical'?'btn-teal':'btn-copper'):'btn-outline'}" data-pdg="Physical">Physical Change (Same Particles)</button>
            <button class="btn ${pdGuess==='Chemical'?(pd.type==='Chemical'?'btn-teal':'btn-copper'):'btn-outline'}" data-pdg="Chemical">Chemical Change (New Particles)</button>
          </div>
          ${pdGuess ? `<div class="${pdGuess===pd.type?'ok-callout':'danger-callout'} mt-2 text-sm"><strong>${pdGuess===pd.type?'✓ Correct!':'✕ Look closely at the particles:'}</strong> ${esc(pd.desc)} — ${esc(pd.why)}</div>` : ""}
        </div>

        <div class="card">
          <div class="section-kicker">Topic 2 · Practical Observation Mastery (Start → During → End)</div>
          <h3 style="margin-bottom:10px;">6 Classic Lab Reactions (Remember: COLOURLESS ≠ CLEAR!)</h3>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Reaction</th><th>Starting Materials</th><th>Observations During</th><th>Ending Materials</th></tr></thead>
              <tbody>
                ${LABS.observations.map(o => `
                  <tr>
                    <td><strong>${esc(o.name)}</strong></td>
                    <td>${esc(o.start)}</td>
                    <td>${esc(o.obs)}</td>
                    <td>${esc(o.end)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeLab === "naming_lab") {
      const pairs = LABS.namingPairs;
      const qItem = pairs[nameQuizIdx % pairs.length];
      // Deterministic 4 choices including the right answer
      const choiceIdxs = [nameQuizIdx % pairs.length, (nameQuizIdx + 5) % pairs.length, (nameQuizIdx + 11) % pairs.length, (nameQuizIdx + 17) % pairs.length];
      const uniqueChoices = Array.from(new Set(choiceIdxs)).map(i => pairs[i]).sort((a,b) => a.name.localeCompare(b.name));

      body = `
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Chemsheets GCSE 1012 / KS3 095 · 24 Core Substances</div>
              <h3 style="margin:0;">Formula ↔ Substance Name Speed Trainer</h3>
            </div>
            <div class="segmented">
              <button class="seg-btn ${nameSub==='cards'?'active':''}" data-ns="cards">Quick Match Quiz</button>
              <button class="seg-btn ${nameSub==='table'?'active':''}" data-ns="table">Full 24-Formula Sheet</button>
            </div>
          </div>

          ${nameSub === "cards" ? `
            <div style="text-align:center; padding:12px 0;">
              <div class="text-muted text-sm">What is the exact chemical name for:</div>
              <div class="mono" style="font-size:2.3rem; font-weight:800; color:var(--bg-primary); margin:8px 0;">${qItem.formula}</div>
            </div>
            <div class="grid-2">
              ${uniqueChoices.map(ch => {
                let cls = "option-btn";
                if (nameQuizPick) {
                  if (ch.name === qItem.name) cls += " correct";
                  else if (ch.name === nameQuizPick) cls += " wrong";
                }
                return `<button class="${cls}" style="justify-content:center; font-weight:700;" data-npick="${esc(ch.name)}" ${nameQuizPick?'disabled':''}>${esc(ch.name)}</button>`;
              }).join("")}
            </div>
            ${nameQuizPick ? `<div class="mt-2" style="text-align:right;"><button class="btn btn-primary btn-sm" id="btn-next-nm">Next Formula →</button></div>` : ""}
          ` : `
            <div class="grid-4">
              ${pairs.map(p => `<div style="border:1px solid var(--border-light); border-radius:10px; padding:10px 12px; background:#F9FAFD;"><div class="mono" style="font-weight:800; color:var(--bg-primary); font-size:1.05rem;">${p.formula}</div><div class="text-sm text-muted">${esc(p.name)}</div></div>`).join("")}
            </div>`}
        </div>

        <div class="card">
          <div class="section-kicker">Chemsheets GCSE 1014 &amp; 1015 · Word Equations &amp; Product Prediction</div>
          <h3 style="margin-bottom:8px;">Symbol Equation → Word Equation Converter (Say Aloud, Then Reveal)</h3>
          ${LABS.wordEqDrills.map((w, i) => `
            <div style="border:1px solid var(--border-light); border-radius:10px; padding:12px 14px; margin-bottom:9px; background:#FFFFFF;">
              <div class="flex-between">
                <div><span class="mono" style="font-weight:800; color:var(--bg-primary);">${esc(w.eq)}</span> <span class="text-sm text-muted">(${esc(w.hint)})</span></div>
                <button class="btn btn-sm ${eqReveal[i]?'btn-teal':'btn-outline'}" data-eqr="${i}">${eqReveal[i]?'Hide':'Reveal Word Eq'}</button>
              </div>
              ${eqReveal[i] ? `<div class="ok-callout mt-1 text-sm"><strong>Word equation:</strong> ${esc(w.ans)}</div>` : ""}
            </div>`).join("")}
        </div>
      `;
    } else {
      const g = LABS.gasTests[gasIdx % LABS.gasTests.length];
      const sabaOk = Math.abs(Number(sabaIn) - 1.6) <= 0.05;
      const keziOk = Math.abs(Number(keziIn) - 4.4) <= 0.05;

      body = `
        <!-- 5 Gas Tests Bench -->
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Topic 2 Practicals · Official 5 Gas Tests</div>
              <h3 style="margin:0;">Interactive Gas Test Bench</h3>
            </div>
            <div class="flex-wrap">
              ${LABS.gasTests.map((gt, i) => `<button class="btn btn-sm ${i===gasIdx?'btn-primary':'btn-outline'}" data-gi="${i}">${esc(gt.gas.split(" ")[0])}</button>`).join("")}
            </div>
          </div>
          <div style="background:var(--bg-subtle); border-radius:14px; padding:16px 18px;">
            <div class="flex-between">
              <h3 style="margin:0;">Testing Unknown Tube: ${esc(g.gas)}</h3>
              <button class="btn btn-copper btn-sm" id="btn-run-gas">${gasTested ? 'Reset Test' : 'Perform Lab Test →'}</button>
            </div>
            <div class="text-sm text-muted mt-1">Context: ${esc(g.context)}</div>
            ${gasTested ? `
              <div class="ok-callout mt-2">
                <strong>Method:</strong> ${esc(g.test)}<br>
                <strong>Positive Observation:</strong> ${esc(g.result)}
              </div>` : `<div class="text-sm mt-2">Recall BOTH the exact reagent/splint AND the positive result aloud, then click <strong>Perform Lab Test</strong>!</div>`}
          </div>
        </div>

        <!-- Conservation of Mass Open-System + Calculations -->
        <div class="card">
          <div class="section-kicker">Conservation of Mass · Open Containers &amp; Mass Maths</div>
          <h3 style="margin-bottom:8px;">Predict How Balance Mass Changes (and Calculate Reacting Gases)</h3>
          ${LABS.massCases.map(mc => {
            const pk = massPicks[mc.id];
            return `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:13px 15px; margin-bottom:10px; background:#F9FAFD;">
                <div class="flex-between">
                  <strong class="mono">${esc(mc.eq)}</strong>
                  <div class="flex-wrap">
                    ${["Increases", "Decreases", "Stays the same"].map(opt => {
                      let cls = "btn btn-sm btn-outline";
                      if (pk) { if (opt === mc.change) cls = "btn btn-sm btn-teal"; else if (opt === pk) cls = "btn btn-sm btn-copper"; }
                      return `<button class="${cls}" data-mc="${mc.id}" data-mv="${opt}">${opt}</button>`;
                    }).join("")}
                  </div>
                </div>
                ${pk ? `<div class="text-sm mt-1" style="color:${pk===mc.change?'var(--accent-teal)':'var(--accent-danger)'};"><strong>${pk===mc.change?'✓':'✕'}</strong> ${esc(mc.why)}</div>` : ""}
              </div>`;
          }).join("")}

          <div class="grid-2 mt-2">
            <div style="background:var(--bg-subtle); padding:13px 15px; border-radius:11px;">
              <strong>Q4 (Saba):</strong> 6.4 g copper heated in air → 8.0 g copper oxide. Mass of oxygen reacted?
              <div class="mt-1"><input class="table-input ${massCalcChecked?(sabaOk?'input-ok':'input-bad'):''}" id="in-saba" value="${esc(sabaIn)}" placeholder="g"> g ${massCalcChecked ? (sabaOk ? '✓ 1.6 g' : '✕ 8.0 − 6.4 = 1.6 g') : ''}</div>
            </div>
            <div style="background:var(--bg-subtle); padding:13px 15px; border-radius:11px;">
              <strong>Q5 (Kezi):</strong> 12.5 g zinc carbonate heated → 8.1 g zinc oxide. Mass of CO₂ escaped?
              <div class="mt-1"><input class="table-input ${massCalcChecked?(keziOk?'input-ok':'input-bad'):''}" id="in-kezi" value="${esc(keziIn)}" placeholder="g"> g ${massCalcChecked ? (keziOk ? '✓ 4.4 g' : '✕ 12.5 − 8.1 = 4.4 g') : ''}</div>
            </div>
          </div>
          <div class="mt-2"><button class="btn btn-sm btn-primary" id="btn-chk-mcalc">Check Mass Calculations</button></div>
        </div>

        <!-- Interactive SVG Scale Reader (Chemsheets KS3 004) -->
        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <div class="section-kicker">Chemsheets KS3 004 · Practical Instrument Precision</div>
              <h3 style="margin:0;">Interactive Scale &amp; Thermometer Reader (Including Negatives!)</h3>
            </div>
            <button class="btn btn-sm btn-primary" id="btn-chk-scales">Check All 7 Readings</button>
          </div>
          ${LABS.scales.map(sc => {
            const v = scaleInputs[sc.id] || "";
            const ok = v.trim() !== "" && Math.abs(Number(v.trim()) - sc.val) < 0.001;
            return `
              <div style="border:1px solid var(--border-light); border-radius:12px; padding:12px 14px; margin-bottom:10px; background:#FFFFFF;">
                <div class="flex-between mb-1">
                  <strong class="text-sm">${esc(sc.label)}</strong>
                  <div>
                    Reading: <input class="table-input ${scalesChecked?(ok?'input-ok':'input-bad'):''}" data-scin="${sc.id}" value="${esc(v)}" placeholder="?">
                    ${scalesChecked ? `<span class="mono text-sm" style="margin-left:6px; color:${ok?'var(--accent-teal)':'var(--accent-danger)'};">${ok ? '✓' : 'Ans: ' + sc.val}</span>` : ''}
                  </div>
                </div>
                <div class="svg-stage" style="padding:6px;">${SVGs.renderScaleSVG(sc)}</div>
              </div>`;
          }).join("")}
        </div>
      `;
    }

    const interactions = Store.getLabInteractions(state.activeDay);
    const labDone = !!Store.getDaySteps(state.activeDay).lab;
    const canFinish = labDone || interactions >= 2 || state.parentFreeMode;
    const ribbon = window.ChemApp.renderGuidedRibbon(1, "Focused Interactive Chem-Lab");
    const activeTabObj = tabs.find(t => t.id === activeLab) || tabs[0];

    container.innerHTML = `
      ${ribbon}
      <div class="section-header">
        <div>
          <div class="section-kicker">Stage 2 · Day ${state.activeDay} Assigned Chem-Lab</div>
          <h2 class="section-title">${activeTabObj.label}</h2>
        </div>
        <span class="pill ${canFinish ? 'pill-teal' : 'pill-amber'} mono">Hands-on Checks: ${Math.min(interactions, 2)} / 2</span>
      </div>
      ${state.parentFreeMode ? `<div class="flex-wrap mb-2">${tabs.map(t => `<button class="btn btn-sm ${activeLab===t.id?'btn-primary':'btn-outline'}" data-lab="${t.id}">${t.label}</button>`).join("")}</div>` : ""}
      ${body}
      <div class="${canFinish ? 'handoff-banner' : 'card'}" style="${canFinish ? '' : 'border:1.5px dashed var(--border-strong);'}">
        <div>
          <h3 style="margin:0 0 4px;">${canFinish ? '✓ Ready for Stage 3: Precision Drills!' : 'Explore This Chem-Lab to Unlock Stage 3'}</h3>
          <p style="margin:0; font-size:0.9rem; ${canFinish ? '' : 'color:var(--ink-secondary);'}">
            ${canFinish ? `Hands-on lab verified! Proceed to Day ${state.activeDay}'s exam drills.` : `Interact with at least 2 tiles, tests, or Check buttons above (${interactions}/2 done) to unlock Stage 3.`}
          </p>
        </div>
        <button class="btn ${canFinish ? 'btn-amber' : 'btn-outline'}" id="btn-finish-lab-stage" ${canFinish ? '' : 'disabled'}>
          ${labDone ? 'Continue to Stage 3: Drills →' : (canFinish ? 'Complete Lab & Start Stage 3 →' : '🔒 Explore 2 Controls First')}
        </button>
      </div>
    `;

    // Bindings
    container.querySelectorAll("[data-lab]").forEach(b => b.addEventListener("click", () => { activeLab = b.getAttribute("data-lab"); renderLabs(container); }));
    const finLab = document.getElementById("btn-finish-lab-stage");
    if (finLab) finLab.addEventListener("click", () => {
      Store.setDayStep(state.activeDay, "lab", true);
      Store.toast("Stage 2 complete — Stage 3 unlocked!");
      window.ChemApp.navigate("practice", state.activeDay === 6 ? { mode: "mock" } : { mode: "mcq", filterDay: state.activeDay });
    });
    container.querySelectorAll("[data-ptz],#btn-chk-ptq,#btn-chk-ar,[data-pdi],[data-pdg],[data-npick],[data-eqr],[data-gi],#btn-run-gas,[data-mc],#btn-chk-mcalc,#btn-chk-scales").forEach(el => {
      el.addEventListener("click", () => { Store.recordLabInteraction(state.activeDay); }, true);
    });

    container.querySelectorAll("[data-ptz]").forEach(b => b.addEventListener("click", () => { selZ = Number(b.getAttribute("data-ptz")); renderLabs(container); }));
    const chkPtq = document.getElementById("btn-chk-ptq");
    if (chkPtq) chkPtq.addEventListener("click", () => {
      ptQuizInput = ((document.getElementById("in-pt-quiz") || {}).value || "").trim();
      const norm = ptQuizInput.replace(/\s+/g, "").replace("−", "-").toLowerCase();
      const targets = Array.isArray(ptQuiz.ans) ? ptQuiz.ans : [ptQuiz.ans];
      ptQuizResult = targets.map(x => x.toLowerCase()).includes(norm);
      if (ptQuizResult) { state.ptChallengeScore = (state.ptChallengeScore || 0) + 1; Store.saveState(); Store.toast("Correct Periodic Table deduction!"); }
      else { Store.logMistake("ptq:" + ptQuiz.sym, "Periodic Table Lab", ptQuiz.q.slice(0, 65), "shells_ions", "Periodic Table Lookup Error"); }
      renderLabs(container);
    });
    const nextPtq = document.getElementById("btn-next-ptq");
    if (nextPtq) nextPtq.addEventListener("click", () => { ptQuiz = buildPtChallenge(); ptQuizInput = ""; ptQuizResult = null; renderLabs(container); });

    // Particle Table checker
    const chkTab = document.getElementById("btn-chk-ptable");
    if (chkTab) chkTab.addEventListener("click", () => {
      let score = 0;
      let attempted = 0;
      LABS.particleRows.forEach(r => {
        const pv = (container.querySelector(`[data-ptp="${r.id}"]`) || {}).value || "";
        const nv = (container.querySelector(`[data-ptn="${r.id}"]`) || {}).value || "";
        const ev = (container.querySelector(`[data-pte="${r.id}"]`) || {}).value || "";
        if (pv.trim() !== "" || nv.trim() !== "" || ev.trim() !== "") attempted++;
      });
      if (!state.parentFreeMode && attempted < 5) {
        Store.toast(`Try filling at least 5 of the 10 rows first (${attempted}/5 filled)!`);
        return;
      }
      state.ptableCheckedOnce = true;
      Store.recordLabInteraction(state.activeDay);
      LABS.particleRows.forEach(r => {
        const pv = (container.querySelector(`[data-ptp="${r.id}"]`) || {}).value || "";
        const nv = (container.querySelector(`[data-ptn="${r.id}"]`) || {}).value || "";
        const ev = (container.querySelector(`[data-pte="${r.id}"]`) || {}).value || "";
        const pOk = pv.trim() !== "" && Number(pv) === r.p;
        const nOk = nv.trim() !== "" && Number(nv) === r.n;
        const eOk = ev.trim() !== "" && Number(ev) === r.e;
        const allOk = pOk && nOk && eOk;
        if (allOk) score++;
        state.particleTable[r.id] = { p: pv, n: nv, e: ev, chk: true, pOk, nOk, eOk, allOk };
      });
      Store.saveState();
      Store.toast(`Particle table checked: ${score} / ${LABS.particleRows.length} rows fully correct!`);
      renderLabs(container);
    });
    const fillTab = document.getElementById("btn-fill-ptable");
    if (fillTab) fillTab.addEventListener("click", () => {
      LABS.particleRows.forEach(r => { state.particleTable[r.id] = { p: String(r.p), n: String(r.n), e: String(r.e), chk: true, pOk: true, nOk: true, eOk: true, allOk: true }; });
      Store.saveState();
      renderLabs(container);
    });
    const chkAr = document.getElementById("btn-chk-ar");
    if (chkAr) chkAr.addEventListener("click", () => {
      mgArIn = (document.getElementById("in-mg-ar") || {}).value || "";
      clArIn = (document.getElementById("in-cl-ar") || {}).value || "";
      arChecked = true;
      renderLabs(container);
    });

    container.querySelectorAll("[data-pdi]").forEach(b => b.addEventListener("click", () => { pdIdx = Number(b.getAttribute("data-pdi")); pdGuess = null; renderLabs(container); }));
    container.querySelectorAll("[data-pdg]").forEach(b => b.addEventListener("click", () => { pdGuess = b.getAttribute("data-pdg"); renderLabs(container); }));

    container.querySelectorAll("[data-ns]").forEach(b => b.addEventListener("click", () => { nameSub = b.getAttribute("data-ns"); renderLabs(container); }));
    container.querySelectorAll("[data-npick]").forEach(b => b.addEventListener("click", () => { nameQuizPick = b.getAttribute("data-npick"); renderLabs(container); }));
    const nnm = document.getElementById("btn-next-nm"); if (nnm) nnm.addEventListener("click", () => { nameQuizIdx++; nameQuizPick = null; renderLabs(container); });
    container.querySelectorAll("[data-eqr]").forEach(b => b.addEventListener("click", () => { const i = b.getAttribute("data-eqr"); eqReveal[i] = !eqReveal[i]; renderLabs(container); }));

    container.querySelectorAll("[data-gi]").forEach(b => b.addEventListener("click", () => { gasIdx = Number(b.getAttribute("data-gi")); gasTested = false; renderLabs(container); }));
    const rg = document.getElementById("btn-run-gas"); if (rg) rg.addEventListener("click", () => { gasTested = !gasTested; renderLabs(container); });
    container.querySelectorAll("[data-mc]").forEach(b => b.addEventListener("click", () => { massPicks[b.getAttribute("data-mc")] = b.getAttribute("data-mv"); renderLabs(container); }));
    const cmc = document.getElementById("btn-chk-mcalc");
    if (cmc) cmc.addEventListener("click", () => {
      sabaIn = (document.getElementById("in-saba") || {}).value || "";
      keziIn = (document.getElementById("in-kezi") || {}).value || "";
      massCalcChecked = true;
      renderLabs(container);
    });
    const csc = document.getElementById("btn-chk-scales");
    if (csc) csc.addEventListener("click", () => {
      container.querySelectorAll("[data-scin]").forEach(inp => { scaleInputs[inp.getAttribute("data-scin")] = inp.value; });
      scalesChecked = true;
      Store.toast("Scale readings checked!");
      renderLabs(container);
    });
  }

  window.ChemApp.Views = window.ChemApp.Views || {};
  window.ChemApp.Views.renderLabs = renderLabs;
})();

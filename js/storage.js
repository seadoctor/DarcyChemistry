(function () {
  window.ChemApp = window.ChemApp || {};
  const STORAGE_KEY = "atomforge_ks3_chem_v1";

  const ERROR_TAGS = [
    "Periodic Table Lookup Error",
    "Protons / Neutrons / Electrons Mix-up",
    "Ion Charge / Formula Error",
    "Chemical vs Physical / Mass Misconception",
    "Observation / Naming / Gas Test Error"
  ];

  function createDefaultState() {
    return {
      version: 1,
      activeDay: 1,
      streakDays: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      daySteps: {},
      termProgress: {},
      quizResults: {},
      clozeScores: {},
      particleTable: {},
      writingDrafts: {},
      ptChallengeScore: 0,
      mistakeLog: []
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return Object.assign(createDefaultState(), JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (state.lastActiveDate !== today) {
        const diff = Math.round((new Date(today) - new Date(state.lastActiveDate)) / 86400000);
        if (diff === 1) state.streakDays = (state.streakDays || 1) + 1;
        else if (diff > 1) state.streakDays = 1;
        state.lastActiveDate = today;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    if (window.ChemApp.updateGlobalChrome) window.ChemApp.updateGlobalChrome();
  }

  function getState() { return state; }

  function setDayStep(day, key, val) {
    const k = String(day);
    if (!state.daySteps[k]) state.daySteps[k] = { terms: false, lab: false, drill: false, writing: false };
    state.daySteps[k][key] = !!val;
    saveState();
  }

  function getDaySteps(day) {
    return state.daySteps[String(day)] || { terms: false, lab: false, drill: false, writing: false };
  }

  function isDayComplete(day) {
    const s = getDaySteps(day);
    return !!(s.terms && s.lab && s.drill && s.writing);
  }

  function recordTermReview(id, quality) {
    const cur = state.termProgress[id] || { status: "new", hits: 0, misses: 0 };
    if (quality === "again") {
      cur.misses += 1; cur.status = "weak";
      const obj = (window.ChemApp.TERMS || []).find(t => t.id === id);
      if (obj) logMistake("term:" + id, "Key Concept", obj.term, obj.topic, "Periodic Table Lookup Error");
    } else if (quality === "hard") {
      cur.hits += 1; cur.status = "learning";
    } else {
      cur.hits += 1; cur.status = "mastered";
      resolveMistake("term:" + id);
    }
    state.termProgress[id] = cur;
    saveState();
  }

  function recordQuizAnswer(qObj, isCorrect, errorTag) {
    const cur = state.quizResults[qObj.id] || { correct: false, attempts: 0, lastErrorTag: "" };
    cur.attempts += 1;
    cur.correct = isCorrect;
    if (!isCorrect) {
      cur.lastErrorTag = errorTag || "Periodic Table Lookup Error";
      logMistake("mcq:" + qObj.id, "Chem MCQ", qObj.q.slice(0, 72) + "…", qObj.topic, cur.lastErrorTag);
    } else {
      resolveMistake("mcq:" + qObj.id);
    }
    state.quizResults[qObj.id] = cur;
    saveState();
  }

  function updateMistakeTag(mistakeId, newTag) {
    const item = state.mistakeLog.find(m => m.id === mistakeId);
    if (item) { item.errorTag = newTag; saveState(); }
  }

  function logMistake(id, source, title, topic, errorTag) {
    const idx = state.mistakeLog.findIndex(m => m.id === id);
    const entry = { id, source, title, topic: topic || "pt_subatomic", errorTag: errorTag || ERROR_TAGS[0], ts: Date.now(), resolved: false };
    if (idx >= 0) state.mistakeLog[idx] = Object.assign(state.mistakeLog[idx], entry, { resolved: false });
    else state.mistakeLog.unshift(entry);
    saveState();
  }

  function resolveMistake(id) {
    const item = state.mistakeLog.find(m => m.id === id);
    if (item) { item.resolved = true; saveState(); }
  }

  function getOverallReadiness() {
    const terms = window.ChemApp.TERMS || [];
    const mcqs = window.ChemApp.MCQS || [];
    const writing = window.ChemApp.WRITING || [];

    let tMast = 0, tLearn = 0;
    terms.forEach(t => {
      const p = state.termProgress[t.id];
      if (p && p.status === "mastered") tMast++;
      else if (p && p.status === "learning") tLearn++;
    });
    const qOk = mcqs.filter(q => state.quizResults[q.id] && state.quizResults[q.id].correct).length;
    const wOk = writing.filter(w => {
      const d = state.writingDrafts[w.id];
      return d && d.max && (d.score / d.max) >= 0.75;
    }).length;

    const tS = terms.length ? (tMast + tLearn * 0.5) / terms.length : 0;
    const qS = mcqs.length ? qOk / mcqs.length : 0;
    const wS = writing.length ? wOk / writing.length : 0;
    const pct = Math.round((qS * 0.40 + tS * 0.35 + wS * 0.25) * 100);

    return {
      pct,
      termMastered: tMast, termTotal: terms.length,
      mcqCorrect: qOk, mcqTotal: mcqs.length,
      writingDone: wOk, writingTotal: writing.length,
      unresolvedMistakes: state.mistakeLog.filter(m => !m.resolved).length
    };
  }

  function getTopicBreakdown() {
    const topics = window.ChemApp.TOPICS || [];
    const terms = window.ChemApp.TERMS || [];
    const mcqs = window.ChemApp.MCQS || [];
    return topics.map(tp => {
      const tList = terms.filter(t => t.topic === tp.key);
      const qList = mcqs.filter(q => q.topic === tp.key);
      let hits = 0;
      tList.forEach(t => {
        const p = state.termProgress[t.id];
        if (p && p.status === "mastered") hits += 1;
        else if (p && p.status === "learning") hits += 0.5;
      });
      qList.forEach(q => { if (state.quizResults[q.id] && state.quizResults[q.id].correct) hits += 1; });
      const total = tList.length + qList.length;
      const pct = total ? Math.round((hits / total) * 100) : 0;
      return Object.assign({}, tp, { pct, hits: Math.round(hits), total });
    });
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "atomforge-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importJSON(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON");
    state = Object.assign(createDefaultState(), parsed);
    saveState();
  }

  function resetProgress() { state = createDefaultState(); saveState(); }

  function generateParentReportText() {
    const r = getOverallReadiness();
    const breakdown = getTopicBreakdown();
    const open = state.mistakeLog.filter(m => !m.resolved);
    const tagCounts = {};
    open.forEach(m => { tagCounts[m.errorTag] = (tagCounts[m.errorTag] || 0) + 1; });
    const doneDays = (window.ChemApp.SYLLABUS || []).filter(d => isDayComplete(d.day)).map(d => "Day " + d.day);

    let lines = [
      "=== AtomForge · Year 8 Chemistry Revision Summary ===",
      "Date: " + new Date().toISOString().slice(0, 10) + " | Study Streak: " + state.streakDays + " day(s)",
      "Overall Chemistry Readiness: " + r.pct + "%",
      "• Key Concepts Mastered: " + r.termMastered + " / " + r.termTotal,
      "• Precision MCQs Correct: " + r.mcqCorrect + " / " + r.mcqTotal,
      "• Structured Explanations Completed (≥75%): " + r.writingDone + " / " + r.writingTotal,
      "• Periodic Table Speed Score: " + (state.ptChallengeScore || 0) + " correct",
      "• Completed Days: " + (doneDays.length ? doneDays.join(", ") : "In progress (Day " + state.activeDay + ")"),
      "",
      "--- Topic-by-Topic Mastery ---"
    ];
    breakdown.forEach(b => lines.push("• [" + b.unit + "] " + b.label + ": " + b.pct + "% (" + b.hits + "/" + b.total + ")"));
    lines.push("");
    lines.push("--- Active Error Diagnosis (" + open.length + " open items) ---");
    if (!open.length) lines.push("• Zero unresolved errors — Periodic Table & Reactions mastered!");
    else {
      Object.keys(tagCounts).forEach(k => lines.push("• " + k + ": " + tagCounts[k]));
      lines.push("Next items to review:");
      open.slice(0, 5).forEach((m, i) => lines.push("  " + (i + 1) + ". [" + m.errorTag + "] " + m.title));
    }
    return lines.join("\n");
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB"; u.rate = 0.94;
      const gb = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("en-gb"));
      if (gb) u.voice = gb;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function toast(msg) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__chemToast);
    window.__chemToast = setTimeout(() => el.classList.remove("show"), 2600);
  }

  window.ChemApp.Store = {
    ERROR_TAGS, getState, saveState, setDayStep, getDaySteps, isDayComplete,
    recordTermReview, recordQuizAnswer, updateMistakeTag, logMistake, resolveMistake,
    getOverallReadiness, getTopicBreakdown, exportJSON, importJSON, resetProgress,
    generateParentReportText, speak, toast
  };
})();

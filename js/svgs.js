(function () {
  window.ChemApp = window.ChemApp || {};

  function renderBohrSVG(sym, shells, chargeText, label) {
    if (!shells) {
      return `
      <svg viewBox="0 0 240 220" aria-label="${sym} beyond first 20">
        <rect width="240" height="220" rx="12" fill="#F4F6FA" stroke="#D9E0EE"/>
        <text x="120" y="74" fill="#1A264B" font-family="Georgia,serif" font-size="38" font-weight="800" text-anchor="middle">${sym}</text>
        <text x="120" y="106" fill="#C86D2D" font-size="13" font-weight="700" text-anchor="middle">${chargeText || "Heavy Element"}</text>
        <text x="120" y="138" fill="#43506B" font-size="11" text-anchor="middle">Beyond first 20 elements:</text>
        <text x="120" y="156" fill="#43506B" font-size="11" text-anchor="middle">Use GROUP &amp; PERIOD rules</text>
        <text x="120" y="174" fill="#1A264B" font-size="11" font-weight="700" text-anchor="middle">directly from the table!</text>
      </svg>`;
    }

    const cx = 120, cy = 112;
    const radii = [34, 54, 74, 92];
    let rings = "";
    let crosses = "";

    shells.forEach((count, sIdx) => {
      if (count === 0 && shells.length === 1) {
        rings += `<circle cx="${cx}" cy="${cy}" r="${radii[0]}" fill="none" stroke="#9BB4DE" stroke-width="1.8" stroke-dasharray="5 4"/>`;
        return;
      }
      const r = radii[sIdx] || 92;
      rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1A264B" stroke-width="1.8" opacity="0.72"/>`;

      // Place electrons cleanly at N, S, E, W (paired for >=5)
      const baseAngles = [-90, 90, 0, 180];
      for (let i = 0; i < count; i++) {
        let deg;
        if (sIdx === 0) {
          deg = i === 0 ? -90 : 90;
        } else if (count <= 4) {
          deg = baseAngles[i];
        } else {
          // Pair up nicely like Chemsheets 008
          const slot = i % 4;
          const isSecond = i >= 4;
          const offset = (count > 4 && i < count - 4) || isSecond ? (isSecond ? 7 : -7) : 0;
          deg = baseAngles[slot] + offset;
        }
        const rad = (deg * Math.PI) / 180;
        const ex = cx + r * Math.cos(rad);
        const ey = cy + r * Math.sin(rad);
        crosses += `<text x="${ex.toFixed(1)}" y="${(ey + 4).toFixed(1)}" fill="#C86D2D" font-size="13" font-weight="900" text-anchor="middle">×</text>`;
      }
    });

    const isIon = !!chargeText;
    const brackets = isIon ? `
      <path d="M 26 26 L 16 26 L 16 198 L 26 198" fill="none" stroke="#1A264B" stroke-width="2.6"/>
      <path d="M 206 26 L 216 26 L 216 198 L 206 198" fill="none" stroke="#1A264B" stroke-width="2.6"/>
      <text x="222" y="34" fill="#C86D2D" font-size="14" font-weight="800">${chargeText}</text>
    ` : "";

    return `
    <svg viewBox="0 0 245 224" aria-label="Bohr shell diagram for ${label}">
      <rect width="245" height="224" rx="12" fill="#FFFFFF" stroke="#D9E0EE"/>
      <text x="120" y="18" fill="#1A264B" font-size="11.5" font-weight="800" text-anchor="middle">${label}</text>
      ${rings}
      <circle cx="${cx}" cy="${cy}" r="16" fill="#1A264B"/>
      <text x="${cx}" y="${cy + 5}" fill="#FFFFFF" font-family="Georgia,serif" font-size="13" font-weight="800" text-anchor="middle">${sym}</text>
      ${crosses}
      ${brackets}
      <text x="120" y="216" fill="#0D7C9E" font-family="monospace" font-size="12" font-weight="800" text-anchor="middle">${isIon ? '[' + shells.join(',') + ']' + chargeText : shells.join(',')}</text>
    </svg>`;
  }

  function renderScaleSVG(sc) {
    const W = 540, H = 96;
    const x0 = 42, x1 = 498, yLine = 66;
    const span = sc.max - sc.min;
    const totalSteps = Math.round(span / sc.step);
    const majorCount = (sc.max - sc.min === 1) ? 1 : (Math.abs(sc.max - sc.min) <= 0.35 ? 3 : (Math.abs(sc.max - sc.min) === 10 ? 1 : 3));
    const majorInterval = span / majorCount;
    const pxPerUnit = (x1 - x0) / span;

    let ticks = "";
    for (let i = 0; i <= totalSteps; i++) {
      const v = Number((sc.min + i * sc.step).toFixed(4));
      const x = x0 + (v - sc.min) * pxPerUnit;
      const isMajor = Math.abs((v - sc.min) / majorInterval - Math.round((v - sc.min) / majorInterval)) < 0.01;
      const h = isMajor ? 20 : 11;
      ticks += `<line x1="${x.toFixed(1)}" y1="${yLine}" x2="${x.toFixed(1)}" y2="${yLine - h}" stroke="#1A264B" stroke-width="${isMajor ? 2.2 : 1.3}"/>`;
      if (isMajor) {
        const lbl = Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)));
        ticks += `<text x="${x.toFixed(1)}" y="${yLine + 19}" fill="#1A264B" font-family="monospace" font-size="11.5" font-weight="700" text-anchor="middle">${lbl}</text>`;
      }
    }
    const ax = x0 + (sc.val - sc.min) * pxPerUnit;
    return `
    <svg viewBox="0 0 ${W} ${H}" aria-label="${sc.label}">
      <rect width="${W}" height="${H}" rx="10" fill="#FFFFFF" stroke="#D9E0EE"/>
      <line x1="${x0}" y1="${yLine}" x2="${x1}" y2="${yLine}" stroke="#1A264B" stroke-width="2.2"/>
      ${ticks}
      <!-- Downward Indicator Arrow -->
      <line x1="${ax.toFixed(1)}" y1="12" x2="${ax.toFixed(1)}" y2="38" stroke="#C86D2D" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="${ax.toFixed(1)},44 ${(ax-6).toFixed(1)},33 ${(ax+6).toFixed(1)},33" fill="#C86D2D"/>
    </svg>`;
  }

  function renderParticleChangeSVG(pdId) {
    const W = 580, H = 155;
    let left = "", right = "", key = "";
    if (pdId === "pd1") {
      key = "Red = O · White = H (H₂O molecules)";
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const x = 68 + c * 34, y = 48 + r * 30;
        left += `<circle cx="${x}" cy="${y}" r="10" fill="#C93B4E"/><circle cx="${x-8}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+8}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/>`;
      }
      const pts = [[380,46],[426,56],[472,44],[510,72],[392,90],[442,96],[490,108],[410,124],[462,126]];
      pts.forEach(([x,y]) => {
        right += `<circle cx="${x}" cy="${y}" r="10" fill="#C93B4E"/><circle cx="${x-8}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+8}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/>`;
      });
    } else if (pdId === "pd2") {
      key = "Pink = Na⁺ · White = Cl⁻ · Red/White = H₂O";
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const x = 46 + c * 22, y = 52 + r * 22;
        left += `<circle cx="${x}" cy="${y}" r="10" fill="${(r+c)%2===0?'#F4A5AE':'#FFFFFF'}" stroke="#1A264B" stroke-width="1.4"/>`;
      }
      [[156,56],[192,70],[168,100],[204,106]].forEach(([x,y]) => {
        left += `<circle cx="${x}" cy="${y}" r="9" fill="#C93B4E"/><circle cx="${x-7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#1A264B"/>`;
      });
      [[380,56,'p'],[422,62,'w'],[466,54,'c'],[508,68,'w'],[392,102,'w'],[436,104,'p'],[484,102,'c'],[460,128,'w']].forEach(([x,y,k]) => {
        if (k==='p') right += `<circle cx="${x}" cy="${y}" r="10" fill="#F4A5AE" stroke="#1A264B"/>`;
        else if (k==='c') right += `<circle cx="${x}" cy="${y}" r="10" fill="#FFFFFF" stroke="#1A264B"/>`;
        else right += `<circle cx="${x}" cy="${y}" r="9" fill="#C93B4E"/><circle cx="${x-7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#1A264B"/>`;
      });
    } else if (pdId === "pd3") {
      key = "Black = C · Red = O · White = H (CH₄ + 2O₂ → CO₂ + 2H₂O)";
      // CH4 + O2
      [[75,60],[165,102]].forEach(([x,y]) => {
        left += `<circle cx="${x}" cy="${y}" r="10" fill="#161E31"/><circle cx="${x-10}" cy="${y-6}" r="4.5" fill="#FFF" stroke="#161E31"/><circle cx="${x+10}" cy="${y-6}" r="4.5" fill="#FFF" stroke="#161E31"/><circle cx="${x-10}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#161E31"/><circle cx="${x+10}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#161E31"/>`;
      });
      [[155,48],[78,112],[196,64]].forEach(([x,y]) => {
        left += `<circle cx="${x-7}" cy="${y}" r="8.5" fill="#C93B4E"/><circle cx="${x+7}" cy="${y}" r="8.5" fill="#C93B4E"/>`;
      });
      // CO2 + H2O
      [[405,60],[490,104]].forEach(([x,y]) => {
        right += `<circle cx="${x-14}" cy="${y}" r="8.5" fill="#C93B4E"/><circle cx="${x}" cy="${y}" r="9.5" fill="#161E31"/><circle cx="${x+14}" cy="${y}" r="8.5" fill="#C93B4E"/>`;
      });
      [[495,54],[400,112],[450,86]].forEach(([x,y]) => {
        right += `<circle cx="${x}" cy="${y}" r="8.5" fill="#C93B4E"/><circle cx="${x-7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#161E31"/><circle cx="${x+7}" cy="${y+6}" r="4.5" fill="#FFF" stroke="#161E31"/>`;
      });
    } else if (pdId === "pd4") {
      key = "Red pairs = O₂ molecules (Liquid → Gas)";
      [[104,70],[126,64],[116,90],[142,84],[128,108]].forEach(([x,y]) => {
        left += `<circle cx="${x-6}" cy="${y}" r="8" fill="#C93B4E" stroke="#741B27"/><circle cx="${x+6}" cy="${y}" r="8" fill="#C93B4E" stroke="#741B27"/>`;
      });
      [[380,44],[495,52],[430,84],[515,112],[392,122]].forEach(([x,y]) => {
        right += `<circle cx="${x-6}" cy="${y}" r="8" fill="#C93B4E" stroke="#741B27"/><circle cx="${x+6}" cy="${y}" r="8" fill="#C93B4E" stroke="#741B27"/>`;
      });
    } else if (pdId === "pd5") {
      key = "Red = O₂ · Cyan = N₂ (Mixed Air → Separated Liquids)";
      [[64,50,'r'],[126,48,'c'],[186,62,'r'],[84,104,'c'],[150,110,'r'],[204,108,'c']].forEach(([x,y,col]) => {
        const c = col==='r'?'#C93B4E':'#38BDF8';
        left += `<circle cx="${x-6}" cy="${y}" r="8" fill="${c}" stroke="#1A264B"/><circle cx="${x+6}" cy="${y}" r="8" fill="${c}" stroke="#1A264B"/>`;
      });
      [[388,68],[408,86],[394,102]].forEach(([x,y]) => {
        right += `<circle cx="${x-6}" cy="${y}" r="8" fill="#C93B4E" stroke="#1A264B"/><circle cx="${x+6}" cy="${y}" r="8" fill="#C93B4E" stroke="#1A264B"/>`;
      });
      [[488,68],[508,86],[494,102]].forEach(([x,y]) => {
        right += `<circle cx="${x-6}" cy="${y}" r="8" fill="#38BDF8" stroke="#1A264B"/><circle cx="${x+6}" cy="${y}" r="8" fill="#38BDF8" stroke="#1A264B"/>`;
      });
    } else {
      key = "Cyan = N · White = H (N₂ + 3H₂ → 2NH₃ Ammonia)";
      [[84,60],[162,102]].forEach(([x,y]) => {
        left += `<circle cx="${x-8}" cy="${y}" r="9.5" fill="#38BDF8" stroke="#1A264B"/><circle cx="${x+8}" cy="${y}" r="9.5" fill="#38BDF8" stroke="#1A264B"/>`;
      });
      [[154,48],[66,108],[198,66],[122,120]].forEach(([x,y]) => {
        left += `<circle cx="${x-4.5}" cy="${y}" r="5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+4.5}" cy="${y}" r="5" fill="#FFF" stroke="#1A264B"/>`;
      });
      [[392,56],[492,58],[442,104],[512,116]].forEach(([x,y]) => {
        right += `<circle cx="${x}" cy="${y}" r="10" fill="#38BDF8" stroke="#1A264B"/><circle cx="${x-10}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/><circle cx="${x+10}" cy="${y+7}" r="5" fill="#FFF" stroke="#1A264B"/><circle cx="${x}" cy="${y-11}" r="5" fill="#FFF" stroke="#1A264B"/>`;
      });
    }

    return `
    <svg viewBox="0 0 ${W} ${H}" aria-label="Particle Diagram">
      <rect width="${W}" height="${H}" rx="12" fill="#FFFFFF" stroke="#D9E0EE"/>
      <text x="${W/2}" y="20" fill="#43506B" font-size="11" font-weight="700" text-anchor="middle">${key}</text>
      <rect x="18" y="28" width="224" height="114" rx="10" fill="#F4F6FA"/>
      <rect x="338" y="28" width="224" height="114" rx="10" fill="#F4F6FA"/>
      <line x1="256" y1="85" x2="314" y2="85" stroke="#1A264B" stroke-width="4" stroke-linecap="round"/>
      <polygon points="324,85 310,77 310,93" fill="#1A264B"/>
      ${left}
      ${right}
    </svg>`;
  }

  window.ChemApp.SVGs = { renderBohrSVG, renderScaleSVG, renderParticleChangeSVG };
})();

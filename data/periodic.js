window.ChemApp = window.ChemApp || {};
window.ChemApp.ELEMENTS = [
  {
    "z": 1,
    "a": 1,
    "sym": "H",
    "name": "Hydrogen",
    "period": 1,
    "col": 1,
    "group": "1 (Non-metal)",
    "kind": "nonmetal",
    "shells": [
      1
    ],
    "ionCharge": 1,
    "ionSym": "H⁺",
    "ionShells": [
      0
    ],
    "note": "Unique! Only atom with 0 neutrons in ¹H; forms H⁺ with [0]⁺ empty shell."
  },
  {
    "z": 2,
    "a": 4,
    "sym": "He",
    "name": "Helium",
    "period": 1,
    "col": 8,
    "group": "0",
    "kind": "noble",
    "shells": [
      2
    ],
    "ionCharge": 0,
    "ionSym": "Unreactive",
    "ionShells": [
      2
    ],
    "note": "Full outer shell (2 electrons in shell 1) → stable and does not form compounds!"
  },
  {
    "z": 3,
    "a": 7,
    "sym": "Li",
    "name": "Lithium",
    "period": 2,
    "col": 1,
    "group": "1",
    "kind": "metal",
    "shells": [
      2,
      1
    ],
    "ionCharge": 1,
    "ionSym": "Li⁺",
    "ionShells": [
      2
    ],
    "note": "Group 1 metal → loses 1 outer electron → Li⁺ [2]⁺ (matches He)."
  },
  {
    "z": 4,
    "a": 9,
    "sym": "Be",
    "name": "Beryllium",
    "period": 2,
    "col": 2,
    "group": "2",
    "kind": "metal",
    "shells": [
      2,
      2
    ],
    "ionCharge": 2,
    "ionSym": "Be²⁺",
    "ionShells": [
      2
    ],
    "note": "Group 2 metal → loses 2 outer electrons → Be²⁺ [2]²⁺ (matches He)."
  },
  {
    "z": 5,
    "a": 11,
    "sym": "B",
    "name": "Boron",
    "period": 2,
    "col": 3,
    "group": "3",
    "kind": "nonmetal",
    "shells": [
      2,
      3
    ],
    "ionCharge": 3,
    "ionSym": "B³⁺",
    "ionShells": [
      2
    ],
    "note": "Sits on the metal/non-metal staircase border; 3 outer electrons."
  },
  {
    "z": 6,
    "a": 12,
    "sym": "C",
    "name": "Carbon",
    "period": 2,
    "col": 4,
    "group": "4",
    "kind": "nonmetal",
    "shells": [
      2,
      4
    ],
    "ionCharge": 0,
    "ionSym": "Shares e⁻",
    "ionShells": [
      2,
      4
    ],
    "note": "All carbon atoms have 6 protons; Carbon-14 is a famous isotope with 8 neutrons."
  },
  {
    "z": 7,
    "a": 14,
    "sym": "N",
    "name": "Nitrogen",
    "period": 2,
    "col": 5,
    "group": "5",
    "kind": "nonmetal",
    "shells": [
      2,
      5
    ],
    "ionCharge": -3,
    "ionSym": "N³⁻",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 5 non-metal → charge = 5 − 8 = −3 → Nitride ion N³⁻ [2,8]³⁻ (10 electrons)."
  },
  {
    "z": 8,
    "a": 16,
    "sym": "O",
    "name": "Oxygen",
    "period": 2,
    "col": 6,
    "group": "6",
    "kind": "nonmetal",
    "shells": [
      2,
      6
    ],
    "ionCharge": -2,
    "ionSym": "O²⁻",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 6 non-metal → charge = 6 − 8 = −2 → Oxide ion O²⁻ [2,8]²⁻ (10 electrons)."
  },
  {
    "z": 9,
    "a": 19,
    "sym": "F",
    "name": "Fluorine",
    "period": 2,
    "col": 7,
    "group": "7",
    "kind": "nonmetal",
    "shells": [
      2,
      7
    ],
    "ionCharge": -1,
    "ionSym": "F⁻",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 7 non-metal → gains 1 electron → Fluoride ion F⁻ [2,8]⁻ (matches Ne)."
  },
  {
    "z": 10,
    "a": 20,
    "sym": "Ne",
    "name": "Neon",
    "period": 2,
    "col": 8,
    "group": "0",
    "kind": "noble",
    "shells": [
      2,
      8
    ],
    "ionCharge": 0,
    "ionSym": "Unreactive",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 0 noble gas: full outer shell (2,8) → unreactive. O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ all copy Ne!"
  },
  {
    "z": 11,
    "a": 23,
    "sym": "Na",
    "name": "Sodium",
    "period": 3,
    "col": 1,
    "group": "1",
    "kind": "metal",
    "shells": [
      2,
      8,
      1
    ],
    "ionCharge": 1,
    "ionSym": "Na⁺",
    "ionShells": [
      2,
      8
    ],
    "note": "Period 3 (3 shells), Group 1 (1 outer e⁻) → loses 1 e⁻ → Na⁺ [2,8]⁺ (10 e⁻)."
  },
  {
    "z": 12,
    "a": 24,
    "sym": "Mg",
    "name": "Magnesium",
    "period": 3,
    "col": 2,
    "group": "2",
    "kind": "metal",
    "shells": [
      2,
      8,
      2
    ],
    "ionCharge": 2,
    "ionSym": "Mg²⁺",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 2 metal → Mg²⁺ [2,8]²⁺. Three isotopes (²⁴Mg, ²⁵Mg, ²⁶Mg) give Ar = 24.31."
  },
  {
    "z": 13,
    "a": 27,
    "sym": "Al",
    "name": "Aluminium",
    "period": 3,
    "col": 3,
    "group": "3",
    "kind": "metal",
    "shells": [
      2,
      8,
      3
    ],
    "ionCharge": 3,
    "ionSym": "Al³⁺",
    "ionShells": [
      2,
      8
    ],
    "note": "Group 3 metal → loses 3 outer e⁻ → Al³⁺ [2,8]³⁺ (10 e⁻). Forms Al₂O₃ & Al₂Te₃."
  },
  {
    "z": 14,
    "a": 28,
    "sym": "Si",
    "name": "Silicon",
    "period": 3,
    "col": 4,
    "group": "4",
    "kind": "nonmetal",
    "shells": [
      2,
      8,
      4
    ],
    "ionCharge": 0,
    "ionSym": "Shares e⁻",
    "ionShells": [
      2,
      8,
      4
    ],
    "note": "Period 3, Group 4; forms silicon dioxide (SiO₂)."
  },
  {
    "z": 15,
    "a": 31,
    "sym": "P",
    "name": "Phosphorus",
    "period": 3,
    "col": 5,
    "group": "5",
    "kind": "nonmetal",
    "shells": [
      2,
      8,
      5
    ],
    "ionCharge": -3,
    "ionSym": "P³⁻",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "Group 5 non-metal (15 p, 16 n, 15 e) → Phosphide ion P³⁻ [2,8,8]³⁻ (charge 5 − 8 = −3)."
  },
  {
    "z": 16,
    "a": 32,
    "sym": "S",
    "name": "Sulfur",
    "period": 3,
    "col": 6,
    "group": "6",
    "kind": "nonmetal",
    "shells": [
      2,
      8,
      6
    ],
    "ionCharge": -2,
    "ionSym": "S²⁻",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "Group 6 non-metal → gains 2 e⁻ → Sulfide ion S²⁻ [2,8,8]²⁻ (18 e⁻). Forms Na₂S."
  },
  {
    "z": 17,
    "a": 35.5,
    "sym": "Cl",
    "name": "Chlorine",
    "period": 3,
    "col": 7,
    "group": "7",
    "kind": "nonmetal",
    "shells": [
      2,
      8,
      7
    ],
    "ionCharge": -1,
    "ionSym": "Cl⁻",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "75% ³⁵Cl (18 n) + 25% ³⁷Cl (20 n) → Ar = 35.5! Group 7 → Chloride ion Cl⁻ [2,8,8]⁻."
  },
  {
    "z": 18,
    "a": 40,
    "sym": "Ar",
    "name": "Argon",
    "period": 3,
    "col": 8,
    "group": "0",
    "kind": "noble",
    "shells": [
      2,
      8,
      8
    ],
    "ionCharge": 0,
    "ionSym": "Unreactive",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "Group 0 noble gas: full outer shell (2,8,8) → unreactive. S²⁻, Cl⁻, K⁺, Ca²⁺ all match Ar!"
  },
  {
    "z": 19,
    "a": 39,
    "sym": "K",
    "name": "Potassium",
    "period": 4,
    "col": 1,
    "group": "1",
    "kind": "metal",
    "shells": [
      2,
      8,
      8,
      1
    ],
    "ionCharge": 1,
    "ionSym": "K⁺",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "Period 4 (4 shells), Group 1 → loses 1 e⁻ → K⁺ [2,8,8]⁺ (18 e⁻). Pale lilac flame!"
  },
  {
    "z": 20,
    "a": 40,
    "sym": "Ca",
    "name": "Calcium",
    "period": 4,
    "col": 2,
    "group": "2",
    "kind": "metal",
    "shells": [
      2,
      8,
      8,
      2
    ],
    "ionCharge": 2,
    "ionSym": "Ca²⁺",
    "ionShells": [
      2,
      8,
      8
    ],
    "note": "Period 4, Group 2 → loses 2 e⁻ → Ca²⁺ [2,8,8]²⁺ (18 e⁻). Forms CaBr₂ & CaCO₃."
  },
  {
    "z": 31,
    "a": 70,
    "sym": "Ga",
    "name": "Gallium",
    "period": 4,
    "col": 3,
    "group": "3",
    "kind": "metal",
    "shells": null,
    "ionCharge": 3,
    "ionSym": "Ga³⁺",
    "ionShells": null,
    "note": "Beyond first 20! Because Ga is in Group 3 (metal), you instantly deduce its ion charge is 3+!"
  },
  {
    "z": 35,
    "a": 80,
    "sym": "Br",
    "name": "Bromine",
    "period": 4,
    "col": 7,
    "group": "7",
    "kind": "nonmetal",
    "shells": null,
    "ionCharge": -1,
    "ionSym": "Br⁻",
    "ionShells": null,
    "note": "Beyond first 20! Group 7 non-metal → charge = 7 − 8 = −1 (Bromide Br⁻). Forms CaBr₂."
  },
  {
    "z": 36,
    "a": 84,
    "sym": "Kr",
    "name": "Krypton",
    "period": 4,
    "col": 8,
    "group": "0",
    "kind": "noble",
    "shells": null,
    "ionCharge": 0,
    "ionSym": "Unreactive",
    "ionShells": null,
    "note": "RST Q15 exam target: Krypton has Z = 36, so isotope Kr-89 has 89 − 36 = 53 neutrons!"
  },
  {
    "z": 37,
    "a": 85,
    "sym": "Rb",
    "name": "Rubidium",
    "period": 5,
    "col": 1,
    "group": "1",
    "kind": "metal",
    "shells": null,
    "ionCharge": 1,
    "ionSym": "Rb⁺",
    "ionShells": null,
    "note": "Beyond first 20! Group 1 metal → ion is Rb⁺ (1+). Forms Rubidium Oxide (Rb₂O)."
  },
  {
    "z": 38,
    "a": 88,
    "sym": "Sr",
    "name": "Strontium",
    "period": 5,
    "col": 2,
    "group": "2",
    "kind": "metal",
    "shells": null,
    "ionCharge": 2,
    "ionSym": "Sr²⁺",
    "ionShells": null,
    "note": "Beyond first 20! Group 2 metal → ion is Sr²⁺ (2+). With N³⁻ forms Strontium Nitride (Sr₃N₂)."
  },
  {
    "z": 52,
    "a": 128,
    "sym": "Te",
    "name": "Tellurium",
    "period": 5,
    "col": 6,
    "group": "6",
    "kind": "nonmetal",
    "shells": null,
    "ionCharge": -2,
    "ionSym": "Te²⁻",
    "ionShells": null,
    "note": "Beyond first 20! Group 6 non-metal → charge = 6 − 8 = −2 (Telluride Te²⁻). Forms Al₂Te₃."
  },
  {
    "z": 53,
    "a": 127,
    "sym": "I",
    "name": "Iodine",
    "period": 5,
    "col": 7,
    "group": "7",
    "kind": "nonmetal",
    "shells": null,
    "ionCharge": -1,
    "ionSym": "I⁻",
    "ionShells": null,
    "note": "Beyond first 20! Group 7 non-metal → Iodide ion I⁻ (53 p, 74 n, 54 e). Purple vapour when heated!"
  },
  {
    "z": 55,
    "a": 133,
    "sym": "Cs",
    "name": "Caesium",
    "period": 6,
    "col": 1,
    "group": "1",
    "kind": "metal",
    "shells": null,
    "ionCharge": 1,
    "ionSym": "Cs⁺",
    "ionShells": null,
    "note": "RST Q20 exam target: Group 1 metal → 1 outer electron → Caesium ion charge is 1+!"
  },
  {
    "z": 56,
    "a": 137,
    "sym": "Ba",
    "name": "Barium",
    "period": 6,
    "col": 2,
    "group": "2",
    "kind": "metal",
    "shells": null,
    "ionCharge": 2,
    "ionSym": "Ba²⁺",
    "ionShells": null,
    "note": "Group 2 metal → Ba²⁺ (2+). Appears in Word Equations: Ba(NO₃)₂ → BaSO₄ (white precipitate)."
  }
];
window.ChemApp.HEAVY = [
  {
    "z": 26,
    "a": 56,
    "sym": "Fe",
    "name": "Iron",
    "ionSym": "Fe²⁺",
    "note": "Chemsheets 008 Q21: 26 p, 30 n, 24 e → Fe²⁺ (lost 2 electrons)."
  },
  {
    "z": 82,
    "a": 208,
    "sym": "Pb",
    "name": "Lead",
    "ionSym": "Pb atom",
    "note": "Chemsheets 008 Q22: 82 p, 126 n, 82 e → neutral Pb atom."
  },
  {
    "z": 92,
    "a": 235,
    "sym": "U",
    "name": "Uranium-235",
    "ionSym": "²³⁵U vs ²³⁸U",
    "note": "Chemsheets 002: ²³⁵U has 92 p & 143 n; ²³⁸U has 92 p & 146 n (isotopes!)."
  }
];
window.ChemApp.LABS = {
  "particleRows": [
    {
      "id": 1,
      "sym": "¹⁶O²⁻",
      "kind": "ion",
      "z": 8,
      "a": 16,
      "p": 8,
      "n": 8,
      "e": 10,
      "cfg": "[2,8]2-"
    },
    {
      "id": 2,
      "sym": "³¹P",
      "kind": "atom",
      "z": 15,
      "a": 31,
      "p": 15,
      "n": 16,
      "e": 15,
      "cfg": "2,8,5"
    },
    {
      "id": 3,
      "sym": "²⁷Al³⁺",
      "kind": "ion",
      "z": 13,
      "a": 27,
      "p": 13,
      "n": 14,
      "e": 10,
      "cfg": "[2,8]3+"
    },
    {
      "id": 4,
      "sym": "³²S²⁻",
      "kind": "ion",
      "z": 16,
      "a": 32,
      "p": 16,
      "n": 16,
      "e": 18,
      "cfg": "[2,8,8]2-"
    },
    {
      "id": 5,
      "sym": "²⁴Mg²⁺",
      "kind": "ion",
      "z": 12,
      "a": 24,
      "p": 12,
      "n": 12,
      "e": 10,
      "cfg": "[2,8]2+"
    },
    {
      "id": 6,
      "sym": "³⁷Cl⁻",
      "kind": "ion",
      "z": 17,
      "a": 37,
      "p": 17,
      "n": 20,
      "e": 18,
      "cfg": "[2,8,8]-"
    },
    {
      "id": 7,
      "sym": "⁴⁰Ca²⁺",
      "kind": "ion",
      "z": 20,
      "a": 40,
      "p": 20,
      "n": 20,
      "e": 18,
      "cfg": "[2,8,8]2+"
    },
    {
      "id": 8,
      "sym": "¹⁴N³⁻",
      "kind": "ion",
      "z": 7,
      "a": 14,
      "p": 7,
      "n": 7,
      "e": 10,
      "cfg": "[2,8]3-"
    },
    {
      "id": 9,
      "sym": "⁵⁶Fe²⁺",
      "kind": "ion",
      "z": 26,
      "a": 56,
      "p": 26,
      "n": 30,
      "e": 24,
      "cfg": "N/A"
    },
    {
      "id": 10,
      "sym": "⁸⁹Kr",
      "kind": "atom",
      "z": 36,
      "a": 89,
      "p": 36,
      "n": 53,
      "e": 36,
      "cfg": "N/A"
    }
  ],
  "particleDiagrams": [
    {
      "id": "pd1",
      "title": "1. Ice Melting to Liquid Water (H₂O)",
      "type": "Physical",
      "desc": "Ordered lattice of H₂O molecules becomes randomly arranged liquid H₂O.",
      "why": "Physical change — the H₂O particles themselves do NOT change; only their arrangement changes."
    },
    {
      "id": "pd2",
      "title": "2. Sodium Chloride Dissolving in Water",
      "type": "Physical",
      "desc": "Regular NaCl ionic lattice separates and mixes evenly among H₂O molecules.",
      "why": "Physical change — NO new substances are formed; the Na⁺, Cl⁻ and H₂O particles are simply mixed together."
    },
    {
      "id": "pd3",
      "title": "3. Methane (CH₄) Burning in Oxygen (O₂)",
      "type": "Chemical",
      "desc": "CH₄ and O₂ molecules break bonds and rearrange into CO₂ and H₂O molecules.",
      "why": "Chemical reaction — NEW particles (products CO₂ and H₂O) are formed!"
    },
    {
      "id": "pd4",
      "title": "4. Liquid Oxygen Boiling to Gas (O₂)",
      "type": "Physical",
      "desc": "Closely packed O₂ molecules move far apart as gaseous O₂.",
      "why": "Physical change — every particle is still an O₂ molecule; they just move further apart."
    },
    {
      "id": "pd5",
      "title": "5. Separating Air into Liquid O₂ & Liquid N₂",
      "type": "Physical",
      "desc": "Mixed gaseous O₂ and N₂ molecules condense into separate clusters of O₂ and N₂.",
      "why": "Physical change — particles are only separated from each other; no bonds broken or new substances made."
    },
    {
      "id": "pd6",
      "title": "6. Nitrogen (N₂) + Hydrogen (H₂) → Ammonia (NH₃)",
      "type": "Chemical",
      "desc": "Diatomic N₂ and H₂ molecules rearrange into NH₃ (ammonia) molecules.",
      "why": "Chemical reaction — atoms rearrange to form completely NEW compound particles (NH₃)!"
    }
  ],
  "observations": [
    {
      "name": "Burning Magnesium (Mg + O₂ → MgO)",
      "start": "Shiny silver strip of magnesium (in colourless oxygen gas)",
      "obs": "Burns with a bright white flame",
      "end": "Fine white powder (magnesium oxide)"
    },
    {
      "name": "Zinc + Copper Sulfate (Zn + CuSO₄ → ZnSO₄ + Cu)",
      "start": "Shiny grey metal strip + clear blue solution",
      "obs": "Blue colour of solution fades; dark solid coats the metal",
      "end": "Dull dark/black-brown solid (copper) + clear colourless solution"
    },
    {
      "name": "Sodium Iodide + Silver Nitrate (NaI + AgNO₃)",
      "start": "Two clear, colourless solutions",
      "obs": "Solutions mix and instantly turn cloudy yellow",
      "end": "Thick yellow precipitate (solid silver iodide) suspended in colourless solution"
    },
    {
      "name": "Sulfuric Acid + Glucose (Sugar)",
      "start": "Clear colourless liquid poured onto white/colourless powder",
      "obs": "Mixture darkens, gets hot, steam/colourless vapour given off",
      "end": "Tall dark black porous solid (carbon) rises out of the beaker"
    },
    {
      "name": "Thermal Decomposition of Copper Carbonate (CuCO₃ → CuO + CO₂)",
      "start": "Dull green powder heated in a boiling tube",
      "obs": "Green powder turns black and moves around as a colourless gas is released",
      "end": "Dull black powder (copper oxide) + colourless CO₂ gas (turns limewater cloudy)"
    },
    {
      "name": "Magnesium + Hydrochloric Acid (Mg + 2HCl → MgCl₂ + H₂)",
      "start": "Shiny silver strip of metal + clear colourless acid solution",
      "obs": "Rapid effervescence (fizzing/bubbles); metal shrinks and disappears; tube warms up",
      "end": "Clear colourless solution remains (plus colourless H₂ gas: squeaky pop with lit splint)"
    }
  ],
  "namingPairs": [
    {
      "formula": "NH₃",
      "name": "ammonia"
    },
    {
      "formula": "CH₄",
      "name": "methane"
    },
    {
      "formula": "HCl",
      "name": "hydrochloric acid"
    },
    {
      "formula": "H₂SO₄",
      "name": "sulfuric acid"
    },
    {
      "formula": "HNO₃",
      "name": "nitric acid"
    },
    {
      "formula": "NaOH",
      "name": "sodium hydroxide"
    },
    {
      "formula": "KOH",
      "name": "potassium hydroxide"
    },
    {
      "formula": "NaCl",
      "name": "sodium chloride"
    },
    {
      "formula": "Na₂CO₃",
      "name": "sodium carbonate"
    },
    {
      "formula": "NaHCO₃",
      "name": "sodium hydrogencarbonate"
    },
    {
      "formula": "KNO₃",
      "name": "potassium nitrate"
    },
    {
      "formula": "K₂SO₄",
      "name": "potassium sulfate"
    },
    {
      "formula": "K₂S",
      "name": "potassium sulfide"
    },
    {
      "formula": "SiO₂",
      "name": "silicon dioxide"
    },
    {
      "formula": "SO₂",
      "name": "sulfur dioxide"
    },
    {
      "formula": "SO₃",
      "name": "sulfur trioxide"
    },
    {
      "formula": "Fe₂O₃",
      "name": "iron oxide"
    },
    {
      "formula": "PbO",
      "name": "lead oxide"
    },
    {
      "formula": "Ag₂CO₃",
      "name": "silver carbonate"
    },
    {
      "formula": "NH₄Cl",
      "name": "ammonium chloride"
    },
    {
      "formula": "O₂",
      "name": "oxygen"
    },
    {
      "formula": "H₂",
      "name": "hydrogen"
    },
    {
      "formula": "N₂",
      "name": "nitrogen"
    },
    {
      "formula": "Br₂",
      "name": "bromine"
    }
  ],
  "wordEqDrills": [
    {
      "eq": "2Mg + O₂ → 2MgO",
      "ans": "magnesium + oxygen → magnesium oxide",
      "hint": "Metal + oxygen → metal oxide"
    },
    {
      "eq": "2K + Br₂ → 2KBr",
      "ans": "potassium + bromine → potassium bromide",
      "hint": "Notice bromine changes ending to -ide!"
    },
    {
      "eq": "CuCO₃ → CuO + CO₂",
      "ans": "copper carbonate → copper oxide + carbon dioxide",
      "hint": "Thermal decomposition of a metal carbonate"
    },
    {
      "eq": "Zn + H₂SO₄ → ZnSO₄ + H₂",
      "ans": "zinc + sulfuric acid → zinc sulfate + hydrogen",
      "hint": "Metal + acid → salt + hydrogen"
    },
    {
      "eq": "Na₂CO₃ + H₂SO₄ → Na₂SO₄ + CO₂ + H₂O",
      "ans": "sodium carbonate + sulfuric acid → sodium sulfate + carbon dioxide + water",
      "hint": "Carbonate + acid → salt + CO₂ + water"
    },
    {
      "eq": "MgSO₄ + Ba(NO₃)₂ → BaSO₄ + Mg(NO₃)₂",
      "ans": "magnesium sulfate + barium nitrate → barium sulfate + magnesium nitrate",
      "hint": "Partners swap ions"
    },
    {
      "eq": "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
      "ans": "iron oxide + carbon monoxide → iron + carbon dioxide",
      "hint": "CO is carbon MONoxide, CO₂ is carbon DIoxide"
    },
    {
      "eq": "2Ag₂O → 4Ag + O₂",
      "ans": "silver oxide → silver + oxygen",
      "hint": "Corrected balanced symbol equation (4 Ag on both sides!)"
    },
    {
      "eq": "Ca + P → ?",
      "ans": "calcium + phosphorus → calcium phosphide",
      "hint": "Two elements only → non-metal ends in -ide"
    },
    {
      "eq": "Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃",
      "ans": "lead nitrate + potassium iodide → lead iodide + potassium nitrate",
      "hint": "Forms a bright yellow precipitate (PbI₂)"
    }
  ],
  "gasTests": [
    {
      "gas": "Oxygen (O₂)",
      "test": "Insert a GLOWING splint into the test tube",
      "result": "Glowing splint RELIGHTS",
      "context": "Used in respiration"
    },
    {
      "gas": "Hydrogen (H₂)",
      "test": "Hold a LIT (burning) splint at the mouth of the tube",
      "result": "Burns with a SQUEAKY POP",
      "context": "Produced by Mg + HCl"
    },
    {
      "gas": "Carbon dioxide (CO₂)",
      "test": "Bubble gas through LIMEWATER (calcium hydroxide solution)",
      "result": "Limewater turns MILKY / CLOUDY (white precipitate)",
      "context": "Produced by CaCO₃ + HCl & heating CuCO₃"
    },
    {
      "gas": "Chlorine (Cl₂)",
      "test": "Hold DAMP BLUE litmus paper in the gas",
      "result": "BLEACHES the damp litmus paper (turns WHITE)",
      "context": "Used in swimming pools to kill pathogens"
    },
    {
      "gas": "Ammonia (NH₃)",
      "test": "Hold DAMP RED litmus paper in the gas",
      "result": "Damp red litmus paper turns BLUE (alkaline gas)",
      "context": "Used in fertilisers (contains nitrogen)"
    }
  ],
  "massCases": [
    {
      "id": "m1",
      "eq": "Fe(s) + Cl₂(g) → FeCl₂(s)",
      "change": "Increases",
      "why": "Chlorine gas (Cl₂) from the surroundings reacts with the solid iron and joins the solid product (FeCl₂), so the measured solid mass increases—total mass of all reactants & products is still conserved!"
    },
    {
      "id": "m2",
      "eq": "CaCO₃(s) → CaO(s) + CO₂(g)",
      "change": "Decreases",
      "why": "Carbon dioxide gas (CO₂) escapes into the air from the open container, so the remaining solid appears to lose mass—even though total mass IS conserved!"
    },
    {
      "id": "m3",
      "eq": "Mg(s) + CuSO₄(aq) → MgSO₄(aq) + Cu(s)",
      "change": "Stays the same",
      "why": "No gas enters or leaves the beaker—all reactants and products stay in the container, so the measured mass stays constant!"
    }
  ],
  "scales": [
    {
      "id": "s1",
      "min": 4,
      "max": 5,
      "step": 0.1,
      "val": 4.3,
      "label": "Scale #1 (0.1 divisions)"
    },
    {
      "id": "s2",
      "min": 80,
      "max": 90,
      "step": 1,
      "val": 88,
      "label": "Scale #2 (1-unit divisions)"
    },
    {
      "id": "s3",
      "min": 0,
      "max": 0.3,
      "step": 0.01,
      "val": 0.27,
      "label": "Scale #4 (0.01 divisions)"
    },
    {
      "id": "s4",
      "min": 55,
      "max": 70,
      "step": 0.5,
      "val": 64.5,
      "label": "Scale #8 (0.5 divisions)"
    },
    {
      "id": "s5",
      "min": 1.4,
      "max": 1.7,
      "step": 0.02,
      "val": 1.44,
      "label": "Scale #15 (0.02 divisions)"
    },
    {
      "id": "s6",
      "min": -0.3,
      "max": 0,
      "step": 0.01,
      "val": -0.06,
      "label": "Scale #16 (Negative decimals!)"
    },
    {
      "id": "s7",
      "min": -3,
      "max": 0,
      "step": 0.2,
      "val": -2.6,
      "label": "Scale #17 (Negative 0.2 divisions!)"
    }
  ]
};

window.ChemApp = window.ChemApp || {};
window.ChemApp.MCQS = [
  {
    "id": "q01",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Using the Periodic Table, an atom of Potassium (³⁹₁₉K) contains how many protons, neutrons, and electrons?",
    "options": [
      "19 protons, 39 neutrons, 19 electrons",
      "19 protons, 20 neutrons, 19 electrons",
      "20 protons, 19 neutrons, 20 electrons",
      "39 protons, 19 neutrons, 19 electrons"
    ],
    "ans": 1,
    "exp": "Atomic number = 19 (protons = 19, neutral electrons = 19). Neutrons = Mass number − Atomic number = 39 − 19 = 20."
  },
  {
    "id": "q02",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Krypton has atomic number 36 on the Periodic Table. How many neutrons are in an atom of the isotope Krypton-89?",
    "options": [
      "36",
      "53",
      "89",
      "125"
    ],
    "ans": 1,
    "exp": "Exact RST Q15 check! Neutrons = Mass number (89) − Atomic number (36) = 53 neutrons."
  },
  {
    "id": "q03",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Compare the two uranium isotopes ²³⁵₉₂U and ²³⁸₉₂U. What do they have in common, and how do they differ?",
    "options": [
      "Same number of neutrons (92); different number of protons (143 vs 146).",
      "Same number of protons (92) and electrons (92); different number of neutrons (143 vs 146).",
      "Same mass number; different atomic number.",
      "One is a metal and the other is a noble gas."
    ],
    "ans": 1,
    "exp": "Isotopes of the same element ALWAYS have identical proton & electron counts (92) and different neutron counts (235−92=143 vs 238−92=146)."
  },
  {
    "id": "q04",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Which subatomic particle determines which element an atom is, and what happens if you change the number of electrons instead?",
    "options": [
      "Neutrons determine the element; changing electrons creates an isotope.",
      "Protons determine the element; changing electrons turns the atom into a charged ion.",
      "Electrons determine the element; changing protons makes a physical change.",
      "Mass number determines the element; changing electrons changes the nucleus."
    ],
    "ans": 1,
    "exp": "Syllabus Golden Rules: change protons → new element; change neutrons → isotope; change electrons → ion."
  },
  {
    "id": "q05",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Chlorine has two main isotopes: ³⁵Cl (75% abundance) and ³⁷Cl (25% abundance). Why is Chlorine's Relative Atomic Mass 35.5 rather than 36?",
    "options": [
      "Because ³⁵Cl is three times more abundant (75%) than ³⁷Cl (25%), pulling the weighted mean closer to 35: (35×0.75) + (37×0.25) = 35.5.",
      "Because chlorine atoms have half a neutron.",
      "Because electrons weigh 0.5 each.",
      "Because ³⁷Cl is more abundant than ³⁵Cl."
    ],
    "ans": 0,
    "exp": "Ar is a WEIGHTED mean! Only a 50/50 split would give 36; since 75% is ³⁵Cl, Ar = (35×75 + 37×25)/100 = 35.5."
  },
  {
    "id": "q06",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "Magnesium has 3 isotopes: 23.99 (78.70%), 24.99 (10.13%), and 25.98 (11.17%). Which calculation correctly gives its Relative Atomic Mass (Ar)?",
    "options": [
      "(23.99 + 24.99 + 25.98) ÷ 3 = 24.99",
      "(23.99 × 0.7870) + (24.99 × 0.1013) + (25.98 × 0.1117) = 24.31",
      "(23.99 × 78.70) + (24.99 × 10.13) + (25.98 × 11.17) = 2431",
      "25.98 − 23.99 = 1.99"
    ],
    "ans": 1,
    "exp": "Convert EVERY percentage to a decimal (or divide the whole sum by 100): 18.880 + 2.531 + 2.902 = 24.31!"
  },
  {
    "id": "q07",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "What are the relative mass and relative charge of an ELECTRON?",
    "options": [
      "Relative mass = 1; relative charge = +1",
      "Relative mass = 1; relative charge = 0",
      "Relative mass = negligible (1/1836 or ~0.0005); relative charge = −1",
      "Relative mass = 2; relative charge = −2"
    ],
    "ans": 2,
    "exp": "Proton: mass 1, charge +1 · Neutron: mass 1, charge 0 · Electron: mass negligible (~1/1836), charge −1."
  },
  {
    "id": "q08",
    "day": 1,
    "topic": "pt_subatomic",
    "q": "State TWO ways in which Rutherford's nuclear model of the atom differed from Thomson's 'plum pudding' model.",
    "options": [
      "Rutherford said atoms are solid indivisible spheres with no electrons.",
      "Rutherford placed mass and positive charge in a tiny central nucleus, with electrons orbiting around the nucleus.",
      "Rutherford placed protons in outer shells and electrons in the centre.",
      "Rutherford discovered neutrons inside water molecules."
    ],
    "ans": 1,
    "exp": "RST Q30 exact 2 points: (1) mass and positive charge concentrated in a central nucleus; (2) electrons orbit the nucleus."
  },
  {
    "id": "q09",
    "day": 2,
    "topic": "shells_ions",
    "q": "An unknown main-group element has electronic configuration 2,8,5. Where is it located on the Periodic Table, and which element is it?",
    "options": [
      "Period 5, Group 3 — Indium",
      "Period 3 (3 shells), Group 5 (5 outer electrons) — Phosphorus (Z = 15)",
      "Period 2, Group 8 — Neon",
      "Period 3, Group 3 — Aluminium"
    ],
    "ans": 1,
    "exp": "Count shells (3 numbers → Period 3), check last digit (5 → Group 5), total electrons = 2+8+5 = 15 → Phosphorus!"
  },
  {
    "id": "q10",
    "day": 2,
    "topic": "shells_ions",
    "q": "Caesium (Cs, Group 1), Strontium (Sr, Group 2), Gallium (Ga, Group 3), and Phosphorus (P, Group 5) are beyond or near the edge of the first 20 elements. What are their ion charges?",
    "options": [
      "Cs⁺, Sr²⁺, Ga³⁺, P³⁻",
      "Cs⁻, Sr²⁻, Ga³⁻, P⁵⁺",
      "Cs²⁺, Sr⁺, Ga²⁺, P²⁻",
      "All have charge 0"
    ],
    "ans": 0,
    "exp": "Metal ion charge = +Group (Cs 1+, Sr 2+, Ga 3+); Non-metal ion charge = Group − 8 (P: 5 − 8 = 3−)!"
  },
  {
    "id": "q11",
    "day": 2,
    "topic": "shells_ions",
    "q": "What is the exact electronic configuration of an Aluminium ion (²⁷₁₃Al³⁺) and a Nitride ion (¹⁴₇N³⁻)?",
    "options": [
      "Al³⁺ = [2,8,3]³⁺ and N³⁻ = [2,5]³⁻",
      "Al³⁺ = [2,8]³⁺ (10 e⁻) and N³⁻ = [2,8]³⁻ (10 e⁻) — both match Neon (2,8)!",
      "Al³⁺ = [2,8,6]³⁺ and N³⁻ = [2,2]³⁻",
      "Al³⁺ = [2,8,8]³⁺ and N³⁻ = [2,8,8]³⁻"
    ],
    "ans": 1,
    "exp": "Al (2,8,3) loses 3 outer electrons → [2,8]³⁺ (10 e⁻). N (2,5) gains 3 electrons → [2,8]³⁻ (10 e⁻). Note: Chemsheets 007 ANS had a typo on Al³⁺—[2,8]³⁺ is right!"
  },
  {
    "id": "q12",
    "day": 2,
    "topic": "shells_ions",
    "q": "Identify the particle that has 26 protons, 30 neutrons, and 24 electrons (use the Periodic Table: Fe has Z = 26).",
    "options": [
      "Fe atom",
      "Fe²⁺ ion",
      "Fe²⁻ ion",
      "Zn atom"
    ],
    "ans": 1,
    "exp": "26 protons identifies Iron (Fe). Since electrons (24) are 2 fewer than protons (26), charge = +26 − 24 = +2 → Fe²⁺!"
  },
  {
    "id": "q13",
    "day": 2,
    "topic": "shells_ions",
    "q": "Identify the particle that has 53 protons, 74 neutrons, and 54 electrons (Iodine has Z = 53).",
    "options": [
      "I⁺ ion",
      "I⁻ (iodide ion)",
      "Neutral I atom",
      "Xe atom"
    ],
    "ans": 1,
    "exp": "53 protons = Iodine (I). It has 1 extra electron (54 vs 53) → charge = 53 − 54 = −1 → I⁻!"
  },
  {
    "id": "q14",
    "day": 2,
    "topic": "shells_ions",
    "q": "Using Periodic Table ion charges (Al³⁺, O²⁻, Na⁺, S²⁻, Sr²⁺, N³⁻), what are the chemical formulae for Aluminium Oxide, Sodium Sulfide, and Strontium Nitride?",
    "options": [
      "AlO, NaS, SrN",
      "Al₂O₃, Na₂S, Sr₃N₂",
      "Al₃O₂, NaS₂, Sr₂N₃",
      "AlO₃, Na₂S₂, SrN₂"
    ],
    "ans": 1,
    "exp": "Exact RST Q29! Balance charges to zero: 2×(+3) + 3×(−2) = 0 → Al₂O₃; 2×(+1) + 1×(−2) = 0 → Na₂S; 3×(+2) + 2×(−3) = 0 → Sr₃N₂."
  },
  {
    "id": "q15",
    "day": 2,
    "topic": "shells_ions",
    "q": "Which ions are found in Rubidium Oxide (Rb = Group 1), Calcium Bromide (Br = Group 7), and Aluminium Telluride (Te = Group 6)?",
    "options": [
      "Rb⁺ & O²⁻ · Ca²⁺ & Br⁻ · Al³⁺ & Te²⁻",
      "Rb²⁺ & O⁻ · Ca⁺ & Br²⁻ · Al²⁺ & Te³⁻",
      "Rb⁻ & O²⁺ · Ca²⁻ & Br⁺ · Al³⁻ & Te²⁺",
      "All are neutral atoms"
    ],
    "ans": 0,
    "exp": "Exact RST Q21! Even for unfamiliar elements like Rubidium (Grp 1) and Tellurium (Grp 6), the Periodic Table instantly tells you Rb⁺ and Te²⁻ (6 − 8 = −2)."
  },
  {
    "id": "q16",
    "day": 2,
    "topic": "shells_ions",
    "q": "Why does Helium (atomic number 2) NOT react to form compounds?",
    "options": [
      "Because it has no protons.",
      "Because it has a stable electronic configuration with a full outer shell (2 electrons fill the first shell).",
      "Because it is a solid metal.",
      "Because it has 8 outer electrons."
    ],
    "ans": 1,
    "exp": "Shell 1 holds a maximum of 2 electrons, so Helium already has a full outer shell and does not need to lose, gain, or share electrons."
  },
  {
    "id": "q17",
    "day": 3,
    "topic": "phys_chem",
    "q": "Which list contains ONLY PHYSICAL changes?",
    "options": [
      "Melting salt, dissolving sugar in water, nail varnish drying, separating inks by chromatography",
      "Burning wax, toast burning, bananas ripening, respiration in cells",
      "Heating silver oxide to silver and oxygen, cooking a chicken, leaf rotting",
      "Photosynthesis, lighting a match, condensing steam"
    ],
    "ans": 0,
    "exp": "Changes of state, dissolving, drying (evaporation), and chromatography do NOT make new substances—all are physical changes!"
  },
  {
    "id": "q18",
    "day": 3,
    "topic": "phys_chem",
    "q": "On a particle diagram, how can you tell for certain that a CHEMICAL reaction has occurred rather than a physical change?",
    "options": [
      "The exact same molecules move further apart.",
      "The atoms have rearranged to form DIFFERENT (new) particles/molecules with new bonds.",
      "The molecules line up into neat rows.",
      "Two types of molecules are mixed together without breaking bonds."
    ],
    "ans": 1,
    "exp": "Physical change = same particles (only spacing/order changes). Chemical change = atoms rearrange into NEW particles!"
  },
  {
    "id": "q19",
    "day": 3,
    "topic": "phys_chem",
    "q": "When blue hydrated copper sulfate is heated gently, it turns into white anhydrous copper sulfate (and steam/water is released). What type of change is this?",
    "options": [
      "Physical change only",
      "Chemical change (bonds break releasing water and forming a new white substance, anhydrous copper sulfate)",
      "Nuclear fission",
      "Filtration"
    ],
    "ans": 1,
    "exp": "Heating hydrated copper sulfate chemically removes bonded water of crystallisation to form new products: anhydrous copper sulfate + water."
  },
  {
    "id": "q20",
    "day": 3,
    "topic": "phys_chem",
    "q": "According to the Year 8 Chemistry syllabus, what is WRONG with describing dilute hydrochloric acid as 'a clear liquid'?",
    "options": [
      "Hydrochloric acid is opaque white.",
      "'Clear' only means transparent (even blue copper sulfate is clear!)—you must describe HCl as a COLOURLESS solution (or clear, colourless solution).",
      "Hydrochloric acid is a shiny solid.",
      "'Clear' means it contains a precipitate."
    ],
    "ans": 1,
    "exp": "Exact syllabus rule: always write 'colourless solution' (not just 'clear solution')!"
  },
  {
    "id": "q21",
    "day": 3,
    "topic": "phys_chem",
    "q": "Which observation accurately describes mixing sodium iodide solution and silver nitrate solution?",
    "options": [
      "A bright white flame burns leaving a black powder.",
      "Two clear, colourless solutions mix and a thick YELLOW PRECIPITATE forms.",
      "A shiny grey strip dissolves with rapid effervescence.",
      "A purple vapour rises out of the beaker."
    ],
    "ans": 1,
    "exp": "From Describing Reactions ANS: two colourless solutions → yellow precipitate (solid silver iodide)."
  },
  {
    "id": "q22",
    "day": 3,
    "topic": "phys_chem",
    "q": "Which observation accurately describes heating green copper carbonate powder in a boiling tube?",
    "options": [
      "Green powder turns BLACK and moves around as a colourless gas (CO₂) is produced.",
      "Green powder melts into a clear blue liquid.",
      "White powder bursts into a pale lilac flame.",
      "No change occurs."
    ],
    "ans": 0,
    "exp": "Thermal decomposition of CuCO₃: dull green powder → dull black powder (CuO) + colourless CO₂ gas."
  },
  {
    "id": "q23",
    "day": 4,
    "topic": "naming_eq",
    "q": "Match these four formulae to their exact names: NH₃, CH₄, H₂SO₄, and NaHCO₃.",
    "options": [
      "Nitric acid, carbon hydride, hydrochloric acid, sodium carbonate",
      "Ammonia, methane, sulfuric acid, sodium hydrogencarbonate",
      "Ammonium chloride, ethanol, sulfurous acid, sodium hydroxide",
      "Nitrogen hydride, ethane, hydrogen sulfide, sodium chlorate"
    ],
    "ans": 1,
    "exp": "Core Chemsheets GCSE 1012 cards: NH₃ = ammonia, CH₄ = methane, H₂SO₄ = sulfuric acid, NaHCO₃ = sodium hydrogencarbonate."
  },
  {
    "id": "q24",
    "day": 4,
    "topic": "naming_eq",
    "q": "What is the difference between K₂S and K₂SO₄?",
    "options": [
      "K₂S is potassium sulfide (no oxygen); K₂SO₄ is potassium sulfate (contains oxygen).",
      "K₂S is potassium sulfate; K₂SO₄ is potassium sulfide.",
      "Both are potassium carbonate.",
      "K₂S is an acid and K₂SO₄ is a noble gas."
    ],
    "ans": 0,
    "exp": "Two elements only → -ide (potassium sulfide). Contains oxygen → -ate (potassium sulfate)."
  },
  {
    "id": "q25",
    "day": 4,
    "topic": "naming_eq",
    "q": "Predict the exact product when (a) copper reacts with nitrogen, and (b) calcium reacts with phosphorus.",
    "options": [
      "(a) copper nitrate · (b) calcium phosphate",
      "(a) copper nitride · (b) calcium phosphide",
      "(a) copper oxide · (b) calcium chloride",
      "(a) nitrogen copper · (b) phosphorus calcium"
    ],
    "ans": 1,
    "exp": "No oxygen is present! Two elements reacting form an -ide compound: copper nitride and calcium phosphide."
  },
  {
    "id": "q26",
    "day": 4,
    "topic": "naming_eq",
    "q": "Which reactants would react together directly to make POTASSIUM IODIDE?",
    "options": [
      "Potassium + oxygen",
      "Potassium + iodine",
      "Phosphorus + iron",
      "Potassium + chlorine"
    ],
    "ans": 1,
    "exp": "Reverse the -ide rule: potassium + iodine → potassium iodide!"
  },
  {
    "id": "q27",
    "day": 4,
    "topic": "naming_eq",
    "q": "Convert this symbol equation into a word equation:  Na₂CO₃ + H₂SO₄ → Na₂SO₄ + CO₂ + H₂O",
    "options": [
      "Sodium chloride + hydrochloric acid → sodium sulfate + carbon + water",
      "Sodium carbonate + sulfuric acid → sodium sulfate + carbon dioxide + water",
      "Sodium hydrogencarbonate + nitric acid → sodium nitrate + water",
      "Sodium oxide + sulfur dioxide → sodium sulfide + oxygen"
    ],
    "ans": 1,
    "exp": "Chemsheets GCSE 1014 Q8: metal carbonate + acid → salt + carbon dioxide + water!"
  },
  {
    "id": "q28",
    "day": 4,
    "topic": "naming_eq",
    "q": "Convert this symbol equation into a word equation:  Fe₂O₃ + 3CO → 2Fe + 3CO₂",
    "options": [
      "Iron + carbon dioxide → iron oxide + carbon monoxide",
      "Iron oxide + carbon monoxide → iron + carbon dioxide",
      "Iron hydroxide + cobalt → iron + carbon dioxide",
      "Iron sulfide + carbon → iron + oxygen"
    ],
    "ans": 1,
    "exp": "Chemsheets GCSE 1015 Q3: watch the capital O! CO = carbon monoxide (compound), whereas Co = cobalt (element)!"
  },
  {
    "id": "q29",
    "day": 5,
    "topic": "mass_gases",
    "q": "Which statement about Conservation of Mass is scientifically TRUE?",
    "options": [
      "Mass is conserved in chemical reactions UNLESS a gas is produced.",
      "In ANY chemical reaction, total mass of reactants equals total mass of products because atoms are rearranged and none are lost or gained.",
      "When a gas escapes, atoms are destroyed.",
      "Total mass always increases when heating solids."
    ],
    "ans": 1,
    "exp": "Conservation of mass has ZERO exceptions! Escaping gas only makes an open beaker APPEAR to lose mass."
  },
  {
    "id": "q30",
    "day": 5,
    "topic": "mass_gases",
    "q": "Saba heats 6.4 g of copper in a crucible. It reacts with oxygen from the air to form 8.0 g of copper oxide. What mass of oxygen reacted?",
    "options": [
      "14.4 g",
      "1.6 g",
      "6.4 g",
      "0.8 g"
    ],
    "ans": 1,
    "exp": "Conservation of Mass Q4: copper + oxygen → copper oxide. Mass of O₂ = 8.0 g − 6.4 g = 1.6 g."
  },
  {
    "id": "q31",
    "day": 5,
    "topic": "mass_gases",
    "q": "Kezi heats 12.5 g of zinc carbonate. It decomposes to leave 8.1 g of zinc oxide. What mass of carbon dioxide gas escaped?",
    "options": [
      "20.6 g",
      "4.4 g",
      "8.1 g",
      "3.4 g"
    ],
    "ans": 1,
    "exp": "Conservation of Mass Q5: zinc carbonate → zinc oxide + carbon dioxide. Mass of CO₂ = 12.5 g − 8.1 g = 4.4 g."
  },
  {
    "id": "q32",
    "day": 5,
    "topic": "mass_gases",
    "q": "Iron solid reacts with chlorine gas in an open flask: Fe(s) + Cl₂(g) → FeCl₂(s). How does the measured solid mass change and why?",
    "options": [
      "Decreases, because iron evaporates.",
      "Increases, because chlorine gas from the surroundings reacts and bonds to the iron to form solid iron chloride.",
      "Stays identical because chlorine has zero mass.",
      "Drops to 0 g."
    ],
    "ans": 1,
    "exp": "Gaseous chlorine adds mass to the weighed solid as it becomes part of FeCl₂(s)!"
  },
  {
    "id": "q33",
    "day": 5,
    "topic": "mass_gases",
    "q": "In practical 8CR4b, marble chips (calcium carbonate) react with hydrochloric acid. Which gas is collected, and which test confirms it?",
    "options": [
      "Hydrogen — lit splint gives a squeaky pop",
      "Oxygen — glowing splint relights",
      "Carbon dioxide — limewater turns from clear/colourless to milky/cloudy",
      "Chlorine — damp blue litmus bleaches white"
    ],
    "ans": 2,
    "exp": "calcium carbonate + hydrochloric acid → calcium chloride + water + CARBON DIOXIDE (turns limewater cloudy)."
  },
  {
    "id": "q34",
    "day": 5,
    "topic": "mass_gases",
    "q": "Which pair of gas tests is 100% CORRECT?",
    "options": [
      "Oxygen: lit splint squeaky pop · Hydrogen: glowing splint relights",
      "Chlorine: bleaches damp blue litmus white · Ammonia: turns damp red litmus blue",
      "Carbon dioxide: turns damp red litmus blue · Oxygen: turns limewater milky",
      "Ammonia: bleaches litmus white · Chlorine: squeaky pop"
    ],
    "ans": 1,
    "exp": "Memorise the litmus pair: Chlorine (Cl₂) BLEACHES damp blue litmus white; Ammonia (NH₃, alkali) turns damp red litmus BLUE."
  },
  {
    "id": "q35",
    "day": 5,
    "topic": "mass_gases",
    "q": "Magnesium metal reacts with dilute hydrochloric acid: Mg + 2HCl → MgCl₂ + H₂. Which test identifies the gas bubbles produced?",
    "options": [
      "Insert a glowing splint → relights",
      "Hold a lit splint at the tube mouth → squeaky pop",
      "Bubble into limewater → turns milky",
      "Hold damp red litmus → turns blue"
    ],
    "ans": 1,
    "exp": "Metal + acid produces HYDROGEN gas (H₂), confirmed by a LIT splint burning with a squeaky pop!"
  },
  {
    "id": "q36",
    "day": 5,
    "topic": "mass_gases",
    "q": "On a negative thermometer scale numbered −3, −2, −1, 0 with 5 equal spaces between each whole number (0.2 per division), what is the reading 3 small divisions to the LEFT of −2?",
    "options": [
      "−1.4",
      "−2.3",
      "−2.6",
      "−3.4"
    ],
    "ans": 2,
    "exp": "Chemsheets KS3 004 Q17! Counting left from −2 in steps of 0.2 gives −2.2, −2.4, −2.6!"
  }
];
window.ChemApp.CLOZES = [
  {
    "id": "cc_pt",
    "title": "Periodic Table ↔ Subatomic Particles Logic Chain (6 Marks)",
    "day": 2,
    "topic": "shells_ions",
    "badge": "Report #1 Priority Target",
    "segments": [
      {
        "text": "Elements on the Periodic Table are ordered by increasing "
      },
      {
        "blank": 0,
        "options": [
          "atomic number",
          "neutron number"
        ],
        "ans": "atomic number"
      },
      {
        "text": ". The horizontal "
      },
      {
        "blank": 1,
        "options": [
          "period number",
          "group number"
        ],
        "ans": "period number"
      },
      {
        "text": " tells you how many occupied electron shells an atom has, while the vertical "
      },
      {
        "blank": 2,
        "options": [
          "group number",
          "mass number"
        ],
        "ans": "group number"
      },
      {
        "text": " tells you the number of electrons in its outer shell. Metals (to the left of the staircase) "
      },
      {
        "blank": 3,
        "options": [
          "lose",
          "gain"
        ],
        "ans": "lose"
      },
      {
        "text": " outer electrons to form positive ions with charge equal to their group number, whereas non-metals in Groups 5–7 gain electrons with charge equal to "
      },
      {
        "blank": 4,
        "options": [
          "Group − 8",
          "Group + 8"
        ],
        "ans": "Group − 8"
      },
      {
        "text": ". Group 0 noble gases are unreactive because they already have a "
      },
      {
        "blank": 5,
        "options": [
          "full outer shell",
          "half-empty nucleus"
        ],
        "ans": "full outer shell"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "id": "cc_mass",
    "title": "Conservation of Mass & Open-System Gas Paradox (5 Marks)",
    "day": 5,
    "topic": "mass_gases",
    "badge": "Topic 2 Core Principle",
    "segments": [
      {
        "text": "During any chemical reaction, atoms of the reactants are "
      },
      {
        "blank": 0,
        "options": [
          "rearranged",
          "destroyed"
        ],
        "ans": "rearranged"
      },
      {
        "text": " to make products, so total mass of reactants is always "
      },
      {
        "blank": 1,
        "options": [
          "equal to",
          "greater than"
        ],
        "ans": "equal to"
      },
      {
        "text": " the total mass of products. When calcium carbonate is heated in an open crucible, the measured mass appears to "
      },
      {
        "blank": 2,
        "options": [
          "decrease",
          "increase"
        ],
        "ans": "decrease"
      },
      {
        "text": " because "
      },
      {
        "blank": 3,
        "options": [
          "carbon dioxide gas escapes",
          "calcium atoms vanish"
        ],
        "ans": "carbon dioxide gas escapes"
      },
      {
        "text": " into the air. Conversely, heating copper in air makes the measured solid mass appear to "
      },
      {
        "blank": 4,
        "options": [
          "increase",
          "stay zero"
        ],
        "ans": "increase"
      },
      {
        "text": " because oxygen from the air reacts with the copper."
      }
    ]
  },
  {
    "id": "cc_obs_gas",
    "title": "Lab Observations & Gas Tests Precision (5 Marks)",
    "day": 3,
    "topic": "phys_chem",
    "badge": "Practical Accuracy",
    "segments": [
      {
        "text": "When magnesium ribbon is added to hydrochloric acid (a "
      },
      {
        "blank": 0,
        "options": [
          "colourless",
          "cloudy"
        ],
        "ans": "colourless"
      },
      {
        "text": " solution), rapid fizzing called "
      },
      {
        "blank": 1,
        "options": [
          "effervescence",
          "precipitation"
        ],
        "ans": "effervescence"
      },
      {
        "text": " is observed and hydrogen gas is confirmed when a "
      },
      {
        "blank": 2,
        "options": [
          "lit splint",
          "glowing splint"
        ],
        "ans": "lit splint"
      },
      {
        "text": " gives a squeaky pop. When calcium carbonate reacts with hydrochloric acid instead, carbon dioxide gas turns "
      },
      {
        "blank": 3,
        "options": [
          "limewater milky/cloudy",
          "damp red litmus blue"
        ],
        "ans": "limewater milky/cloudy"
      },
      {
        "text": " because an insoluble white solid called a "
      },
      {
        "blank": 4,
        "options": [
          "precipitate",
          "element"
        ],
        "ans": "precipitate"
      },
      {
        "text": " forms."
      }
    ]
  }
];

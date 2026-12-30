window.ChemApp = window.ChemApp || {};
window.ChemApp.WRITING = [
  {
    "id": "w_pt_ions",
    "day": 2,
    "topic": "shells_ions",
    "marks": 4,
    "badge": "Teacher Report #1 Priority",
    "prompt": "Explain how to use the Periodic Table to deduce (a) whether an element is a metal or non-metal, (b) the charge of its ion (using Strontium and Tellurium as examples), and (c) the number of shells & outer electrons in Potassium. (4 marks)",
    "guidance": "Reference the staircase line, +Group vs (Group − 8) rules, and Period → shells / Group → outer electrons.",
    "scaffolds": [
      "(a) Staircase line: metals sit to the left (lose outer electrons → positive ions); non-metals to the right (gain electrons → negative ions).",
      "(b) Metal charge = +Group (Strontium is Group 2 → Sr²⁺). Non-metal charge = Group − 8 (Tellurium is Group 6 → 6 − 8 = Te²⁻).",
      "(c) Potassium is in Period 4 (4 occupied electron shells) and Group 1 (1 electron in its outer shell: 2,8,8,1)."
    ],
    "rubric": [
      {
        "label": "Staircase line separates metals (left) and non-metals (right)",
        "patterns": [
          "staircase",
          "left",
          "right",
          "metal",
          "non-metal"
        ],
        "example": "(a) Staircase line: metals sit to the left (lose outer electrons → positive ions); non-metals to the right (gain electrons → negative ions)."
      },
      {
        "label": "Metal ion charge = +Group (Sr²⁺) & Non-metal charge = Group − 8 (Te²⁻)",
        "patterns": [
          "group number",
          "group - 8",
          "group − 8",
          "2+",
          "2-",
          "strontium",
          "tellurium"
        ],
        "example": "(b) Metal charge = +Group (Strontium is Group 2 → Sr²⁺). Non-metal charge = Group − 8 (Tellurium is Group 6 → 6 − 8 = Te²⁻)."
      },
      {
        "label": "Period = number of occupied shells (K = 4 shells)",
        "patterns": [
          "period",
          "4 shell",
          "four shell",
          "2,8,8,1"
        ],
        "example": "(c) Potassium is in Period 4 (4 occupied electron shells) and Group 1 (1 electron in its outer shell: 2,8,8,1)."
      },
      {
        "label": "Group = outer shell electrons (K = 1 outer electron)",
        "patterns": [
          "outer",
          "1 electron",
          "one electron",
          "group 1"
        ],
        "example": "(c) Potassium is in Period 4 (4 occupied electron shells) and Group 1 (1 electron in its outer shell: 2,8,8,1)."
      }
    ],
    "modelAnswer": "On the Periodic Table, the **staircase line** separates **metals on the left** from **non-metals on the right**. Metals lose their outer-shell electrons to form positive ions with a charge equal to their **group number** (so **Strontium** in Group 2 forms **Sr²⁺**), whereas non-metals in Groups 5–7 gain electrons with a charge equal to **Group − 8** (so **Tellurium** in Group 6 forms **Te²⁻**). Finally, the **period number** gives the number of occupied electron shells and the **group number** gives outer-shell electrons—therefore **Potassium** (Period 4, Group 1) has **4 shells** and **1 outer electron** (2,8,8,1)."
  },
  {
    "id": "w_cl_ram",
    "day": 1,
    "topic": "pt_subatomic",
    "marks": 3,
    "badge": "Topic 1 Syllabus Core",
    "prompt": "Define 'isotope' and explain why the Relative Atomic Mass (Ar) of Chlorine is 35.5 and NOT 36 (given its two main isotopes are ³⁵Cl and ³⁷Cl). (3 marks)",
    "guidance": "State same protons / different neutrons + mention weighted average + 75% ³⁵Cl vs 25% ³⁷Cl abundance.",
    "scaffolds": [
      "Mark 1: Isotopes = atoms of the same element with the same number of protons but different numbers of neutrons.",
      "Mark 2: Relative atomic mass is a WEIGHTED average taking percentage abundance into account.",
      "Mark 3: Because ³⁵Cl is more abundant (~75%) than ³⁷Cl (~25%), the weighted mean is closer to 35: (35×0.75) + (37×0.25) = 35.5."
    ],
    "rubric": [
      {
        "label": "Isotope defined (same protons / atomic number, different neutrons / mass number)",
        "patterns": [
          "same number of protons",
          "same atomic number",
          "different number of neutrons",
          "different neutrons"
        ],
        "example": "Mark 1: Isotopes = atoms of the same element with the same number of protons but different numbers of neutrons."
      },
      {
        "label": "Relative atomic mass is a weighted mean / depends on abundance",
        "patterns": [
          "weighted",
          "abundance",
          "average",
          "mean",
          "proportion"
        ],
        "example": "Mark 2: Relative atomic mass is a WEIGHTED average taking percentage abundance into account."
      },
      {
        "label": "More ³⁵Cl (75%) than ³⁷Cl (25%) → closer to 35 (35.5)",
        "patterns": [
          "75",
          "25",
          "more abundant",
          "more 35",
          "35.5"
        ],
        "example": "Mark 3: Because ³⁵Cl is more abundant (~75%) than ³⁷Cl (~25%), the weighted mean is closer to 35: (35×0.75) + (37×0.25) = 35.5."
      }
    ],
    "modelAnswer": "**Isotopes** are atoms of the same element with the **same number of protons** (atomic number) but **different numbers of neutrons** (mass number). Relative atomic mass (Ar) is a **weighted average** based on each isotope's percentage **abundance**. Because **³⁵Cl (~75%) is three times more abundant than ³⁷Cl (~25%)**, the average is pulled closer to 35 rather than halfway at 36: (35 × 0.75) + (37 × 0.25) = **35.5**."
  },
  {
    "id": "w_he_unreactive",
    "day": 2,
    "topic": "shells_ions",
    "marks": 3,
    "badge": "RST Q22 + Noble Gas Link",
    "prompt": "Explain why Helium (Group 0) does not react to form compounds, and explain what the electronic structures of Na⁺, F⁻, and Mg²⁺ all have in common with Neon. (3 marks)",
    "guidance": "Mention full outer shell (2 electrons in shell 1 for He) + ions lose/gain electrons to match Group 0 noble gases ([2,8]).",
    "scaffolds": [
      "Helium: Electronic structure is 2 — its first (outer) shell is completely FULL and stable, so it does not lose, gain, or share electrons.",
      "Ions & Neon: Na⁺ ([2,8]⁺), F⁻ ([2,8]⁻), and Mg²⁺ ([2,8]²⁺) all have NO partially filled shells—they have 10 electrons matching Neon's full outer shell (2,8)."
    ],
    "rubric": [
      {
        "label": "Helium has a stable / full outer shell (2 electrons in first shell)",
        "patterns": [
          "full outer shell",
          "stable",
          "first shell",
          "2 electron"
        ],
        "example": "Helium: Electronic structure is 2 — its first (outer) shell is completely FULL and stable, so it does not lose, gain, or share electrons."
      },
      {
        "label": "Does not need to lose, gain, or share electrons",
        "patterns": [
          "lose",
          "gain",
          "share",
          "unreactive"
        ],
        "example": "Ions & Neon: Na⁺ ([2,8]⁺), F⁻ ([2,8]⁻), and Mg²⁺ ([2,8]²⁺) all have NO partially filled shells—they have 10 electrons matching Neon's full outer shell (2,8)."
      },
      {
        "label": "Na⁺, F⁻, Mg²⁺ all have [2,8] (10 electrons) matching Neon / Group 0 noble gas",
        "patterns": [
          "2,8",
          "neon",
          "noble gas",
          "group 0",
          "10 electron",
          "no partially"
        ],
        "example": "Ions & Neon: Na⁺ ([2,8]⁺), F⁻ ([2,8]⁻), and Mg²⁺ ([2,8]²⁺) all have NO partially filled shells—they have 10 electrons matching Neon's full outer shell (2,8)."
      }
    ],
    "modelAnswer": "**Helium** has 2 electrons, which completely fills its first shell; because it already has a **stable, full outer shell**, it does not need to lose, gain, or share electrons and is therefore unreactive. Similarly, **Na⁺, F⁻, and Mg²⁺** have lost or gained electrons so that all three have **10 electrons ([2,8])** with **no partially filled shells**, giving them the exact same stable electronic structure as the Group 0 noble gas **Neon (2,8)**."
  },
  {
    "id": "w_rutherford",
    "day": 1,
    "topic": "pt_subatomic",
    "marks": 3,
    "badge": "RST Q30 · Atomic Models",
    "prompt": "State two ways Rutherford's nuclear model of the atom is different from Thomson's 'plum pudding' model, and describe the size and contents of the nucleus. (3 marks)",
    "guidance": "Give both Rutherford differences + note the nucleus is tiny compared to the whole atom and holds protons & neutrons.",
    "scaffolds": [
      "Difference 1: Mass and positive charge are concentrated in a central NUCLEUS (not spread across a positive sphere).",
      "Difference 2: Electrons ORBIT the nucleus in shells (not embedded randomly inside).",
      "Nucleus details: Tiny compared to the whole atom; contains protons (+1) and neutrons (0)."
    ],
    "rubric": [
      {
        "label": "Mass and positive charge concentrated in a central nucleus",
        "patterns": [
          "nucleus",
          "positive charge",
          "concentrated",
          "centre",
          "center"
        ],
        "example": "Difference 1: Mass and positive charge are concentrated in a central NUCLEUS (not spread across a positive sphere)."
      },
      {
        "label": "Electrons orbit around the nucleus (in shells)",
        "patterns": [
          "orbit",
          "shell",
          "around"
        ],
        "example": "Difference 2: Electrons ORBIT the nucleus in shells (not embedded randomly inside)."
      },
      {
        "label": "Nucleus is tiny compared to the whole atom & contains protons + neutrons",
        "patterns": [
          "tiny",
          "very small",
          "proton",
          "neutron"
        ],
        "example": "Nucleus details: Tiny compared to the whole atom; contains protons (+1) and neutrons (0)."
      }
    ],
    "modelAnswer": "Unlike Thomson's plum pudding model, Rutherford's model shows that: (1) an atom's **mass and positive charge are concentrated in a central nucleus**, and (2) **electrons orbit** around the nucleus in shells. The nucleus is **tiny** compared to the overall size of the atom and contains **protons** (charge +1, mass 1) and **neutrons** (charge 0, mass 1)."
  },
  {
    "id": "w_dissolving_phys",
    "day": 3,
    "topic": "phys_chem",
    "marks": 3,
    "badge": "Topic 2 Particle Distinction",
    "prompt": "Explain, in terms of particles and bonds, why dissolving salt in water is a PHYSICAL change whereas burning methane in oxygen is a CHEMICAL change. (3 marks)",
    "guidance": "Contrast 'same particles mixed together' vs 'bonds broken/made to form new product particles (CO₂ and H₂O)'.",
    "scaffolds": [
      "Dissolving salt (Physical): NaCl and H₂O particles do NOT change—they simply separate and mix together; no new substance is made and salt can be recovered by evaporation.",
      "Burning methane (Chemical): Bonds in CH₄ and O₂ break and atoms rearrange into NEW product particles (carbon dioxide and water); not easily reversed."
    ],
    "rubric": [
      {
        "label": "Physical change: particles do NOT change / no new substance formed (just mixed)",
        "patterns": [
          "no new",
          "do not change",
          "same particle",
          "mixed",
          "evaporat",
          "revers"
        ],
        "example": "Dissolving salt (Physical): NaCl and H₂O particles do NOT change—they simply separate and mix together; no new substance is made and salt can be recovered by evaporation."
      },
      {
        "label": "Chemical change: bonds broken & made / atoms rearranged into NEW particles",
        "patterns": [
          "bond",
          "rearrang",
          "new particle",
          "new substance",
          "product"
        ],
        "example": "Burning methane (Chemical): Bonds in CH₄ and O₂ break and atoms rearrange into NEW product particles (carbon dioxide and water); not easily reversed."
      },
      {
        "label": "Names methane + oxygen → carbon dioxide + water",
        "patterns": [
          "carbon dioxide",
          "water",
          "co2",
          "h2o",
          "methane"
        ],
        "example": "Burning methane (Chemical): Bonds in CH₄ and O₂ break and atoms rearrange into NEW product particles (carbon dioxide and water); not easily reversed."
      }
    ],
    "modelAnswer": "Dissolving salt in water is a **physical change** because **no new substances are formed**—the salt and water **particles do not change**, they simply mix together and can be easily reversed by evaporating the water. In contrast, burning methane in oxygen is a **chemical change** because **bonds are broken and new bonds form**, rearranging the atoms into completely **new product particles** (**carbon dioxide and water**), which is not easily reversed."
  },
  {
    "id": "w_obs_reactions",
    "day": 3,
    "topic": "phys_chem",
    "marks": 4,
    "badge": "Practical Observation Precision",
    "prompt": "Write precise laboratory observations (start → during → end) for (a) Magnesium ribbon added to hydrochloric acid, and (b) Zinc metal added to copper sulfate solution. (4 marks)",
    "guidance": "Use exact syllabus descriptors: shiny/dull, colourless solution (NOT just 'clear'!), clear blue solution, effervescence, dark precipitate/solid.",
    "scaffolds": [
      "(a) Mg + HCl: Shiny silver strip added to a COLOURLESS solution → rapid EFFERVESCENCE (fizzing), metal shrinks and disappears → colourless solution remains.",
      "(b) Zn + CuSO₄: Shiny grey solid added to a CLEAR BLUE solution → blue colour fades, dark solid/precipitate coats the metal → dull dark solid + clear colourless solution."
    ],
    "rubric": [
      {
        "label": "Mg + HCl: shiny silver strip + colourless solution",
        "patterns": [
          "shiny",
          "silver",
          "strip",
          "colourless",
          "colorless"
        ],
        "example": "(a) Mg + HCl: Shiny silver strip added to a COLOURLESS solution → rapid EFFERVESCENCE (fizzing), metal shrinks and disappears → colourless solution remains."
      },
      {
        "label": "Mg + HCl: effervescence / fizzing / bubbles & metal disappears",
        "patterns": [
          "effervesc",
          "fizz",
          "bubble",
          "disappear",
          "dissolv"
        ],
        "example": "(b) Zn + CuSO₄: Shiny grey solid added to a CLEAR BLUE solution → blue colour fades, dark solid/precipitate coats the metal → dull dark solid + clear colourless solution."
      },
      {
        "label": "Zn + CuSO₄: grey solid + clear blue solution",
        "patterns": [
          "grey",
          "gray",
          "blue solution",
          "clear blue"
        ],
        "example": "(b) Zn + CuSO₄: Shiny grey solid added to a CLEAR BLUE solution → blue colour fades, dark solid/precipitate coats the metal → dull dark solid + clear colourless solution."
      },
      {
        "label": "Zn + CuSO₄: blue fades to colourless + dark solid/precipitate forms",
        "patterns": [
          "fade",
          "colourless",
          "dark",
          "black",
          "precipitate",
          "brown"
        ],
        "example": "(b) Zn + CuSO₄: Shiny grey solid added to a CLEAR BLUE solution → blue colour fades, dark solid/precipitate coats the metal → dull dark solid + clear colourless solution."
      }
    ],
    "modelAnswer": "(a) When a **shiny silver strip** of magnesium is placed in **colourless** hydrochloric acid solution, rapid **effervescence (bubbling)** occurs as the metal shrinks and disappears, leaving a **colourless solution**. (b) When **shiny grey** zinc metal is placed in a **clear blue solution** of copper sulfate, the **blue colour fades** to a **colourless solution** and a **dull dark (black-brown) solid precipitate** forms on the surface of the metal.",
    "banned": [
      {
        "pat": "clear liquid",
        "warn": "Lab Observation Trap: Even blue copper sulfate is 'clear' (transparent)! Specify 'COLOURLESS solution' for HCl.",
        "fix": "The shiny silver magnesium strip reacts with COLOURLESS hydrochloric acid solution with rapid effervescence."
      }
    ]
  },
  {
    "id": "w_mass_gas",
    "day": 5,
    "topic": "mass_gases",
    "marks": 4,
    "badge": "Conservation of Mass Core Q",
    "prompt": "State the law of conservation of mass, and explain why the balance reading DECREASES when heating calcium carbonate (CaCO₃(s) → CaO(s) + CO₂(g)) in an open crucible, yet INCREASES when heating copper in air. (4 marks)",
    "guidance": "Define mass of reactants = mass of products (atoms rearranged, none lost/gained) + explain gas escaping vs oxygen gas entering!",
    "scaffolds": [
      "Law: Mass of reactants = mass of products because atoms are rearranged—no atoms are lost or gained.",
      "CaCO₃ heating: Carbon dioxide GAS (CO₂) escapes into the air from the open crucible, so the remaining solid appears lighter.",
      "Copper in air: Oxygen GAS (O₂) from the air reacts and bonds to the copper to form solid copper oxide, so the measured solid mass increases."
    ],
    "rubric": [
      {
        "label": "Conservation of mass: mass of reactants = mass of products (atoms rearranged)",
        "patterns": [
          "reactants",
          "products",
          "rearrang",
          "no atoms",
          "lost or gained",
          "equal"
        ],
        "example": "Law: Mass of reactants = mass of products because atoms are rearranged—no atoms are lost or gained."
      },
      {
        "label": "CaCO₃: carbon dioxide gas escapes into the air → appears to decrease",
        "patterns": [
          "carbon dioxide",
          "co2",
          "escape",
          "air",
          "decrease"
        ],
        "example": "CaCO₃ heating: Carbon dioxide GAS (CO₂) escapes into the air from the open crucible, so the remaining solid appears lighter."
      },
      {
        "label": "Copper: oxygen gas from air reacts/bonds with copper → increases",
        "patterns": [
          "oxygen",
          "o2",
          "copper oxide",
          "from the air",
          "increase"
        ],
        "example": "Copper in air: Oxygen GAS (O₂) from the air reacts and bonds to the copper to form solid copper oxide, so the measured solid mass increases."
      },
      {
        "label": "Clarifies total mass IS still conserved in both",
        "patterns": [
          "still conserved",
          "appear",
          "total mass",
          "open"
        ],
        "example": "Copper in air: Oxygen GAS (O₂) from the air reacts and bonds to the copper to form solid copper oxide, so the measured solid mass increases."
      }
    ],
    "modelAnswer": "**Conservation of mass** states that in any chemical reaction, the **total mass of reactants equals the total mass of products** because atoms are simply **rearranged** with none lost or gained. When heating calcium carbonate in an **open** crucible, **carbon dioxide gas escapes** into the air, so the measured mass **appears to decrease**. Conversely, when heating copper in air, **oxygen gas from the air** reacts with the copper to form solid **copper oxide**, so the measured solid mass **increases**—even though total mass is still conserved in both reactions.",
    "banned": [
      {
        "pat": "not conserved",
        "warn": "Misconception Alert: Mass is ALWAYS conserved in every chemical reaction — escaping gas only makes an open crucible APPEAR lighter!",
        "fix": "Total mass IS still conserved, but the measured mass in an open crucible appears to decrease because carbon dioxide gas escapes into the air."
      }
    ]
  },
  {
    "id": "w_unknown_gas",
    "day": 5,
    "topic": "mass_gases",
    "marks": 4,
    "badge": "Practical 8CR4b + 5 Gas Tests",
    "prompt": "In practical 8CR4b, hydrochloric acid reacts with calcium carbonate. Write the complete word equation, and describe how to test the collected gas to distinguish between hydrogen, oxygen, and carbon dioxide. (4 marks)",
    "guidance": "Complete word equation (with arrow!) + all 3 exact gas tests and positive results.",
    "scaffolds": [
      "Word equation: calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide.",
      "Hydrogen: lit splint → squeaky pop (nothing happens here).",
      "Oxygen: glowing splint → relights (nothing happens here).",
      "Carbon dioxide (positive!): bubble through limewater → turns milky/cloudy!"
    ],
    "rubric": [
      {
        "label": "Word equation: calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide",
        "patterns": [
          "calcium carbonate",
          "hydrochloric acid",
          "calcium chloride",
          "water",
          "carbon dioxide"
        ],
        "requiredAll": [
          "calcium carbonate",
          "hydrochloric acid",
          "calcium chloride",
          "carbon dioxide",
          "water"
        ],
        "example": "Word equation: calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide."
      },
      {
        "label": "Hydrogen test: lit splint → squeaky pop",
        "patterns": [
          "lit splint",
          "squeaky pop"
        ],
        "example": "Hydrogen: lit splint → squeaky pop (nothing happens here)."
      },
      {
        "label": "Oxygen test: glowing splint → relights",
        "patterns": [
          "glowing splint",
          "relight"
        ],
        "example": "Oxygen: glowing splint → relights (nothing happens here)."
      },
      {
        "label": "Carbon dioxide test: limewater turns milky / cloudy (positive result)",
        "patterns": [
          "limewater",
          "milky",
          "cloudy"
        ],
        "example": "Carbon dioxide (positive!): bubble through limewater → turns milky/cloudy!"
      }
    ],
    "modelAnswer": "Word equation: **calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide**. To identify the gas across three collected test tubes: test for **hydrogen** using a **lit splint** (positive = **squeaky pop**); test for **oxygen** using a **glowing splint** (positive = **relights**); and test for **carbon dioxide** by adding **limewater** (positive = **turns milky/cloudy**). Only the limewater test is positive, confirming **carbon dioxide**.",
    "equationCheck": {
      "reactants": [
        "calcium carbonate",
        "hydrochloric acid"
      ],
      "products": [
        "calcium chloride",
        "carbon dioxide",
        "water"
      ],
      "noEquals": true,
      "warn": "Word Equation Check: Put REACTANTS (calcium carbonate + hydrochloric acid) on the LEFT, use an arrow (→ or 'to' / 'forms', NEVER '='), and put PRODUCTS (calcium chloride + water + carbon dioxide) on the RIGHT!",
      "fix": "calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide"
    }
  }
];

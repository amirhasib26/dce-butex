import type { KnowledgeArticle, GlossaryTerm } from "@/lib/types";

export const KNOWLEDGE_CATEGORIES = [
  "Colour Chemistry",
  "Dye Chemistry",
  "Textile Chemical Processing",
  "Polymer and Fibre Science",
  "Chemical Engineering",
  "Analytical Chemistry",
  "Environmental Engineering",
] as const;

export const INITIAL_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "chromophores-auxochromes-conjugation",
    title: "Principles of Colour: Chromophores, Auxochromes & Conjugation",
    category: "Colour Chemistry",
    readTime: "7 min read",
    level: "Foundational",
    summary:
      "Why organic dye molecules absorb visible light (400–700 nm), how alternating double bonds lower electronic transition energy, and how auxochromes shift hue and solubility.",
    diagramType: "chromophore",
    equations: [
      {
        label: "Planck–Einstein Energy–Wavelength Relation",
        formula: "ΔE = h · c / λ",
        explanation:
          "Extending conjugated π-electron systems decreases the HOMO–LUMO energy gap (ΔE), shifting maximum absorption (λmax) toward longer wavelengths (bathochromic shift).",
      },
    ],
    sections: [
      {
        heading: "1. Four Structural Requirements for Organic Colour",
        paragraphs: [
          "As outlined in the IARC Monograph on Organic Dyes (Vol. 99, citing Abrahart, 1977), organic compounds appear coloured when they: (1) absorb light in the visible spectrum (400–700 nm), (2) contain at least one chromophore (colour-bearing unsaturated group), (3) possess an extended conjugated system of alternating single and double bonds, and (4) exhibit electron resonance.",
          "When conjugation is broken—for instance, isolating an azo (–N=N–) group between saturated methyl groups rather than aromatic rings—the compound absorbs only in the UV region and appears colourless.",
        ],
      },
      {
        heading: "2. Chromophores vs. Auxochromes",
        paragraphs: [
          "Chromophores are unsaturated functional groups capable of n → π* or π → π* electronic transitions in conjugation with aromatic rings. Common textile chromophores include azo (–N=N–), carbonyl/anthraquinone (>C=O), nitro (–NO₂), and quinonoid rings.",
          "Auxochromes (literally 'colour helpers') such as –OH, –NH₂, –NR₂, –SO₃H, and –COOH are not independently coloured, yet they dramatically modify hue (via electron-donating or electron-withdrawing resonance effects) and determine water solubility or fibre affinity.",
        ],
        bullets: [
          "Bathochromic shift (red shift): shift of λmax to longer wavelength (e.g., yellow → orange → red → blue).",
          "Hypsochromic shift (blue shift): shift of λmax to shorter wavelength.",
          "Donor–acceptor push–pull systems (e.g., –NR₂ paired with –NO₂ across an azo bridge) are widely used in disperse dyes.",
        ],
      },
      {
        heading: "3. Dyes versus Pigments",
        paragraphs: [
          "By solubility, organic colourants split into two classes: dyes are soluble in water or organic solvent at some stage of application and bind to substrates via molecular affinity, whereas pigments are insoluble in both media and generally colour surfaces through polymeric binders or dope-dyeing prior to filament extrusion.",
        ],
      },
    ],
    references: [
      {
        label: "IARC Monographs No. 99 — General Introduction to the Chemistry of Dyes (NCBI Bookshelf NBK385442)",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK385442/",
      },
      { label: "Abrahart, E. N. (1977). Dyes and their Intermediates. Chemical Publishing." },
      { label: "Allen, R. L. M. (1971). Colour Chemistry. Thomas Nelson and Sons." },
    ],
    furtherReading: [
      "Zollinger, H. — Color Chemistry: Syntheses, Properties, and Applications of Organic Dyes and Pigments.",
      "Christie, R. M. — Colour Chemistry (Royal Society of Chemistry).",
    ],
  },
  {
    slug: "cielab-colour-space-and-delta-e",
    title: "CIELAB Colour Space, Colour Difference (ΔE*ab) & Visual Perception",
    category: "Colour Chemistry",
    readTime: "6 min read",
    level: "Intermediate",
    summary:
      "Understanding the three-dimensional L*, a*, b* opponent-colour model, standard illuminants like D65, and quantitative shade-tolerance evaluation.",
    diagramType: "cielab",
    equations: [
      {
        label: "CIE76 Total Colour Difference",
        formula: "ΔE*ab = √[(ΔL*)² + (Δa*)² + (Δb*)²]",
        explanation:
          "Quantifies Euclidean distance between a sample and standard in CIELAB space. Note: modern textile QC often prefers CMC(l:c) or CIEDE2000 (ΔE00) to correct for non-uniform visual sensitivity.",
      },
    ],
    sections: [
      {
        heading: "Why Perceptual Colour Coordinates Matter",
        paragraphs: [
          "The human eye contains three cone types sensitive roughly to short, medium, and long wavelengths. CIELAB (CIE 1976 L*a*b*) maps spectral reflectance measurements into three approximately orthogonal perceptual axes:",
        ],
        bullets: [
          "L* (Lightness): 0 = ideal black, 100 = ideal diffuse white.",
          "a* (Red–Green axis): +a* tends toward red, −a* tends toward green.",
          "b* (Yellow–Blue axis): +b* tends toward yellow, −b* tends toward blue.",
        ],
      },
      {
        heading: "Limits of ΔE*ab in Industrial Textiles",
        paragraphs: [
          "While ΔE*ab is intuitive and widely taught, equal numerical differences do not always look equally large to the human eye—especially in saturated blues and near-neutral greys. Consequently, textile buyers typically specify weighted tolerances such as CMC(2:1) or CIEDE2000 (ΔE00) measured under defined illuminant/observer pairs (e.g., D65/10°).",
        ],
      },
    ],
    references: [
      { label: "ISO/CIE 11664-4: Colorimetry — Part 4: CIE 1976 L*a*b* colour space." },
      { label: "McDonald, R. (Ed.) — Colour Physics for Industry (Society of Dyers and Colourists)." },
    ],
    furtherReading: ["CIE 15: Technical Report on Colorimetry", "Metamerism and D65/TL84 illuminant switching"],
  },
  {
    slug: "reactive-dyes-chemistry-hydrolysis",
    title: "Reactive Dyes: Covalent Fixation vs. Hydrolysis on Cellulose",
    category: "Dye Chemistry",
    readTime: "8 min read",
    level: "Intermediate",
    summary:
      "How reactive anchor groups (triazine, vinyl sulphone) form covalent bonds with cotton hydroxyl groups, why salt and alkali are required, and why hydrolysis creates effluent colour.",
    diagramType: "reactive-bond",
    equations: [
      {
        label: "Competing Fixation Reaction (Target)",
        formula: "Dye–X + Cell–O⁻  →  Dye–O–Cell + X⁻",
        explanation: "Nucleophilic substitution (or Michael addition for vinyl sulphone) forms a strong covalent dye–fibre bond under alkaline pH.",
      },
      {
        label: "Competing Hydrolysis Reaction (Loss)",
        formula: "Dye–X + OH⁻  →  Dye–OH + X⁻",
        explanation: "Hydrolysed dye can no longer covalently bond with cellulose and must be washed off, reducing fixation yield and increasing wastewater colour.",
      },
    ],
    sections: [
      {
        heading: "Molecular Architecture",
        paragraphs: [
          "Reactive dyes contain a chromophore, water-solubilizing sulphonate (–SO₃⁻Na⁺) groups, a bridging link, and one or more fibre-reactive anchor groups such as monochlorotriazine (MCT), dichlorotriazine (DCT), or β-sulphatoethylsulphone (vinyl sulphone precursor).",
        ],
      },
      {
        heading: "Why Salt and Alkali Are Needed",
        paragraphs: [
          "Both cellulose (lightly ionized in water) and sulphonated reactive dyes carry negative surface charges, causing electrostatic repulsion. Neutral electrolytes (NaCl or Na₂SO₄) screen these charges during exhaustion. Raising pH with alkali (e.g., Na₂CO₃ or NaOH) then deprotonates cellulose hydroxyls into nucleophilic cellulosate ions (Cell–O⁻) to drive covalent fixation.",
        ],
      },
      {
        heading: "Toxicological & Sustainability Considerations",
        paragraphs: [
          "Because unfixed hydrolysed dye enters effluent, maximizing fixation (e.g., bifunctional anchors, low liquor ratio) directly cuts chemical load and ETP burden. In addition, dye designers must avoid precursors yielding banned carcinogenic aromatic amines upon reductive azo cleavage.",
        ],
      },
    ],
    references: [
      {
        label: "IARC Monographs No. 99 — Reactive Dyes & Toxicological Considerations",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK385442/",
      },
      {
        label: "Miah, M. P., et al. (2026). Discover Chemistry, 3, 277. DOI: 10.1007/s44371-026-00737-y",
        url: "https://doi.org/10.1007/s44371-026-00737-y",
      },
    ],
    furtherReading: ["Shore, J. — Cellulosics Dyeing (SDC)", "Broadbent, A. D. — Basic Principles of Textile Coloration"],
  },
  {
    slug: "textile-wet-processing-sequence",
    title: "Textile Wet Processing: From Desizing to Finishing",
    category: "Textile Chemical Processing",
    readTime: "6 min read",
    level: "Foundational",
    summary:
      "A clear engineering map of pretreatment, coloration, and finishing—explaining how each unit operation depends on fibre type, fabric construction, and product spec.",
    diagramType: "wet-process",
    sections: [
      {
        heading: "Why Processing Sequences Vary",
        paragraphs: [
          "Although textbooks frequently present the classic chain Desizing → Scouring → Bleaching → Mercerization → Dyeing → Printing → Finishing, real mills adapt this route carefully. Knitted cotton rarely requires desizing; synthetic polyester avoids harsh alkaline scouring and mercerization; and yarn-dyed fabrics reverse the sequence altogether.",
        ],
      },
      {
        heading: "Sustainability Leverage Points",
        paragraphs: [
          "Combined scour–bleach baths, enzymatic desizing and biopolishing, low-liquor-ratio jet dyeing, and heat recovery from hot effluent represent major engineering levers to lower specific water consumption (L/kg fabric), steam demand, and chemical discharge.",
        ],
      },
    ],
    references: [
      { label: "Aspland, J. R. (1997). Textile Dyeing and Coloration. AATCC." },
      {
        label: "Uddin, M. A., et al. (2023). PLOS Sustainability and Transformation, e0000072",
        url: "https://doi.org/10.1371/journal.pstr.0000072",
      },
    ],
    furtherReading: ["Karmakar, S. R. — Chemical Technology in the Pre-Treatment Processes of Textiles"],
  },
  {
    slug: "polymer-structure-and-dyeability",
    title: "Fibre Polymer Structure: Cellulose, Polyester, Nylon & Acrylic",
    category: "Polymer and Fibre Science",
    readTime: "7 min read",
    level: "Foundational",
    summary:
      "Linking functional groups, glass transition temperature (Tg), crystallinity, and hydrophilicity directly to dye selection and processing temperature.",
    diagramType: "polymer",
    sections: [
      {
        heading: "Crystalline vs. Amorphous Regions",
        paragraphs: [
          "Textiles are semi-crystalline polymers. Dye molecules almost exclusively diffuse into accessible amorphous regions; highly ordered crystalline domains block diffusion while providing tensile strength. Swelling (in water for cellulose) or heating above the glass transition temperature Tg (for synthetics such as PET) opens free volume for dye entry.",
        ],
      },
      {
        heading: "Functional Groups Drive Dye–Fibre Bonding",
        paragraphs: [
          "Cellulose (cotton, viscose, jute) bears abundant –OH groups (hydrogen bonding and reactive covalent attachment). Nylon and wool contain amine/amide groups (protonated –NH₃⁺ sites attract anionic acid dyes). Acrylic contains anionic sulphonate/carboxylate comonomer sites attracting cationic (basic) dyes. Polyester (PET) is hydrophobic and tightly packed, requiring small non-ionic disperse dyes near 130 °C under pressure.",
        ],
      },
    ],
    references: [
      {
        label: "IARC Monographs No. 99 — Dye-Substrate Affinity",
        url: "https://www.ncbi.nlm.nih.gov/books/NBK385442/",
      },
      { label: "Morton, W. E., & Hearle, J. W. S. — Physical Properties of Textile Fibres." },
    ],
    furtherReading: ["Polyester carrier vs. HTHP dyeing thermodynamics", "Cellulose I vs. Cellulose II polymorphs"],
  },
  {
    slug: "mass-transfer-and-reaction-engineering-textiles",
    title: "Transport Phenomena in Dyeing: Fluid Flow, Heat & Mass Transfer",
    category: "Chemical Engineering",
    readTime: "7 min read",
    level: "Advanced",
    summary:
      "How chemical engineering fundamentals—boundary-layer diffusion, convective heat transfer, and reactor residence time—govern levelness and scale-up.",
    equations: [
      {
        label: "Fick's First Law (Steady Diffusion Flux)",
        formula: "J = −D · (dC / dx)",
        explanation: "Describes diffusive transport of dye from bulk liquor through the fibre boundary layer into the amorphous polymer matrix.",
      },
      {
        label: "Liquor Ratio Definition",
        formula: "LR = V_liquor (L) / m_fabric (kg)",
        explanation: "Lower liquor ratios increase dye bath concentration gradients, reduce thermal energy to heat water, and cut wastewater volume.",
      },
    ],
    sections: [
      {
        heading: "Three-Step Kinetic Model of Dyeing",
        paragraphs: [
          "Practical dyeing consists of (1) transport of dye through the moving bath to the fibre surface, (2) adsorption onto the fibre surface, and (3) solid-state diffusion into the interior polymer matrix—usually the rate-limiting step. Poor liquor circulation causes unlevelness when adsorption outpaces convective supply.",
        ],
      },
      {
        heading: "Process Scale-Up Challenges",
        paragraphs: [
          "Moving from a 5 g laboratory beaker to a 1,000 kg industrial jet dyeing machine changes pump head, shear rate, fabric turnover time, and thermal inertia. Dimensionless numbers (Reynolds, Prandtl, Sherwood) and closed-loop sensor control are indispensable for reproducible scale-up.",
        ],
      },
    ],
    references: [
      { label: "McCabe, W. L., Smith, J. C., & Harriott, P. — Unit Operations of Chemical Engineering." },
      { label: "Levenspiel, O. — Chemical Reaction Engineering." },
    ],
    furtherReading: ["Thermodynamics of dye sorption isotherms (Nernst, Langmuir, Freundlich)"],
  },
  {
    slug: "beer-lambert-spectrophotometry-titrations",
    title: "Analytical Chemistry: Beer–Lambert Law, Spectrophotometry & Titration",
    category: "Analytical Chemistry",
    readTime: "6 min read",
    level: "Foundational",
    summary:
      "Quantifying dye concentration in solution, estimating percentage exhaustion, and standardizing acids, bases, and peroxides in wet-processing laboratories.",
    diagramType: "beer-lambert",
    equations: [
      {
        label: "Beer–Lambert Law",
        formula: "A = ε · l · c = −log₁₀(T)",
        explanation: "Absorbance (A) is linear with molar concentration (c) and path length (l) in dilute solutions where ε is the molar absorptivity at λmax.",
      },
      {
        label: "Percentage Exhaustion",
        formula: "%E = [(A₀ − A_f) / A₀] × 100",
        explanation: "Calculated from initial (A₀) and final (A_f) dye-bath absorbance at λmax after appropriate dilution into the linear calibration range.",
      },
    ],
    sections: [
      {
        heading: "When Beer–Lambert Law Fails",
        paragraphs: [
          "Linearity breaks down at high dye concentrations (molecular aggregation/dimerization), chemical dissociation equilibria (pH-sensitive dyes), stray light, or turbidity from suspended fibres/pigments. Always filter or centrifuge samples and stay within validated absorbance limits (typically A ≈ 0.1–1.0).",
        ],
      },
      {
        heading: "Acid–Base & Redox Titrations",
        paragraphs: [
          "Before dyeing or bleaching, mills routinely verify caustic soda (NaOH) strength by acid–base titration, hydrogen peroxide (H₂O₂) concentration by permanganate or iodometric titration, and water hardness via EDTA complexometry.",
        ],
      },
    ],
    references: [
      { label: "Harris, D. C. — Quantitative Chemical Analysis." },
      { label: "Skoog, D. A., et al. — Fundamentals of Analytical Chemistry." },
    ],
    furtherReading: ["Standard Methods for the Examination of Water and Wastewater (APHA)"],
  },
  {
    slug: "textile-wastewater-etp-fundamentals",
    title: "Textile Wastewater & Effluent Treatment Plant (ETP) Fundamentals",
    category: "Environmental Engineering",
    readTime: "8 min read",
    level: "Intermediate",
    summary:
      "Characteristics of wet-processing effluent (pH, COD, BOD₅, TSS, TDS, colour) and integrated physical, chemical, biological, and adsorption treatment stages.",
    diagramType: "etp",
    sections: [
      {
        heading: "Key Effluent Characteristics",
        paragraphs: [
          "Textile wet-processing streams combine alkaline scouring baths, salty reactive dyehouse discharges, peroxide residuals, printing binders, and auxiliaries. They are typically characterized by elevated COD, variable BOD/COD biodegradability ratios, high pH and temperature, intense residual colour, and dissolved solids (TDS).",
        ],
      },
      {
        heading: "Multi-Stage Treatment Train",
        paragraphs: [
          "A standard industrial ETP sequence typically integrates: (1) Screening & Equalization (flow/pH/temperature buffering), (2) Coagulation–Flocculation / Chemical Clarification (primary removal of colour & TSS), (3) Biological Treatment (activated sludge, MBBR, or anaerobic–aerobic stages for BOD/COD reduction), and (4) Tertiary Polishing (sand/activated carbon filtration, adsorption, advanced oxidation, or membrane RO for ZLD).",
        ],
      },
      {
        heading: "Input Chemistry Beats End-of-Pipe Cleanup",
        paragraphs: [
          "Eliminating restricted substances at source (e.g., ZDHC MRSL conformance for APEOs, heavy metals, PFAS, and carcinogenic arylamines) is far safer and more economical than attempting to remove trace persistent toxics downstream.",
        ],
      },
    ],
    references: [
      { label: "ZDHC Wastewater Guidelines & MRSL", url: "https://www.zdhc.org/" },
      { label: "International Finance Corporation (IFC) EHS Guidelines for Textile Manufacturing", url: "https://www.ifc.org/" },
    ],
    furtherReading: ["Manual for Sludge Management in Bangladesh Textile Sector", "Bangladesh Environment Conservation Rules (DoE)"],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: "APEO", category: "Environmental", definition: "Alkylphenol ethoxylates (e.g., NPEO); non-ionic surfactants restricted in textile supply chains because degradation produces endocrine-disrupting alkylphenols." },
  { term: "Auxochrome", category: "Colour Chemistry", definition: "A functional group (e.g., –OH, –NH₂, –SO₃H) attached to a chromophore that modifies light absorption wavelength and improves solubility or fibre affinity." },
  { term: "Azo Dye", category: "Dye Chemistry", definition: "Any dye containing one or more –N=N– linkages connecting aromatic rings; formed via diazotization followed by azo coupling." },
  { term: "Bathochromic Shift", category: "Colour Chemistry", definition: "A shift of light absorption maximum (λmax) toward a longer wavelength (lower energy), often called a red shift." },
  { term: "BOD₅ / COD", category: "Environmental", definition: "Biochemical Oxygen Demand (5-day) and Chemical Oxygen Demand; key indicators of organic pollution load and effluent biodegradability." },
  { term: "Chromophore", category: "Colour Chemistry", definition: "The unsaturated, colour-bearing group within a conjugated molecule responsible for absorbing visible light (400–700 nm)." },
  { term: "CIELAB (L*a*b*)", category: "Colour Science", definition: "Perceptually oriented 3D colour space defining lightness (L*), red–green (a*), and yellow–blue (b*) coordinates." },
  { term: "Diazotization", category: "Dye Synthesis", definition: "Conversion of a primary aromatic amine (Ar–NH₂) into a diazonium salt (Ar–N₂⁺) using sodium nitrite and strong acid at low temperature." },
  { term: "ETP", category: "Environmental", definition: "Effluent Treatment Plant; industrial facility treating textile wastewater through screening, equalization, chemical, biological, and tertiary stages." },
  { term: "Exhaustion (%E)", category: "Dyeing", definition: "Percentage of dye originally in the dyebath transferred onto the textile substrate at the end of a dyeing cycle." },
  { term: "Glass Transition (Tg)", category: "Polymer Science", definition: "Temperature range above which amorphous regions of a synthetic polymer transition from glassy/rigid to flexible, enabling dye diffusion." },
  { term: "Halochromic", category: "Functional Dyes", definition: "A dye or material whose visible colour changes reversibly in response to pH variation." },
  { term: "Hydrolysis (Reactive Dye)", category: "Dye Chemistry", definition: "Unwanted side reaction where a reactive dye's anchor group reacts with water/OH⁻ instead of cellulose, preventing covalent fixation." },
  { term: "Liquor Ratio (LR)", category: "Processing", definition: "Mass or volume ratio of processing bath liquor (L) to dry textile substrate (kg), e.g., 1:6 or 6 L/kg." },
  { term: "Mercerization", category: "Processing", definition: "Treatment of cotton under tension with concentrated NaOH to convert Cellulose I → II, enhancing lustre, strength, and dyeability." },
  { term: "Metamerism", category: "Colour Science", definition: "Phenomenon where two samples match visually under one illuminant (e.g., D65) but differ under another (e.g., TL84 or tungsten)." },
  { term: "Mordant", category: "Natural Dyes", definition: "A substance (metal salt or bio-tannin) used to fix certain dyes to fibres by forming insoluble coordination complexes." },
  { term: "MRSL", category: "Sustainability", definition: "Manufacturing Restricted Substances List (e.g., ZDHC MRSL); limits hazardous chemical inputs used intentionally in textile manufacturing." },
  { term: "% owf", category: "Formulation", definition: "Percent on weight of fibre/fabric; standard textile recipe unit expressing dye or auxiliary mass relative to 100 g dry substrate." },
  { term: "Scouring", category: "Processing", definition: "Pretreatment step removing natural waxes, pectins, and oils from fibres to achieve uniform absorbency." },
  { term: "Substantivity", category: "Dye Chemistry", definition: "Intrinsic affinity of a dye molecule for a specific fibre under given bath conditions without covalent reaction." },
  { term: "ZLD", category: "Environmental", definition: "Zero Liquid Discharge; advanced wastewater recovery combining membrane filtration and thermal evaporation to recycle process water." },
];

export const DYE_CLASSES = [
  {
    id: "reactive",
    name: "Reactive Dyes",
    chromophores: "Azo, anthraquinone, phthalocyanine + reactive anchor (triazine, vinyl sulphone)",
    charge: "Anionic (water-soluble, –SO₃⁻)",
    fibres: "Cellulosics (cotton, viscose, linen, jute); selected wool/nylon types",
    mechanism: "Covalent bond with Cell–O⁻ (alkaline fixation after salt-assisted exhaustion)",
    washFastness: "Very Good – Excellent",
    lightFastness: "Moderate – Very Good",
    limitations: "Competing hydrolysis creates unfixed dye in effluent; conventional types need high electrolyte (NaCl/Na₂SO₄).",
  },
  {
    id: "direct",
    name: "Direct Dyes",
    chromophores: "Linear, planar polyazo / stilbene structures",
    charge: "Anionic (water-soluble)",
    fibres: "Cellulosics (cotton, rayon, paper)",
    mechanism: "Hydrogen bonding and van der Waals attraction",
    washFastness: "Poor – Moderate (often needs cationic after-treatment)",
    lightFastness: "Moderate – Good",
    limitations: "Legacy benzidine-based direct dyes are banned due to carcinogenic amine cleavage; wet fastness is lower than reactive/vat.",
  },
  {
    id: "vat",
    name: "Vat Dyes",
    chromophores: "Indigoid (e.g., indigo), anthraquinonoid polycyclic ketones",
    charge: "Insoluble pigment → anionic leuco form during reduction",
    fibres: "Cellulosics (cotton denim, workwear, towelling)",
    mechanism: "Reductive vatting (soluble) → absorption → oxidation back to insoluble pigment trapped inside fibre",
    washFastness: "Excellent (indigo ring-dyes intentionally fade)",
    lightFastness: "Very Good – Excellent",
    limitations: "Requires reducing agents (e.g., hydrosulphite) and alkali; limited brightness for some shades; higher cost.",
  },
  {
    id: "disperse",
    name: "Disperse Dyes",
    chromophores: "Small monoazo, nitrodiphenylamine, anthraquinone",
    charge: "Non-ionic (sparingly soluble hydrophobic)",
    fibres: "Polyester (PET), cellulose acetate, nylon (limited shades)",
    mechanism: "Solid–solid solution diffusion into heated polymer above Tg (typically ~130 °C HTHP)",
    washFastness: "Good – Excellent",
    lightFastness: "Good – Excellent",
    limitations: "Sublimation staining & thermal migration risk; some allergenic disperse dyes are restricted under OEKO-TEX / MRSL.",
  },
  {
    id: "acid",
    name: "Acid Dyes",
    chromophores: "Azo, anthraquinone, triphenylmethane",
    charge: "Anionic (sulphonated)",
    fibres: "Wool, silk, nylon (polyamide)",
    mechanism: "Ionic bonding between dye –SO₃⁻ and protonated fibre –NH₃⁺ in acidic bath",
    washFastness: "Moderate – Very Good (milling/metal-complex higher)",
    lightFastness: "Moderate – Very Good",
    limitations: "Little to no affinity for cellulose or polyester; heavy-metal complex variants face effluent limits.",
  },
  {
    id: "basic",
    name: "Basic (Cationic) Dyes",
    chromophores: "Triarylmethane, oxazine, thiazine, methine, azo",
    charge: "Cationic (positively charged)",
    fibres: "Acrylic (PAN), modified polyester, silk/wool (historic)",
    mechanism: "Ionic bond with anionic –SO₃⁻ / –CO₂⁻ sites in polymer",
    washFastness: "Very Good on acrylic; poor on unmordanted cotton",
    lightFastness: "Moderate – Good on acrylic; poor on natural fibres",
    limitations: "Extremely high tinctorial strength requires careful leveling control to prevent uneven strike.",
  },
  {
    id: "sulphur",
    name: "Sulphur Dyes",
    chromophores: "Complex polymeric sulphur-bridged heterocycles",
    charge: "Insoluble → reduced soluble thiolate form",
    fibres: "Cellulosics (dark navies, blacks, olives, browns)",
    mechanism: "Reductive solubilization → sorption → re-oxidation inside cellulose",
    washFastness: "Good – Very Good",
    lightFastness: "Moderate – Good",
    limitations: "Dull shades only; sulphide effluent concerns require cleaner reducing alternatives; poor chlorine-bleach fastness.",
  },
  {
    id: "natural",
    name: "Natural Dyes",
    chromophores: "Anthraquinones, flavonoids, tannins, indigoids, carotenoids",
    charge: "Varies (often weakly anionic or neutral)",
    fibres: "Cotton, silk, wool, jute (often with bio/mineral mordants)",
    mechanism: "H-bonding, electrostatic, or coordination complex via mordants",
    washFastness: "Variable (depends on source & mordant)",
    lightFastness: "Variable (many fade faster than synthetics)",
    limitations: "Batch-to-batch shade variability, land/biomass demand, and heavy-metal mordant hazards (avoid Cr, Cu, Sn salts).",
  },
];

export const FIBRE_DYE_MATRIX = {
  fibres: ["Cotton", "Viscose / Rayon", "Jute", "Polyester (PET)", "Nylon (PA)", "Wool / Silk", "Acrylic (PAN)"],
  rows: [
    { dye: "Reactive", scores: [2, 2, 2, 0, 1, 1, 0] },
    { dye: "Direct", scores: [2, 2, 2, 0, 1, 1, 0] },
    { dye: "Vat", scores: [2, 2, 1, 0, 0, 0, 0] },
    { dye: "Sulphur", scores: [2, 2, 1, 0, 0, 0, 0] },
    { dye: "Disperse", scores: [0, 0, 0, 2, 1, 0, 1] },
    { dye: "Acid", scores: [0, 0, 0, 0, 2, 2, 0] },
    { dye: "Basic (Cationic)", scores: [0, 0, 1, 0, 0, 1, 2] },
    { dye: "Natural (w/ mordant)", scores: [1, 1, 1, 0, 1, 2, 0] },
  ],
};
// Legend: 2 = Primary affinity, 1 = Conditional / specialty / modified, 0 = Low / no direct affinity

import type {
  FacultyMember,
  ResearchItem,
  NoticeItem,
  EventItem,
  LabDetail,
  ResearchDomainId,
} from "@/lib/types";

export const SITE_META = {
  departmentName: "Department of Dyes and Chemical Engineering",
  abbr: "DCE",
  university: "Bangladesh University of Textiles",
  universityAbbr: "BUTEX",
  faculty: "Faculty of Textile Chemical Engineering",
  tagline: "ENGINEERING COLOUR. ADVANCING CHEMISTRY.",
  taglineBn: "রঙের প্রকৌশল। রসায়নের অগ্রযাত্রা।",
  supporting:
    "Where textile science, chemical engineering, materials research and sustainable innovation meet.",
  supportingBn:
    "যেখানে টেক্সটাইল বিজ্ঞান, কেমিক্যাল ইঞ্জিনিয়ারিং, ম্যাটেরিয়ালস গবেষণা এবং টেকসই উদ্ভাবন একত্রিত হয়।",
  address: [
    "Bangladesh University of Textiles",
    "92 Shaheed Tajuddin Ahmed Avenue",
    "Tejgaon Industrial Area",
    "Dhaka-1208, Bangladesh",
  ],
  phone: "+88 02 58151788, Extension 170",
  emailPrimary: "head@dce.butex.edu.bd",
  emailSecondary: "butexdce@gmail.com",
  facebook: "https://www.facebook.com/butex.dce/",
  officialLinks: {
    butexHome: "https://www.butex.edu.bd/",
    dceOfficial: "https://www.butex.edu.bd/ddce/",
    admissions: "https://www.butex.edu.bd/admissions/",
    undergradAdmissions: "https://www.butex.edu.bd/undergraduate-admission/",
    academicDetails10: "https://newsite.butex.edu.bd/academics/academic_details/10",
    academicDetailsMsc: "https://newsite.butex.edu.bd/academics/academic_details/23",
    butexHistory: "https://www.butex.edu.bd/butex-a-short-history/",
    zdhc: "https://www.zdhc.org/",
    oekoTex: "https://www.oeko-tex.com/",
    ifc: "https://www.ifc.org/",
    iarc: "https://www.ncbi.nlm.nih.gov/books/NBK385442/",
    switch2ce: "https://www.switchtocircular.eu/",
  },
};

export const ACADEMIC_PILLARS = [
  {
    id: "fibre-science",
    index: "01",
    title: "Fibre Science and Materials",
    titleBn: "ফাইবার বিজ্ঞান ও ম্যাটেরিয়ালস",
    summary:
      "Polymer chemistry, natural and man-made fibres, macromolecular structure, characterization, and how fibrous materials respond to chemical, mechanical, and thermal processing.",
    image: "/images/pillar-fibres.jpg",
    imageCaption: "Illustrative material study: cotton, jute bast, and synthetic filaments (not an institutional lab photo).",
    href: "/knowledge-centre?category=Polymer+and+Fibre+Science",
  },
  {
    id: "synthesis-formulation",
    index: "02",
    title: "Synthesis and Formulation of Textile Dyes and Chemicals",
    titleBn: "রঞ্জক ও রাসায়নিক সংশ্লেষণ এবং ফর্মুলেশন",
    summary:
      "Molecular design, synthesis, characterization, and formulation of textile dyes, pigments, colour physics, auxiliaries, pretreatment, printing, and functional finishing agents.",
    image: "/images/pillar-pigments.jpg",
    imageCaption: "Illustrative material study: natural indigo, catechu, amber, and mineral pigment powders.",
    href: "/knowledge-centre?category=Dye+Chemistry",
  },
  {
    id: "textile-processing",
    index: "03",
    title: "Textile Processing and Applications",
    titleBn: "টেক্সটাইল প্রক্রিয়াকরণ ও প্রয়োগ",
    summary:
      "Transforming fibres and fabrics into value-added products through controlled pretreatment, dyeing, printing, and finishing—optimizing colour, durability, and productivity.",
    image: "/images/pillar-processing.jpg",
    imageCaption: "Illustrative material study: tonal gradient across woven cellulosic fabric swatches.",
    href: "/knowledge-centre?category=Textile+Chemical+Processing",
  },
  {
    id: "process-engineering",
    index: "04",
    title: "Chemical and Process Engineering",
    titleBn: "কেমিক্যাল ও প্রসেস ইঞ্জিনিয়ারিং",
    summary:
      "Fluid mechanics, heat and mass transfer, reaction engineering, process control, and equipment design enabling safe scale-up from laboratory bench to industrial plant.",
    image: "/images/pillar-engineering.jpg",
    imageCaption: "Illustrative architectural detail: copper and steel tubular heat-exchange geometry.",
    href: "/knowledge-centre?category=Chemical+Engineering",
  },
  {
    id: "sustainability",
    index: "05",
    title: "Sustainability and Advanced Applications",
    titleBn: "টেকসই প্রযুক্তি ও উন্নত প্রয়োগ",
    summary:
      "Responsible chemical management, wastewater and effluent technologies, natural colourants, resource efficiency, circular economy, decarbonisation, and functional smart textiles.",
    image: "/images/pillar-sustainability.jpg",
    imageCaption: "Illustrative botanical flatlay: dried tea leaves, water hyacinth leaf, catechu bark, recycled cotton, and cellulose pulp.",
    href: "/sustainability",
  },
];

export const RESEARCH_DOMAINS: {
  id: ResearchDomainId;
  title: string;
  titleBn: string;
  description: string;
}[] = [
  {
    id: "dyes-colour",
    title: "Dyes, Pigments & Colour Science",
    titleBn: "রঞ্জক, পিগমেন্ট ও রঙ বিজ্ঞান",
    description:
      "Dye and pigment synthesis, natural colourants, chemical coloration, dye adsorption, photosensitizers, and colour measurement.",
  },
  {
    id: "chemicals-formulation",
    title: "Textile Chemicals & Formulation",
    titleBn: "টেক্সটাইল রাসায়নিক ও ফর্মুলেশন",
    description:
      "Textile auxiliaries, chemical formulation, pretreatment chemicals, printing agents, reactive fixation, and functional finishing.",
  },
  {
    id: "materials-polymers",
    title: "Materials & Polymer Science",
    titleBn: "ম্যাটেরিয়ালস ও পলিমার বিজ্ঞান",
    description:
      "Natural and synthetic fibres, electrospun nanofibres, nanocellulose bioplastics, composites, and smart e-textile materials.",
  },
  {
    id: "process-engineering",
    title: "Chemical & Process Engineering",
    titleBn: "কেমিক্যাল ও প্রসেস ইঞ্জিনিয়ারিং",
    description:
      "Reaction engineering, fluid mechanics, mass transfer, prototype dyeing machinery, AI-driven closed-loop control, and process optimization.",
  },
  {
    id: "sustainability-environment",
    title: "Environmental & Sustainable Technologies",
    titleBn: "পরিবেশ ও টেকসই প্রযুক্তি",
    description:
      "Textile wastewater monitoring, banned APEO analysis, bio-based dye adsorption, enzyme biopolishing, waste valorization, and circular economy.",
  },
];

export const INITIAL_FACULTY: FacultyMember[] = [
  {
    id: "abbas-uddin-shiyak",
    name: "Dr. Mohammad Abbas Uddin Shiyak",
    designation: "Associate Professor & Head, Department of DCE",
    roleCategory: "leadership",
    education: [
      "PhD in Materials (Textile Science & Technology), The University of Manchester, UK (2014, Commonwealth Scholarship)",
      "MBA (Marketing), Institute of Business Administration (IBA), University of Dhaka (2009)",
      "Master of Design, Curtin University of Technology, Australia (2006, ADS)",
      "B.Sc. in Textile Technology, College of Textile Technology, University of Dhaka (2002)",
    ],
    interests: [
      "Textile chemistry, colouration & functional finishing",
      "Chemical management & ETP / wastewater treatment",
      "Technical textiles, sustainability & circular economy",
      "Sludge management & Industry 4.0 skill development",
    ],
    bio: "Chartered Fellow of The Textile Institute UK (CText FTI) with over 18 years of experience across textile production, academic research, and environmental consultancy. Co-author of Bangladesh's National Chemical Management Guideline for the Textile and Apparel Industry.",
    email: "abbas.shiyak@dce.butex.edu.bd",
    orcid: "0000-0002-2038-377X",
    website: "https://sites.google.com/view/mohammad-abbas-uddin-shiyak",
    profileUrl: "https://www.butex.edu.bd/ddce/",
    joined: "2017",
    highlights: [
      "Winner, Global Change Award 2025 (H&M Foundation, Stockholm)",
      "Co-author, Manual for Sludge Management in Bangladesh Textile Sector",
      "Certified GIZ trainer for Chemical & Sludge Management",
    ],
    verificationStatus: "verified",
  },
  {
    id: "mohammad-forhad-hossain",
    name: "Dr. Mohammad Forhad Hossain",
    designation: "Professor",
    roleCategory: "academic",
    education: [
      "PhD in Materials (Textile Science & Technology), The University of Manchester, UK",
      "M.Sc. in Industrial Engineering (Textiles), The Swedish School of Textiles, University of Boras, Sweden",
      "B.Sc. in Textile Technology, BUTEX (Former College of Textile Technology, University of Dhaka)",
    ],
    interests: [
      "Textile chemical processing, surface treatment & coloration",
      "Natural and man-made fibres & electrospun nanofibres",
      "Medical textiles & wound dressing materials",
      "Textile waste treatment and materials characterization",
    ],
    bio: "Professor specializing in Dyes and Chemical Engineering, advanced textile technologies, and medical textiles. Joined BUTEX (former College of Textile Technology) in January 2003 and serves as Project Lead for the BIRDI-funded SMART DYEING initiative.",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/59",
    joined: "January 2003",
    highlights: [
      "Co-inventor, Antibacterial Nanofibres (Patent WO2016176495A1)",
      "Project Lead, SMART DYEING (BIRDI Grant EOI-100)",
      "Author of Practice of Textile Colouration & Essential Wet Testing in Textiles",
    ],
    verificationStatus: "verified",
  },
  {
    id: "mustafijur-rahman",
    name: "Mustafijur Rahman",
    designation: "Assistant Professor",
    roleCategory: "academic",
    education: [
      "PhD candidate, Center for Materials Innovation and Future Fashion, RMIT University, Australia",
    ],
    interests: [
      "Reactive dye synthesis & halochromic colorants",
      "Textile coloration & functional fibrous materials",
      "Jute hybrid composites & sustainable wet processing",
    ],
    bio: "Appointed to BUTEX in 2016 with over a decade of academic, industrial, and research experience, including prior research at Colour Synthesis Solutions Ltd (UK) in collaboration with the University of Manchester and industrial dyeing operations in Dhaka.",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/125",
    joined: "2016",
    highlights: ["Former Researcher, Colour Synthesis Solutions Ltd, UK (2014)"],
    verificationStatus: "verified",
  },
  {
    id: "sultana-bedoura",
    name: "Dr. Sultana Bedoura",
    designation: "Assistant Professor",
    roleCategory: "academic",
    education: [
      "PhD in Chemical and Biomedical Engineering, Nanyang Technological University (NTU), Singapore (2014)",
      "B.Sc. in Chemical Engineering, Bangladesh University of Engineering and Technology (BUET), Dhaka (2008)",
    ],
    interests: [
      "Environmental sustainability in textile industries",
      "Natural dye extraction & eco-friendly coloration",
      "Biocatalytic & enzyme-based effluent treatment",
    ],
    bio: "Joined DCE, BUTEX as Assistant Professor on 3 January 2021. Brings core chemical engineering foundations and research leadership in waste-derived natural dyes and sustainable wastewater processing.",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/126",
    joined: "January 2021",
    verificationStatus: "verified",
  },
  {
    id: "kazi-sirajul-islam",
    name: "Kazi Sirajul Islam",
    designation: "Assistant Professor",
    roleCategory: "academic",
    education: [
      "M.S. in Textile Science and Engineering, Thomas Jefferson University (Philadelphia University), USA (2014)",
      "B.Sc. in Textile Technology (Wet Processing), College of Textile Technology, Dhaka (2009)",
    ],
    interests: [
      "Polymer science & dyeable modified synthetic fibres",
      "Smart dyeing process control & industrial automation",
      "Jute hybrid composites & wet processing",
    ],
    bio: "Joined DCE in 2019. Holds graduate research experience in polyester/polypropylene polymer modification for coloration and serves as Project Co-Lead for the SMART DYEING BIRDI research grant.",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/128",
    joined: "2019",
    highlights: ["Project Co-Lead, SMART DYEING (BIRDI Grant EOI-100)"],
    verificationStatus: "verified",
  },
  {
    id: "abul-kalam-azad",
    name: "Md. Abul Kalam Azad",
    designation: "Assistant Professor",
    roleCategory: "academic",
    education: [
      "M.Sc. in Textile Technology (Technical Textiles), The University of Manchester, UK",
      "B.Sc. in Textile Technology (Wet Processing), BUTEX (2011)",
    ],
    interests: [
      "Life Cycle Assessment (LCA) & techno-economic assessment of dyes",
      "Technical textiles, polymer composites & nanotechnology",
      "Circular economy & pre-consumer textile solid waste",
    ],
    bio: "Joined DCE in 2022 after over 10 years in the textile industry, including serving as Project Manager for sustainable material sourcing at Decathlon. Active in circular economy research and SWITCH2CE engagements.",
    email: "abulkalam.azad@dce.butex.edu.bd",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/191",
    joined: "2022",
    verificationStatus: "verified",
  },
  {
    id: "nusrat-jahan",
    name: "Nusrat Jahan",
    designation: "Assistant Professor / Lecturer",
    designationNote:
      "Note: newsite.butex.edu.bd lists Assistant Professor, while a 2026 departmental update references Lecturer appointment (Feb 2026). Confirm current status before official publication.",
    roleCategory: "academic",
    education: ["Qualification details flagged for editorial verification from official HR/departmental dossier."],
    interests: ["Textile chemistry", "Dyes and chemical processing"],
    bio: "Faculty member in the Department of Dyes and Chemical Engineering, BUTEX, listed across official departmental records.",
    profileUrl: "https://newsite.butex.edu.bd/faculty-member/details/127",
    verificationStatus: "pending_review",
  },
  {
    id: "rowshanuzzaman-kanon",
    name: "Md. Rowshanuzzaman Kanon",
    designation: "Technical Officer",
    roleCategory: "technical",
    education: ["B.Sc. in Textile Engineering (Wet Process Engineering), BUTEX"],
    interests: ["Laboratory operations", "Practical dyeing & chemical testing support"],
    bio: "Permanent technical staff supporting laboratory instruction, practical demonstrations, and departmental research operations.",
    profileUrl: "https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "linku-das",
    name: "Linku Das",
    designation: "Craft Instructor",
    roleCategory: "technical",
    education: ["B.Sc. in Textile Engineering, Northern University Bangladesh"],
    interests: ["Practical workshop instruction", "Laboratory maintenance & student support"],
    bio: "Permanent technical staff assisting undergraduate laboratory classes and practical processing demonstrations.",
    profileUrl: "https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
];

export const INITIAL_RESEARCH: ResearchItem[] = [
  {
    slug: "biodegradability-technical-textiles-review-2026",
    title: "Biodegradability of technical textiles—A review",
    domain: "sustainability-environment",
    status: "published",
    type: "chapter",
    year: "2026",
    authors: ["M. S. Ikbal", "T. Kaiser", "M. A. Uddin"],
    venueOrGrant: "Technical Textiles for Sustainability, S. S. Muthu (Ed.), Springer, pp. 85–152",
    doi: "10.1007/978-3-032-29974-1_4",
    summary:
      "Comprehensive Springer book chapter reviewing biodegradation mechanisms, testing frameworks, and end-of-life pathways for technical textile polymers and composites.",
    details: [
      "Published in Technical Textiles for Sustainability (Cham, Switzerland: Springer, 2026).",
      "Indexed directly on the official BUTEX DCE publications page (butex.edu.bd/ddce).",
    ],
    keywords: ["Biodegradability", "Technical Textiles", "Springer", "Sustainability", "End-of-Life"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "color-vision-deficiency-students-bangladesh-2026",
    title:
      "Prevalence of color vision deficiency (CVD) among university students in Bangladesh and its impact on learning and daily activities",
    domain: "dyes-colour",
    status: "published",
    type: "publication",
    year: "2026",
    authors: ["M. T. Reaz", "S. Sayam", "M. Nahid", "M. Dada", "M. A. Uddin"],
    venueOrGrant: "The Scientific World Journal (2026)",
    doi: "10.1155/tswj/7640106",
    summary:
      "Investigates colour vision deficiency (CVD) prevalence among university students in Bangladesh and examines implications for colour-critical academic learning and textile shade evaluation.",
    details: [
      "Connects directly to visual colour assessment reliability in dyehouses and academic colour-science training.",
      "Indexed on the official BUTEX DCE publications list.",
    ],
    keywords: ["Colour Vision Deficiency", "Colour Assessment", "Education", "Bangladesh"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "3d-printing-embroidery-smart-textiles-2026",
    title: "Review: Integration of 3D printing and embroidery technology in smart textiles functionalities",
    domain: "materials-polymers",
    status: "published",
    type: "publication",
    year: "2026",
    authors: ["J. A. Tanha", "S. Sayam", "J. Amin", "A. Siddiqua", "A. Al Mamun", "M. A. Uddin"],
    venueOrGrant: "Journal of Materials Science, Vol. 61, pp. 17831–17857",
    doi: "10.1007/s10853-026-12898-3",
    summary:
      "Peer-reviewed materials science review examining hybrid additive manufacturing (3D printing) and conductive embroidery for next-generation smart textile devices.",
    details: [
      "Expands DCE's materials engineering footprint into smart textiles and functional integration.",
      "Verified from official BUTEX DCE publication listings.",
    ],
    keywords: ["3D Printing", "Smart Textiles", "Embroidery", "Functional Materials", "E-Textiles"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "smart-dyeing-ai-closed-loop-control",
    title:
      "SMART DYEING: An AI-Driven Closed-Loop Process Control System for Optimizing Resource Consumption in Knit Fabric Dyeing",
    domain: "process-engineering",
    status: "ongoing",
    type: "project",
    year: "2026",
    authors: ["Dr. Mohammad Forhad Hossain (Lead)", "Kazi Sirajul Islam (Co-Lead)", "DCE Research Team"],
    venueOrGrant: "BIRDI Research Grants under SICIP · Project ID: EOI-100 (~BDT 2.18 crore)",
    summary:
      "Applying artificial intelligence and closed-loop sensor/control engineering to monitor and optimize water, thermal energy, dye, and chemical consumption in industrial knit fabric dyeing.",
    details: [
      "Awarded under the Bangladesh Industry Research Development & Innovation (BIRDI) Research Grants, Skills for Industry Competitiveness and Innovation Program (SICIP).",
      "Industry engagement discussions reported on the official DCE page include Impress-Newtex and HAMS Group (2026).",
      "Represents DCE's expansion into digitalisation, data-driven manufacturing, and process engineering.",
    ],
    keywords: ["AI", "Closed-Loop Control", "Knit Dyeing", "Resource Optimization", "SICIP", "BIRDI"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "apeo-detection-textile-effluent-bangladesh",
    title:
      "Detection and Analysis of the Presence of Banned Alkylphenol Ethoxylates (APEO) in Textile and Domestic Effluent in Bangladesh",
    domain: "sustainability-environment",
    status: "ongoing",
    type: "project",
    year: "2024–2026",
    authors: ["Dr. Mohammad Abbas Uddin Shiyak (PI)"],
    venueOrGrant: "BANBEIS, Ministry of Education, Dhaka (~USD 20,000)",
    summary:
      "Analytical monitoring of banned alkylphenol ethoxylates (APEOs) across textile and domestic wastewater streams in Bangladesh to strengthen chemical compliance and environmental protection.",
    details: [
      "APEOs (such as NPEOs) are restricted surfactants under ZDHC MRSL and international textile chemical safety frameworks due to endocrine-disrupting degradation products.",
      "Supports evidence-based chemical management and effluent monitoring policy in Bangladesh's wet-processing clusters.",
    ],
    keywords: ["APEO", "Effluent Analysis", "ZDHC", "Chemical Safety", "Wastewater"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "reactive-dye-hydrolysis-fixation-method-2026",
    title: "A simplified fixation-based method for estimating reactive dye hydrolysis under dyehouse conditions",
    domain: "chemicals-formulation",
    status: "published",
    type: "publication",
    year: "2026",
    authors: ["M. P. Miah", "M. H. Rahaman", "I. U. Ayon", "T. Ahmed", "M. A. Uddin"],
    venueOrGrant: "Discover Chemistry, Vol. 3, Article 277",
    doi: "10.1007/s44371-026-00737-y",
    summary:
      "Presents a practical fixation-based analytical approach for estimating reactive dye hydrolysis during industrial cellulose dyeing, helping quantify dye loss into effluent.",
    details: [
      "Reactive dyes compete between covalent bonding with cellulose hydroxyl groups and unwanted hydrolysis with water.",
      "A simplified estimation method supports industrial dyehouse optimization and reduced unfixed dye discharge.",
    ],
    keywords: ["Reactive Dye", "Hydrolysis", "Fixation", "Dyehouse", "Analytical Method"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "moringa-coated-cmc-reactive-dye-removal-2025",
    title:
      "Removal of reactive dyes-based wastewater with Moringa-coated cellulose microcrystals (CMC) produced from sugarcane bagasse",
    domain: "sustainability-environment",
    status: "published",
    type: "publication",
    year: "2025",
    authors: ["M. H. Rahaman", "M. P. Miah", "M. M. I. Siam", "M. K. Barat", "M. A. Uddin"],
    venueOrGrant: "Cleaner Water, Vol. 3, 100087",
    doi: "10.1016/j.clwat.2025.100087",
    summary:
      "Develops a bio-based adsorbent combining sugarcane bagasse-derived cellulose microcrystals with Moringa coating to remove reactive dyes from textile wastewater.",
    details: [
      "Valorizes agricultural waste (sugarcane bagasse) into functional water-treatment media.",
      "Demonstrates sustainable adsorption pathways for colour removal from reactive dye effluents.",
    ],
    keywords: ["Dye Adsorption", "Cellulose Microcrystals", "Sugarcane Bagasse", "Wastewater", "Moringa"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "natural-colourants-acacia-catechu-azo-synthesis",
    title: "Optimizing dyeing conditions and antimicrobial properties of azo dye synthesized from Acacia catechu (Khoir)",
    domain: "dyes-colour",
    status: "completed",
    type: "project",
    year: "2021–2024",
    authors: ["DCE Departmental Research Group"],
    venueOrGrant: "BUTEX DCE Departmental Research Listing",
    summary:
      "Investigates natural colourants extracted from Acacia catechu (khoir), including cotton dyeing with alum, ferrous sulphate, and copper sulphate mordants, as well as synthesized azo derivatives.",
    details: [
      "Explores locally available botanical feedstocks relevant to Bangladesh's natural dye heritage.",
      "Assesses colour yield, dyeing conditions, and antimicrobial functionality alongside mordant trade-offs.",
    ],
    keywords: ["Acacia catechu", "Khoir", "Natural Dyes", "Mordants", "Antimicrobial"],
    verificationStatus: "pending_review",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "water-hyacinth-dye-and-dssc",
    title: "Natural Dye Extraction from Water Hyacinth (Eichhornia crassipes) Leaf and DSSC Photosensitizer Studies",
    domain: "dyes-colour",
    status: "ongoing",
    type: "project",
    year: "2024–2025",
    authors: ["DCE Departmental Research Group"],
    venueOrGrant: "BUTEX Research Listing & UGC Grant (2024–25 related DSSC work)",
    summary:
      "Extracts chlorophyll/natural pigments from water hyacinth leaves via multiple extraction pathways and investigates natural dyes (including dragon fruit and blue pea) as photosensitizers for dye-sensitized solar cells (DSSCs).",
    details: [
      "Compares extraction methods for suitability as natural colourants.",
      "Related UGC 2024–25 grant evaluates dragon fruit (Selenicereus undatus) and blue pea (Clitoria ternatea) extracts in DSSCs.",
    ],
    keywords: ["Water Hyacinth", "Natural Colourants", "DSSC", "Blue Pea", "Dragon Fruit"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "waste-tea-bag-natural-dyeing-2023",
    title:
      "Eco-friendly dyeing of cotton fabric using used tea bag extracts: A comprehensive study on pH, fabric cationisation, and computational analysis",
    domain: "dyes-colour",
    status: "published",
    type: "publication",
    year: "2023",
    authors: ["T. Hossain", "S. C. Das", "M. Akhtarujjaman", "M. A. Uddin", "S. Bedoura"],
    venueOrGrant: "Current Research in Green and Sustainable Chemistry, Vol. 7, 100387 (related to BUTEX/2021/RNE/009)",
    doi: "10.1016/j.crgsc.2023.100387",
    summary:
      "Valorizes spent tea bag waste into natural dye extracts for cotton, evaluating pH control, cationisation pre-treatment, and computational interaction analysis.",
    details: [
      "Addresses waste valorization and sustainable coloration without heavy-metal mordants.",
      "Builds upon BUTEX Research Grant memo BUTEX/2021/RNE/009.",
    ],
    keywords: ["Tea Waste", "Cotton", "Cationisation", "Natural Dye", "Green Chemistry"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "textile-colouration-natural-colourants-review-2022",
    title: "Textile colouration with natural colourants: A review",
    domain: "dyes-colour",
    status: "published",
    type: "publication",
    year: "2022",
    authors: [
      "M. A. Uddin",
      "M. M. Rahman",
      "A. N. M. A. Haque",
      "S. A. Smriti",
      "E. Datta",
      "N. Farzana",
      "S. Chowdhury",
      "J. Haider",
      "A. S. M. Sayem",
    ],
    venueOrGrant: "Journal of Cleaner Production, Vol. 349, 131489",
    doi: "10.1016/j.jclepro.2022.131489",
    summary:
      "Comprehensive peer-reviewed assessment of natural colourants for textile dyeing, covering sources, extraction, mordanting, fastness performance, scalability, and sustainability challenges.",
    details: [
      "Joint review involving researchers from BUTEX and Manchester Metropolitan University (UK).",
      "Critically evaluates both environmental benefits and practical limitations of scaling natural dyes.",
    ],
    keywords: ["Review", "Natural Colourants", "Cleaner Production", "Fastness", "Sustainability"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "water-chemical-consumption-bangladesh-2023",
    title: "Water and chemical consumption in the textile processing industry of Bangladesh",
    domain: "sustainability-environment",
    status: "published",
    type: "publication",
    year: "2023",
    authors: ["M. A. Uddin", "M. S. Begum", "M. Ashraf", "A. K. Azad", "A. C. Adhikary", "M. S. Hossain"],
    venueOrGrant: "PLOS Sustainability and Transformation, Vol. 2, No. 7, e0000072",
    doi: "10.1371/journal.pstr.0000072",
    summary:
      "Empirical industrial benchmark quantifying water and chemical consumption patterns across Bangladesh's textile wet-processing sector.",
    details: [
      "Provides critical baseline metrics for cleaner production, liquor-ratio optimization, and chemical self-reliance.",
    ],
    keywords: ["Water Footprint", "Chemical Consumption", "Bangladesh", "Wet Processing", "Benchmark"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "halochromic-dichlorotriazine-reactive-dye-2021",
    title: "Synthesis and characterisation of azo-based dichlorotriazine reactive dye, with halochromic behaviour",
    domain: "chemicals-formulation",
    status: "published",
    type: "publication",
    year: "2021",
    authors: [
      "M. Rahman",
      "M. A. Uddin",
      "M. M. H. Shibly",
      "N. B. Hossain",
      "M. F. Hossain",
      "M. Rigout",
    ],
    venueOrGrant: "Tekstilec, University of Ljubljana, Vol. 64(3), pp. 247–259",
    doi: "10.14502/Tekstilec2021.64.247-259",
    summary:
      "Synthesizes and characterizes an azo-based dichlorotriazine reactive dye exhibiting reversible pH-responsive (halochromic) colour change for functional textile applications.",
    details: [
      "International collaboration connecting BUTEX DCE researchers with the University of Leeds / UK.",
      "Demonstrates DCE's core strength in molecular dye synthesis and analytical characterization.",
    ],
    keywords: ["Halochromic", "Azo Dye", "Dichlorotriazine", "Reactive Dye", "Synthesis"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "ferrites-dye-adsorption-sol-gel",
    title: "The dye adsorption capability of Aluminium-doped Cobalt–Manganese ferrites synthesised by sol-gel auto-combustion",
    domain: "sustainability-environment",
    status: "completed",
    type: "project",
    year: "2021–2022",
    authors: ["DCE Research Group", "Dr. Mohammad Abbas Uddin Shiyak (Co-Researcher)"],
    venueOrGrant: "Bangladesh University of Textiles (BUTEX) Research Grant",
    summary:
      "Synthesizes doped magnetic ferrite nanomaterials via sol-gel auto-combustion to investigate adsorptive removal of persistent textile dyes from aqueous solution.",
    details: [
      "Explores reusable inorganic nanomaterials for targeted effluent treatment applications.",
    ],
    keywords: ["Ferrites", "Sol-Gel", "Adsorption", "Nanomaterials", "Effluent"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "water-lily-cellulosic-fiber-2025",
    title:
      "Extraction and physical characterization of Nymphaea rubra (water lily) cellulosic fiber for potential textile and green-composite application",
    domain: "materials-polymers",
    status: "published",
    type: "publication",
    year: "2025",
    authors: ["S. A. Imtiazh", "M. A. Uddin"],
    venueOrGrant: "International Journal of Biological Macromolecules, Vol. 305(2), 141145",
    doi: "10.1016/j.ijbiomac.2025.141145",
    summary:
      "Characterizes bio-based cellulosic fibres extracted from Bangladesh's aquatic flora (water lily) for emerging textile and green composite materials.",
    details: [
      "Evaluates physical, structural, and macromolecular suitability as a renewable fibre source.",
    ],
    keywords: ["Water Lily", "Cellulose", "Natural Fibre", "Green Composites", "Biopolymers"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "material-circularity-pre-consumer-waste-2025",
    title: "Material circularity of pre-consumer textile solid waste: Learning from Bangladesh",
    domain: "sustainability-environment",
    status: "published",
    type: "publication",
    year: "2025",
    authors: [
      "M. M. K. Akter",
      "U. N. Haq",
      "A. K. Azad",
      "M. K. Hassan",
      "F. Montaser",
      "A. H. Rajib",
      "M. A. H. Khan",
      "M. A. Uddin",
    ],
    venueOrGrant: "PLOS Sustainability and Transformation, Vol. 4(4), e0000168",
    doi: "10.1371/journal.pstr.0000168",
    summary:
      "Maps pre-consumer textile solid waste flows and recovery pathways in Bangladesh to guide circular economy interventions and fibre-to-fibre recycling.",
    details: [
      "Complements DCE's engagement in the EU-funded SWITCH2CE circular economy programme.",
    ],
    keywords: ["Circular Economy", "Jhoot", "Pre-Consumer Waste", "Recycling", "Bangladesh"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
  {
    slug: "fruit-peel-eco-enzymes-wastewater-2024",
    title: "Evaluating the biocatalytic potential of fruit peel-derived eco-enzymes for sustainable textile wastewater treatment",
    domain: "sustainability-environment",
    status: "published",
    type: "publication",
    year: "2024",
    authors: [
      "S. C. Das",
      "O. Khan",
      "A. H. Khadem",
      "M. A. Rahman",
      "S. Bedoura",
      "M. A. Uddin",
      "M. S. Islam",
    ],
    venueOrGrant: "Results in Engineering, Vol. 21, 101898",
    doi: "10.1016/j.rineng.2024.101898",
    summary:
      "Assesses eco-enzymes derived from fruit peel waste as low-cost biocatalytic agents for assisting sustainable textile wastewater remediation.",
    details: [
      "Aligns with green chemistry principles by replacing harsh chemical coagulants with waste-derived bio-agents.",
    ],
    keywords: ["Eco-Enzymes", "Biocatalysis", "Fruit Peel", "Wastewater", "Circularity"],
    verificationStatus: "verified",
    sourceRef: "https://www.butex.edu.bd/ddce/",
  },
];

export const LABORATORIES: LabDetail[] = [
  {
    slug: "synthesis-laboratory",
    shortTitle: "Synthesis Lab",
    title: "Synthesis Laboratory",
    tagline: "Molecular preparation, dye synthesis, polymer development & chemical formulation.",
    overview:
      "The Synthesis Laboratory is dedicated to the preparation and development of textile dyes, pigments, chemical auxiliaries, polymers, and functional materials. It supports foundational organic and colour chemistry practicals alongside advanced undergraduate and postgraduate research.",
    objectives: [
      "Provide hands-on training in chemical synthesis pathways, reaction mechanisms, and purification techniques.",
      "Support formulation of textile auxiliaries, pretreatment agents, binders, and functional finishing chemicals.",
      "Enable synthesis and modification of natural and synthetic polymers, nano-materials, and bio-based colourants.",
    ],
    researchApplications: [
      "Azo-based reactive and halochromic dye synthesis (e.g., dichlorotriazine reactive dyes).",
      "Sol-gel preparation of doped inorganic adsorbents for dye removal.",
      "Extraction and chemical modification of natural dyes from botanical waste streams.",
      "Polymer and bio-based composite film formulation.",
    ],
    academicActivities: [
      "Undergraduate practical sessions in dye & chemical synthesis.",
      "Final-year thesis experimental synthesis and formulation trials.",
      "Postgraduate and faculty-supervised grant research.",
    ],
    equipmentVerificationNote:
      "Editorial Verification Notice: Specific instrument models, brand names, and quantities are intentionally omitted here until verified directly against BUTEX DCE's official current laboratory inventory register.",
    equipmentCategories: [
      "Reaction & synthesis glassware assemblies (verify exact inventory with DCE)",
      "Temperature-controlled heating and stirring units (verify exact inventory)",
      "Filtration, separation, and extraction setups (verify exact inventory)",
      "Fume extraction and chemical containment infrastructure (verify exact inventory)",
    ],
    safetyProtocols: [
      "Mandatory laboratory coat, nitrile/chemical-resistant gloves, and splash-rated safety goggles.",
      "Handle volatile solvents, acids, bases, and aromatic amine intermediates exclusively inside certified fume hoods.",
      "Review Safety Data Sheets (SDS) prior to any synthesis protocol; note toxicological risks associated with aromatic amines.",
      "Segregate organic, acidic, basic, and heavy-metal-bearing chemical wastes—never discharge into domestic drains.",
    ],
    diagramType: "synthesis",
    illustrativeImage: "/images/pillar-pigments.jpg",
  },
  {
    slug: "analytical-laboratory",
    shortTitle: "Analytical Lab",
    title: "Analytical Laboratory",
    tagline: "Qualitative & quantitative chemical analysis, spectroscopy & material characterization.",
    overview:
      "The Analytical Laboratory provides facilities for the qualitative and quantitative analysis of chemical substances, dyes, auxiliaries, and textile effluents. Students learn how to verify chemical strength, purity, composition, and structure using reliable analytical procedures.",
    objectives: [
      "Build competence in classical wet-chemical analysis (titrimetry, gravimetry, pH and conductivity measurement).",
      "Train students in instrumental chemical analysis and spectrophotometric quantification.",
      "Develop root-cause diagnostic skills for chemical contamination, purity deviations, and effluent characterization.",
    ],
    researchApplications: [
      "Quantification of reactive dye hydrolysis and exhaustion kinetics.",
      "Chemical analysis of textile effluents, including restricted substances monitoring (e.g., APEO research).",
      "Spectroscopic characterization of functionalized natural fibres and natural dye extracts.",
      "Verification of chemical strength and purity in incoming industrial formulations.",
    ],
    academicActivities: [
      "Quantitative titration, solution standardization, and Beer–Lambert absorbance practicals.",
      "Water quality and effluent parameter assessment exercises.",
      "Analytical characterization supporting undergraduate and M.Sc./Ph.D. theses.",
    ],
    equipmentVerificationNote:
      "Editorial Verification Notice: Specific spectrophotometer, chromatography, or spectroscopy model numbers are NOT asserted here and must be confirmed against DCE's official inventory prior to official publication.",
    equipmentCategories: [
      "Analytical balances and volumetric glassware (verify exact inventory)",
      "pH, TDS, and conductivity measurement setups (verify exact inventory)",
      "UV-Vis / colorimetric analytical instruments (verify exact inventory)",
      "Titration and wet-chemical standardization benches (verify exact inventory)",
    ],
    safetyProtocols: [
      "Calibrate analytical probes and balances before every measurement session; record uncertainty bounds.",
      "Follow strict chemical hygiene when handling standard acids, bases, oxidizing agents, and reagents.",
      "Dispose of titrated solutions and spent analytical standards according to campus hazardous waste guidance.",
      "Label all prepared volumetric flasks with concentration, solute, preparer, date, and hazard pictogram.",
    ],
    diagramType: "analytical",
    illustrativeImage: "/images/pillar-engineering.jpg",
  },
  {
    slug: "testing-laboratory",
    shortTitle: "Testing Lab",
    title: "Testing Laboratory",
    tagline: "Performance evaluation, quality assessment, standard testing & colour fastness.",
    overview:
      "The Testing Laboratory evaluates the physical, chemical, and end-use performance characteristics of textile materials, dyed fabrics, dyes, and chemical products. It reinforces quality assurance standards relevant to international apparel supply chains.",
    objectives: [
      "Train students to perform standardized textile and colour-fastness evaluations.",
      "Evaluate dye strength, shade accuracy, wash/rub/light/perspiration fastness concepts, and fabric durability.",
      "Compare testing methods, identify experimental flaws, and interpret results against buyer/industry benchmarks.",
    ],
    researchApplications: [
      "Performance benchmarking of naturally dyed versus synthetically dyed cotton fabrics.",
      "Mechanical and physical evaluation of recycled fibre ratios and alkali-functionalized jute yarns.",
      "Proficiency and correlation testing concepts informed by industry partnerships (e.g., TÜV Rheinland Bangladesh collaboration).",
    ],
    academicActivities: [
      "Standardized quality-control testing practicals.",
      "Visual and instrumental shade evaluation exercises.",
      "Data reliability, repeatability, and technical test-report writing.",
    ],
    equipmentVerificationNote:
      "Editorial Verification Notice: Named testing machines (e.g., specific crockmeters, laundrometers, spectrophotometers, or tensile testers) require verification against DCE's live equipment log before listing.",
    equipmentCategories: [
      "Colour fastness assessment setups (verify exact ISO/AATCC machine inventory)",
      "Standardized light-booth and colour assessment stations (verify exact inventory)",
      "Physical and mechanical textile testing equipment (verify exact inventory)",
      "Conditioning and sample preparation tools (verify exact inventory)",
    ],
    safetyProtocols: [
      "Observe standard atmospheric conditioning practices before recording test data.",
      "Use protective guards around mechanical testing fixtures and heated test vessels.",
      "Keep dry and wet testing reagents separated and accurately labelled.",
    ],
    diagramType: "testing",
    illustrativeImage: "/images/pillar-fibres.jpg",
  },
  {
    slug: "application-laboratory",
    shortTitle: "Application Lab",
    title: "Application Laboratory",
    tagline: "Practical dyeing, textile printing, chemical finishing & wet-processing operations.",
    overview:
      "The Application Laboratory bridges theoretical dye chemistry with hands-on industrial practice. Students execute pretreatment, dyeing, printing, and functional finishing processes on textile substrates to understand how process variables govern shade, fastness, and resource efficiency.",
    objectives: [
      "Develop practical skills in recipe calculation, liquor-ratio control, pH regulation, and temperature–time profiling.",
      "Apply dye classes across cellulosic, protein, and synthetic fibres under controlled laboratory conditions.",
      "Evaluate chemical auxiliaries, printing pastes, and finishing formulations for reproducibility and sustainability.",
    ],
    researchApplications: [
      "Low-liquor-ratio and closed-loop knit fabric dyeing trials.",
      "Eco-friendly biopolishing using waste-derived enzymes and soapnut scouring studies.",
      "Natural dyeing optimization on cationised and mordanted cotton fabrics.",
      "Denim enzyme washing as a sustainable alternative to conventional stone washing.",
    ],
    academicActivities: [
      "Core wet-processing lab classes across pretreatment, dyeing, printing, and finishing.",
      "Pilot recipe optimization and shade-matching assignments.",
      "Preparatory training ahead of L-4 T-2 Industrial Attachment.",
    ],
    equipmentVerificationNote:
      "Editorial Verification Notice: Specific sample dyeing machine models, padders, dryers, or printing tables are not enumerated here without confirmation from DCE's official inventory.",
    equipmentCategories: [
      "Laboratory dyeing baths / sample dyeing units (verify exact inventory)",
      "Pretreatment and washing stations (verify exact inventory)",
      "Padding, drying, and curing apparatus (verify exact inventory)",
      "Printing screens, tables, and paste preparation tools (verify exact inventory)",
    ],
    safetyProtocols: [
      "Use heat-resistant gloves and splash protection when operating hot or pressurized dye baths.",
      "Handle caustic soda (NaOH), hydrogen peroxide (H₂O₂), sodium hydrosulphite, and strong acids with extreme care.",
      "Ensure adequate ventilation during dyeing, curing, and printing paste handling.",
      "Neutralize alkaline/acidic rinse liquors where required and follow laboratory effluent drainage rules.",
    ],
    diagramType: "application",
    illustrativeImage: "/images/pillar-processing.jpg",
  },
];

export const COLLABORATIONS = [
  {
    name: "SWITCH2CE Capacity Building",
    period: "2024–2026",
    partner: "SWITCH2CE Programme",
    url: "https://www.switchtocircular.eu/",
    summary:
      "Strengthening academic and student capacity in sustainable and circular textile and chemical practices, resource efficiency, and sustainable chemical management across textile value chains.",
  },
  {
    name: "Strategic Alliance (STA) – GIZ",
    period: "2018–2022",
    partner: "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ) GmbH",
    summary:
      "Chemical and environmental management capacity building—including a 3-day Training of Trainers programme for 30 BUTEX faculty members (August 2018) and student trainings aligned with ZDHC, Detox, and SAICM objectives.",
  },
  {
    name: "UK–Bangladesh Collaborative Research",
    period: "2018 & 2020–2021",
    partner: "Manchester Metropolitan University (MMU) & BUFT",
    summary:
      "Global Challenges Research Fund (GCRF) project 'Promoting Sustainable Fashion and Textiles Practices', focusing on zero-waste apparel production, material sustainability, circular economy, and Life Cycle Assessment.",
  },
  {
    name: "TÜV Rheinland Bangladesh",
    period: "2020–2024",
    partner: "TÜV Rheinland Bangladesh Pvt. Ltd.",
    summary:
      "Technical workshops, environmental expert sessions, laboratory development and test-method support, proficiency/correlation testing, industrial lab visits, and research collaboration.",
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    slug: "office-order-head-dodce-dec-2026",
    title: "Office Order: Dr. Mohammad Abbas Uddin Shiyak, Associate Professor & Head, DoDCE",
    category: "Administrative",
    date: "2026-12-22",
    summary:
      "Published on the BUTEX official campus updates feed (December 22, 2026) and indexed on the DCE departmental page.",
    body: [
      "Referenced from the official BUTEX December 2026 archive and the DCE departmental updates feed.",
      "Please consult the primary official BUTEX notice page for the signed office order document and exact terms.",
    ],
    sourceName: "BUTEX Official Website (butex.edu.bd/ddce)",
    sourceUrl: "https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    slug: "class-routine-jan-2027-session",
    title: "Class Routine of B.Sc., M.Sc. & Ph.D. in Textile Engineering (Session: January, 2027)",
    category: "Academic",
    date: "2026-12-22",
    summary:
      "BUTEX Academic Notices published the January 2027 session class routine covering undergraduate, master's, and doctoral programmes.",
    body: [
      "Referenced directly from the official BUTEX Academic Notices portal (published December 22, 2026).",
      "Always download the latest verified PDF directly from BUTEX's official Academic Notices page for departmental room assignments and any subsequent revisions.",
    ],
    sourceName: "BUTEX Academic Notices (butex.edu.bd)",
    sourceUrl: "https://www.butex.edu.bd/academic-notices/",
    verificationStatus: "verified",
  },
  {
    slug: "winter-vacation-christmas-closure-2026",
    title: "Notice: University Classes & Offices Closed for Winter Vacation and Christmas",
    category: "Administrative",
    date: "2026-12-22",
    summary:
      "Official BUTEX notice regarding campus class and office closure for Winter Vacation and Christmas (December 22, 2026).",
    body: [
      "Original notice title on BUTEX portal: শীতকালীন ছুটি এবং বড়দিন উপলক্ষ্যে বিশ্ববিদ্যালয়ের ক্লাশ ও অফিসসমূহ বন্ধের নোটিশ.",
      "Check the official BUTEX December 2026 archive for exact closure and reopening dates.",
    ],
    sourceName: "BUTEX December 2026 Archive",
    sourceUrl: "https://www.butex.edu.bd/2026/12/",
    verificationStatus: "verified",
  },
  {
    slug: "zdhc-pfas-position-paper-v2-2026",
    title: "Industry Standard Update: ZDHC Position Paper on PFAS (V2) & Total Fluorine Screening",
    category: "Research",
    date: "2026-11-01",
    summary:
      "External industry update: ZDHC prohibits intentional PFAS use across textile supply chains, setting Total Fluorine (>50 ppm) screening triggers and a roadmap toward ZDHC MRSL V4.0.",
    body: [
      "Source: Stichting ZDHC Foundation (independent international industry framework — not a BUTEX policy).",
      "Formulations classified as high-risk undergo Total Fluorine and Targeted PFAS testing; low-risk formulations exceeding 50 ppm Total Fluorine trigger mandatory Targeted PFAS analysis for MRSL conformance.",
    ],
    sourceName: "ZDHC Foundation (zdhc.org)",
    sourceUrl: "https://www.zdhc.org/fileadmin/user_upload/ZDHC_PFAS_Position_Paper_V2_Nov.pdf",
    verificationStatus: "verified",
  },
  {
    slug: "oeko-tex-annual-report-2025-2026",
    title: "Industry Standard Update: OEKO-TEX® Annual Report 2025/2026 Emphasizes Traceability",
    category: "Research",
    date: "2026-09-02",
    summary:
      "External certification update: OEKO-TEX® reported 36,592 valid certificates in 2025/2026 (up from 36,543) and noted that ECO PASSPORT certified polymers can highlight recycling claims starting in 2026.",
    body: [
      "Source: OEKO-TEX® AG Press Release (independent certification association — not a university certification).",
      "Relevant to DCE coursework and research on chemical transparency, MRSL conformance, and circular textile supply chains.",
    ],
    sourceName: "OEKO-TEX® Newsroom (oeko-tex.com)",
    sourceUrl:
      "https://www.oeko-tex.com/en/news/press-releases/oeko-tex-annual-report-2025-2026-traceability-becomes-a-market-requirement/",
    verificationStatus: "verified",
  },
  {
    slug: "butex-ictse-conference-2026",
    title: "BUTEX 4th International Conference on Textile Science and Engineering (ICTSE 2026)",
    category: "Event",
    date: "2026-06-20",
    summary:
      "BUTEX hosted ICTSE 2026 focusing on textile production engineering, management, and sustainability (note: main page cites 20 June 2026; newsite lists 13 June 2026).",
    body: [
      "Organized by Bangladesh University of Textiles (BUTEX) to bring together academics, researchers, industry professionals, and policymakers.",
      "Editorial verification note: check the official ICTSE 2026 proceedings page for exact final dates and published papers.",
    ],
    sourceName: "BUTEX ICTSE 2026 Page",
    sourceUrl: "https://www.butex.edu.bd/conference-2026/",
    verificationStatus: "verified",
  },
  {
    slug: "oeko-tex-decade-of-eco-passport-2026",
    title: "Industry Standard Update: A Decade of OEKO-TEX® ECO PASSPORT & Chemical Transparency",
    category: "Research",
    date: "2026-05-20",
    summary:
      "External update marking 10 years of OEKO-TEX® ECO PASSPORT certification for dyes, pigments, auxiliaries, and textile chemicals, noting major adoption in Asian production hubs.",
    body: [
      "Source: OEKO-TEX® AG Press Release (May 20, 2026). Independent external certification system.",
      "Discusses systemic green chemistry beyond single-substance substitution—covering raw-material purity, worker training, and responsible waste management.",
    ],
    sourceName: "OEKO-TEX® Newsroom (oeko-tex.com)",
    sourceUrl:
      "https://www.oeko-tex.com/en/news/press-releases/a-decade-of-oeko-tex-eco-passport-raising-the-standard-for-chemical-transparency/",
    verificationStatus: "verified",
  },
  {
    slug: "result-bsc-l3-t1-dce",
    title: "Result of B.Sc. in Textile Engineering L3-T1 (Dyes and Chemical)",
    category: "Academic",
    date: "2026-09-24",
    summary: "Published on the official BUTEX website and indexed on the DCE departmental updates feed.",
    body: [
      "This entry links directly to the official examination result notice published by Bangladesh University of Textiles (BUTEX).",
      "Always verify official result sheets, grades, and retake instructions directly on the official BUTEX portal or Registrar/Examination Office noticeboards.",
    ],
    sourceName: "BUTEX Official Website",
    sourceUrl: "https://www.butex.edu.bd/result-of-bsc-in-textile-engineering-l3-tl-dyes-and-chemical/",
    verificationStatus: "verified",
  },
  {
    slug: "result-bsc-l2-t2-exam-2025-dce",
    title:
      "Result of B.Sc. in Textile Engineering (Dyes and Chemical) L-2 T-2, Examination-2025 & Retake Subjects",
    category: "Academic",
    date: "2026-09-10",
    summary: "Official L-2 T-2 examination and retake result announcement referenced from BUTEX.",
    body: [
      "Official examination results published by BUTEX for Level-2 Term-2 (Dyes and Chemical).",
      "Please consult the primary source link below for any official PDF attachments or corrigenda.",
    ],
    sourceName: "BUTEX Official Website",
    sourceUrl:
      "https://www.butex.edu.bd/result-of-b-sc-in-textile-engineering-dyes-and-chemical-l-2-t-2-examination-2025-result-of-retake-subjects-b-sc-in-textile-engineering-dyes-and-chemical-l-2-t-2-examination-2025/",
    verificationStatus: "verified",
  },
  {
    slug: "result-bsc-l1-t2-exam-2025-dce",
    title: "Result of B.Sc. in Textile Engineering (Dyes and Chemical) L1-T2 Exam-2025",
    category: "Academic",
    date: "2026-09-03",
    summary: "Official L1-T2 result publication indexed from BUTEX official updates.",
    body: [
      "Official result notice for Level-1 Term-2 students in the B.Sc. in Textile Engineering (Dyes and Chemical) programme.",
      "This independent portal does not host unofficial marksheets; follow the source link to view the official BUTEX notice.",
    ],
    sourceName: "BUTEX Official Website",
    sourceUrl: "https://www.butex.edu.bd/result-of-b-sc-in-textile-engineering-dyes-and-chemical-l1-t2-exam-2025/",
    verificationStatus: "verified",
  },
  {
    slug: "smart-dyeing-birdi-grant-2026",
    title: "SMART DYEING Project Awarded BIRDI Grant (~BDT 2.18 Crore) under SICIP",
    category: "Research",
    date: "2026-06-15",
    summary:
      "DCE's AI-driven closed-loop knit dyeing optimization project (EOI-100) received funding recognition at the BIRDI Grants Awarding Ceremony.",
    body: [
      "Reported on the official BUTEX DCE homepage, Project Co-Lead Kazi Sirajul Islam received the grant award certificate on behalf of Project Lead Dr. Mohammad Forhad Hossain at the BIRDI Grants Awarding Ceremony.",
      "Note: The exact ceremony date should be verified against the official BIRDI/SICIP press release; this record uses a placeholder archival date (June 2026) pending confirmation.",
    ],
    sourceName: "Official DCE Page (butex.edu.bd/ddce)",
    sourceUrl: "https://www.butex.edu.bd/ddce/",
    verificationStatus: "pending_review",
  },
  {
    slug: "switch2ce-circular-economy-bgmea-2026",
    title: "DCE 49 Participates in SWITCH2CE Circular Economy Programme Hosted by BGMEA",
    category: "Event",
    date: "2026-04-01",
    summary:
      "Students of DCE 49 accompanied by faculty members attended the SWITCH2CE Circular Economy Programme hosted by BGMEA in 2026.",
    body: [
      "As highlighted on the official DCE departmental page, students of DCE 49 attended the SWITCH2CE programme alongside Assistant Professor Md. Abul Kalam Azad and Associate Professor Dr. Mohammad Abbas Uddin Shiyak.",
      "Note: Exact event day/month is flagged for editorial confirmation.",
    ],
    sourceName: "Official DCE Page (butex.edu.bd/ddce)",
    sourceUrl: "https://www.butex.edu.bd/ddce/",
    verificationStatus: "pending_review",
  },
  {
    slug: "industrial-attachment-viva-l4-t2-archive",
    title: "Industrial Attachment & Comprehensive Viva Notice of DCE Dept. L-4 T-2 (Archive Reference)",
    category: "Administrative",
    date: "2024-09-15",
    summary: "Archival academic notice from BUTEX newsite regarding Level-4 Term-2 industrial attachment and comprehensive viva.",
    body: [
      "Referenced from newsite.butex.edu.bd/academics/academic_details/10 as an example of recurring departmental administrative notices for graduating L-4 T-2 cohorts.",
    ],
    sourceName: "BUTEX Academic Portal",
    sourceUrl: "https://newsite.butex.edu.bd/academics/academic_details/10",
    verificationStatus: "verified",
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: "global-change-award-2025",
    title: "Reception Honouring Dr. Mohammad Abbas Uddin Shiyak — Global Change Award 2025 Winner",
    category: "Achievement",
    date: "2025",
    location: "Stockholm Convention Centre, Sweden & BUTEX Campus, Dhaka",
    description:
      "DCE faculty members hosted a reception honouring Dr. Mohammad Abbas Uddin Shiyak after receiving the Global Change Award 2025 in Stockholm.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "switch2ce-bgmea-2026",
    title: "DCE 49 at SWITCH2CE Circular Economy Programme",
    category: "Workshop",
    date: "2026",
    location: "BGMEA, Dhaka",
    description:
      "Students of DCE 49 participated alongside faculty members in capacity building focused on circular textiles and sustainable chemical management.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "smart-dyeing-industry-exchange-2026",
    title: "SMART DYEING Industry Collaboration Exchanges",
    category: "Industrial Visit",
    date: "2026",
    location: "Impress-Newtex & HAMS Group Head Office",
    description:
      "Research team leads met with industrial technical leaders to explore real-world collaboration for AI-driven closed-loop knit dyeing control.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "dce-44-first-convocation-2025",
    title: "Students of DCE 44 at the 1st Convocation of BUTEX",
    category: "Community",
    date: "2025",
    location: "BUTEX Campus, Dhaka",
    description:
      "Graduating cohort DCE 44 celebrated the milestone of BUTEX's first official convocation ceremony.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "iftar-mahfil-2026",
    title: "Annual Department Iftar Mahfil",
    category: "Community",
    date: "2026",
    location: "BUTEX Premises, Tejgaon, Dhaka",
    description:
      "Faculty members and students gathered at BUTEX premises for the departmental Iftar Mahfil.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
  {
    id: "hof-university-delegation-2024",
    title: "BUTEX Delegation Visit to Hof University of Applied Sciences",
    category: "Seminar",
    date: "2024",
    location: "Hof, Germany",
    description:
      "International academic exchange strengthening ties in sustainable textile chemistry and process engineering.",
    sourceNote: "Referenced from https://www.butex.edu.bd/ddce/",
    verificationStatus: "verified",
  },
];

export const WET_PROCESS_STEPS = [
  {
    id: "desizing",
    step: "01",
    name: "Desizing",
    nameBn: "ডিসাইজিং",
    applicable: "Primarily woven fabrics (containing starch/PVA sizing)",
    purpose: "Removes sizing agents applied to warp yarns prior to weaving so subsequent chemicals penetrate uniformly.",
    chemistry: "Enzymatic (α-amylase for starch), acid, or oxidative (H₂O₂ / persulphate) degradation of water-insoluble starch into soluble sugars.",
    keyParams: "pH, temperature, enzyme/oxidant dose, dwell time, thorough washing",
    note: "Typically omitted for knitted fabrics because knit yarns are generally waxed rather than starch-sized.",
  },
  {
    id: "scouring",
    step: "02",
    name: "Scouring",
    nameBn: "স্কাওয়ারিং",
    applicable: "Natural cellulosic fibres (cotton, bast fibres) & some blends",
    purpose: "Removes natural waxes, pectins, proteins, fats, and mineral impurities to make the fibre hydrophilic and absorbent.",
    chemistry: "Alkaline saponification of fats and emulsification/solubilization of waxes and pectins (or bioscouring with pectinase enzymes).",
    keyParams: "Alkali concentration, wetting/sequestering agents, temperature, rinsing efficiency",
    note: "Synthetic fibres like polyester generally require milder detergent washing rather than harsh alkaline scouring.",
  },
  {
    id: "bleaching",
    step: "03",
    name: "Bleaching",
    nameBn: "ব্লিচিং",
    applicable: "Natural fibres when white or bright/light shades are required",
    purpose: "Destroys natural pigments (e.g., carotenoid/flavonoid chromophores in cotton) to achieve uniform whiteness and prepare for dyeing.",
    chemistry: "Oxidative cleavage of conjugated chromophores, most commonly using stabilized hydrogen peroxide (H₂O₂) under alkaline conditions.",
    keyParams: "pH control, peroxide stabilizer, temperature, catalase/peroxide-killer neutralization",
    note: "Can be combined with scouring in certain knit-processing sequences to reduce water and energy usage.",
  },
  {
    id: "mercerization",
    step: "04",
    name: "Mercerization",
    nameBn: "মার্সারাইজেশন",
    applicable: "Optional / cotton & select cellulosic substrates (where applicable)",
    purpose: "Treats cellulose under tension with concentrated NaOH to swell the fibre cross-section, improving lustre, tensile strength, dimensional stability, and dye uptake.",
    chemistry: "Lattice transformation of Cellulose I → Cellulose II accompanied by increased accessible amorphous regions.",
    keyParams: "High NaOH concentration, tension control, temperature, caustic recovery/neutralization",
    note: "Not required for all fabrics—commonly omitted for loose-structure knits or dark shades where extra cost is unjustified.",
  },
  {
    id: "dyeing",
    step: "05",
    name: "Dyeing",
    nameBn: "ডাইং (রঞ্জন)",
    applicable: "Fibres, yarns, fabrics, or garments",
    purpose: "Imparts uniform, durable colour throughout the textile substrate using dye–fibre affinity and fixation mechanisms.",
    chemistry: "Varies by dye class & fibre: covalent bonding (reactive on cellulose), solid solution (disperse on polyester), ionic (acid on nylon/wool, basic on acrylic), redox vatting (vat/sulphur).",
    keyParams: "Liquor ratio, pH, electrolyte/salt, temperature–time curve, exhaustion & fixation, soaping-off",
    note: "Effective washing-off of unfixed/hydrolysed dye is essential for wet fastness and effluent control.",
  },
  {
    id: "printing",
    step: "06",
    name: "Printing",
    nameBn: "প্রিন্টিং (মুদ্রণ)",
    applicable: "Localized / patterned coloration (alternative or addition to dyeing)",
    purpose: "Applies dye or pigment locally onto fabric surfaces using thickened pastes to produce sharp, durable motifs.",
    chemistry: "Screen/digital/transfer application with thickeners (natural gums or synthetic polymers), pigments + binders, or reactive/disperse dyes fixed by steaming/curing.",
    keyParams: "Paste rheology/viscosity, mesh count, drying, steaming/curing conditions, fixation washing",
    note: "Pigment printing requires no post-washoff when binder-cured properly, lowering water demand, though handle/crocking must be managed.",
  },
  {
    id: "finishing",
    step: "07",
    name: "Finishing",
    nameBn: "ফিনিশিং",
    applicable: "Final value-addition stage (mechanical and/or chemical)",
    purpose: "Tailors aesthetic handle, dimensional stability, and functional performance (softening, crease recovery, water/oil repellency, flame retardancy, antimicrobial, UV protection).",
    chemistry: "Silicone/fatty softeners, crosslinking resins, biopolishing enzymes, fluorocarbon-free DWR polymers, or functional coatings.",
    keyParams: "Wet pick-up, pH, drying/curing temperature, formaldehyde & PFAS compliance (ZDHC MRSL)",
    note: "Mechanical finishes (stentering, compacting, sanforizing, calendaring) often complement chemical finishing.",
  },
];

export const BUTEX_HISTORY = [
  {
    year: "1921",
    title: "Foundation as a Weaving School",
    detail:
      "During British colonial rule, a Weaving School was established in Narinda, Dhaka to deliver artisan-level textile technical education.",
  },
  {
    year: "1950",
    title: "East Pakistan Textile Institute",
    detail:
      "Renamed East Pakistan Textile Institute (following East Bengal Textile Institute phase), offering diploma-level courses in Textile Technology.",
  },
  {
    year: "1960",
    title: "Relocation to Tejgaon Industrial Area",
    detail:
      "Transferred to its current 11.67-acre campus at 92 Shaheed Tajuddin Ahmed Avenue, Tejgaon Industrial Area, Dhaka.",
  },
  {
    year: "1978",
    title: "College of Textile Technology",
    detail:
      "Launched the 4-year B.Sc. in Textile Technology degree in affiliation with the University of Dhaka.",
  },
  {
    year: "2010",
    title: "Bangladesh University of Textiles (BUTEX)",
    detail:
      "Established as a public university on 22 December 2010 by ordinance of the Ministry of Education, creating specialized departments including DCE.",
  },
  {
    year: "2011–Present",
    title: "Postgraduate & Research Expansion",
    detail:
      "Graduate programmes launched in July 2011. Today BUTEX encompasses specialized faculties, 86,800 sq. ft academic/admin space, 15 workshops, and 84,000 sq. ft of laboratories.",
  },
];

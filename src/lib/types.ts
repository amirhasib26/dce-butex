export type Lang = "en" | "bn";

export type VerificationStatus = "verified" | "pending_review";

export interface BilingualText {
  en: string;
  bn: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  designationNote?: string;
  roleCategory: "academic" | "leadership" | "technical";
  education: string[];
  interests: string[];
  bio: string;
  email?: string;
  orcid?: string;
  website?: string;
  profileUrl: string;
  joined?: string;
  highlights?: string[];
  verificationStatus: VerificationStatus;
}

export type ResearchDomainId =
  | "dyes-colour"
  | "chemicals-formulation"
  | "materials-polymers"
  | "process-engineering"
  | "sustainability-environment";

export interface ResearchItem {
  slug: string;
  title: string;
  domain: ResearchDomainId;
  status: "ongoing" | "completed" | "published";
  type: "project" | "publication" | "chapter" | "patent";
  year: string;
  authors: string[];
  venueOrGrant: string;
  doi?: string;
  externalUrl?: string;
  summary: string;
  details: string[];
  keywords: string[];
  verificationStatus: VerificationStatus;
  sourceRef: string;
}

export interface NoticeItem {
  slug: string;
  title: string;
  category: "Academic" | "Administrative" | "Research" | "Event";
  date: string;
  summary: string;
  body: string[];
  sourceName: string;
  sourceUrl: string;
  attachmentUrl?: string;
  verificationStatus: VerificationStatus;
}

export interface EventItem {
  id: string;
  title: string;
  category: "Seminar" | "Workshop" | "Industrial Visit" | "Achievement" | "Exhibition" | "Community";
  date: string;
  location: string;
  description: string;
  sourceNote: string;
  verificationStatus: VerificationStatus;
}

export interface LabDetail {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  overview: string;
  objectives: string[];
  researchApplications: string[];
  academicActivities: string[];
  equipmentVerificationNote: string;
  equipmentCategories: string[];
  safetyProtocols: string[];
  diagramType: "synthesis" | "analytical" | "testing" | "application";
  illustrativeImage: string;
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category:
    | "Colour Chemistry"
    | "Dye Chemistry"
    | "Textile Chemical Processing"
    | "Polymer and Fibre Science"
    | "Chemical Engineering"
    | "Analytical Chemistry"
    | "Environmental Engineering";
  readTime: string;
  level: "Foundational" | "Intermediate" | "Advanced";
  summary: string;
  equations?: { label: string; formula: string; explanation: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  diagramType?: "chromophore" | "cielab" | "reactive-bond" | "wet-process" | "beer-lambert" | "polymer" | "etp";
  references: { label: string; url?: string }[];
  furtherReading: string[];
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export interface CMSState {
  faculty: FacultyMember[];
  research: ResearchItem[];
  notices: NoticeItem[];
  events: EventItem[];
  articles: KnowledgeArticle[];
}

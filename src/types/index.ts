export type EvidenceStrength = "strong" | "moderate" | "weak" | "none" | "insufficient";

export type StudyType =
  | "meta-analysis"
  | "systematic-review"
  | "rct"
  | "cohort"
  | "observational"
  | "case-control"
  | "animal"
  | "in-vitro"
  | "expert-opinion";

export type Verdict =
  | "well-supported"
  | "promising-inconclusive"
  | "not-supported"
  | "mixed-evidence"
  | "insufficient-evidence";

export type EvidenceTier = 1 | 2 | 3 | 4 | 5;

export interface Study {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  studyType: StudyType;
  sampleSize: number;
  duration: string;
  fundingSource?: string;
  isIndustryFunded: boolean;
  doi?: string;
  keyFindings: string;
}

export interface RiskInfo {
  description: string;
  severity: "mild" | "moderate" | "serious";
  frequency: string;
}

export interface EvidenceResult {
  id: string;
  query: string;
  claim: string;
  verdict: Verdict;
  evidenceStrength: EvidenceStrength;
  confidenceScore: number; // 0-100
  summary: string;
  bottomLine: string;
  studies: Study[];
  risks: RiskInfo[];
  caveats: string[];
  lastUpdated: string;
  topic: string;
}

export interface TopicInfo {
  slug: string;
  name: string;
  icon: string;
  description: string;
  questionCount: number;
}

export interface SuggestedQuestion {
  text: string;
  topic: string;
}

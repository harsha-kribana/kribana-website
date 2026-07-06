import type { ConfidenceLevel } from "./provenance";
import type { LocalizedText } from "./i18n";

export type ClaimType =
  | "definition"
  | "capability"
  | "measurement"
  | "comparison"
  | "opinion"
  | "recommendation"
  | "evidence"
  | "policy"
  | "example";

export type Fact = {
  id: string;
  claim: LocalizedText | string;
  claimType: ClaimType;
  confidence: ConfidenceLevel;
  source?: string;
  updatedAt: string;
};

export type FaqItem = {
  id: string;
  question: LocalizedText | string;
  answer: LocalizedText | string;
  factIds?: string[];
};

export type ComparisonRow = {
  feature: LocalizedText | string;
  kribana: LocalizedText | string;
  other: LocalizedText | string;
};

export type Comparison = {
  id: string;
  title: LocalizedText | string;
  versus: string;
  rows: ComparisonRow[];
};

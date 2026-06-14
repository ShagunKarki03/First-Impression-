export type InputMode = "photo" | "text";

export type InsightId =
  | "vibe"
  | "movieCharacter"
  | "guessedCareer"
  | "aesthetic"
  | "mainCharacterEnergy"
  | "celebrityLookalike"
  | "firstDate"
  | "wildcard";

export interface InsightCard {
  id: InsightId;
  title: string;
  answer: string;
  explanation: string;
  icon: string;
}

export interface AnalysisResult {
  summary: string;
  insights: InsightCard[];
}

export interface AnalysisRequest {
  type: InputMode;
  image?: string;
  description?: string;
}

export const INSIGHT_IDS: InsightId[] = [
  "vibe",
  "movieCharacter",
  "guessedCareer",
  "aesthetic",
  "mainCharacterEnergy",
  "celebrityLookalike",
  "firstDate",
  "wildcard",
];

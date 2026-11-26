import { z } from "zod";

export type ConcernLevel = "HIGH_CONCERN" | "NEEDS_REVIEW" | "INSUFFICIENT_EVIDENCE";
export type EvidenceQuality = "READABLE" | "PARTIAL" | "UNREADABLE";
export type UserLanguage = "en" | "hi";

export const SignalItemSchema = z.object({
  code: z.string().min(1),
  label: z.string().min(1),
  explanation: z.string().min(1),
  evidence_excerpt: z.string().nullable(),
});

export type SignalItem = z.infer<typeof SignalItemSchema>;

export const AnalysisResponseSchema = z.object({
  concern: z.enum(["HIGH_CONCERN", "NEEDS_REVIEW", "INSUFFICIENT_EVIDENCE"]),
  headline: z.string().min(1),
  summary: z.string().min(1),
  case_type: z.string().min(1),
  signals: z.array(SignalItemSchema),
  uncertainties: z.array(z.string()),
  immediate_actions: z.array(z.string()),
  follow_up_actions: z.array(z.string()),
  evidence_quality: z.enum(["READABLE", "PARTIAL", "UNREADABLE"]),
  user_language: z.enum(["en", "hi"]),
});

export type AnalysisResponse = z.infer<typeof AnalysisResponseSchema>;

export interface IncidentDraft {
  id: string;
  timestamp: string;
  caseType: string;
  concern: ConcernLevel;
  headline: string;
  summary: string;
  evidenceExcerpt: string;
  userInputSummary: string;
  moneySent: boolean;
  credentialsShared: boolean;
  recommendedActions: string[];
  officialHelpline: string;
  officialPortal: string;
}

export interface StoredAnalysisItem {
  id: string;
  createdAt: string;
  concern: ConcernLevel;
  case_type: string;
  headline: string;
  summary: string;
  user_language: UserLanguage;
  signalsCount: number;
  moneySent: boolean;
}

import type { AnalysisResponse } from "@/types/analysis";
import {
  OFFICIAL_RESOURCES,
  redactSensitiveData,
  sanitizeUrlsToInert,
} from "./safety-engine";

export function createDraft(result: AnalysisResponse, originalText?: string) {
  const hi = result.user_language === "hi";
  const source = originalText
    ? sanitizeUrlsToInert(redactSensitiveData(originalText).slice(0, 500))
    : hi
      ? "स्क्रीनशॉट"
      : "Screenshot";
  const signals = result.signals.map((s) =>
    [s.label, s.explanation, s.evidence_excerpt].filter(Boolean).join("\n"),
  );
  const sections = [
    [
      hi ? "घटना का ड्राफ़्ट" : "Incident draft",
      new Date().toISOString(),
      result.headline,
      result.case_type,
      result.concern,
    ],
    [hi ? "सारांश" : "Summary", result.summary],
    [hi ? "सबूत और संकेत" : "Evidence and warning signs", source, ...signals],
    [hi ? "अनिश्चितताएँ" : "Uncertainties", ...result.uncertainties],
    [
      hi ? "अगले कदम" : "Next steps",
      ...result.immediate_actions,
      ...result.follow_up_actions,
    ],
    [
      hi ? "आधिकारिक सहायता" : "Official assistance",
      OFFICIAL_RESOURCES.national_helpline,
      OFFICIAL_RESOURCES.cybercrime_portal,
    ],
  ];
  return redactSensitiveData(
    sections.map((lines) => lines.join("\n")).join("\n\n"),
  );
}

export function reviewedReport(draft: string) {
  return {
    timestamp: new Date().toISOString(),
    incidentDraft: redactSensitiveData(draft),
    disclaimer:
      "Prepared by the user with ScamSathi AI for incident reporting assistance.",
  };
}

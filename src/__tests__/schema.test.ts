import { describe, it, expect } from "vitest";
import { AnalysisResponseSchema, SignalItemSchema } from "../types/analysis";

describe("Zod Schema Validation", () => {
  it("validates a correctly structured AnalysisResponse", () => {
    const validData = {
      concern: "HIGH_CONCERN",
      headline: "Suspicious Payment Reversal Request",
      summary: "Sender is asking user to enter UPI PIN to receive money.",
      case_type: "QR code or UPI payment manipulation",
      signals: [
        {
          code: "UPI_PIN_RECEIVE_TRAP",
          label: "PIN Required to Receive Trap",
          explanation: "Entering UPI PIN always debits money, never receives.",
          evidence_excerpt: "enter your UPI PIN to claim refund",
        },
      ],
      uncertainties: ["Did not inspect external server status"],
      immediate_actions: ["Never enter your UPI PIN to receive money"],
      follow_up_actions: ["Report to cybercrime.gov.in"],
      evidence_quality: "READABLE",
      user_language: "en",
    };

    const parsed = AnalysisResponseSchema.safeParse(validData);
    expect(parsed.success).toBe(true);
  });

  it("strictly rejects unsupported concern levels like SAFE or LOW_RISK", () => {
    const invalidConcern = {
      concern: "SAFE", // Must NEVER be allowed as per strict spec
      headline: "Everything looks fine",
      summary: "No indicators found",
      case_type: "unknown or ambiguous message",
      signals: [],
      uncertainties: [],
      immediate_actions: [],
      follow_up_actions: [],
      evidence_quality: "READABLE",
      user_language: "en",
    };

    const parsed = AnalysisResponseSchema.safeParse(invalidConcern);
    expect(parsed.success).toBe(false);
  });

  it("validates Hindi user_language tag", () => {
    const hindiData = {
      concern: "NEEDS_REVIEW",
      headline: "संदिग्ध कार्य प्रस्ताव",
      summary: "घर बैठे काम के बदले पहले पैसे मांगने का संकेत।",
      case_type: "job or recruitment fee scam",
      signals: [
        {
          code: "ADVANCE_FEE",
          label: "अग्रिम पंजीकरण शुल्क",
          explanation: "नौकरी के लिए शुल्क मांगना धोखे का सामान्य तरीका है।",
          evidence_excerpt: "999 रुपये रजिस्ट्रेशन फीस",
        },
      ],
      uncertainties: ["कंपनी के पते की जांच नहीं की गई"],
      immediate_actions: ["अज्ञात व्यक्ति को पैसे न भेजें"],
      follow_up_actions: ["आधिकारिक पोर्टल cybercrime.gov.in पर रिपोर्ट करें"],
      evidence_quality: "READABLE",
      user_language: "hi",
    };

    const parsed = AnalysisResponseSchema.safeParse(hindiData);
    expect(parsed.success).toBe(true);
  });

  it("fails if required signal properties are missing", () => {
    const invalidSignal = {
      code: "TEST",
      // label missing
      explanation: "Explanation",
    };

    const parsed = SignalItemSchema.safeParse(invalidSignal);
    expect(parsed.success).toBe(false);
  });
});

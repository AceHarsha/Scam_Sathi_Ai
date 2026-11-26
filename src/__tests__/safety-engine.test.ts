import { describe, it, expect } from "vitest";
import {
  validateImageMagicBytes,
  redactSensitiveData,
  sanitizeUrlsToInert,
  applyDeterministicSafetyLayer,
} from "../lib/safety-engine";
import { AnalysisResponse } from "../types/analysis";

describe("Safety Engine - Image Magic Bytes Validation", () => {
  it("accepts valid PNG magic bytes", () => {
    // 89 50 4E 47 0D 0A 1A 0A
    const pngBuffer = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);
    const result = validateImageMagicBytes(pngBuffer);
    expect(result.valid).toBe(true);
    expect(result.mime).toBe("image/png");
  });

  it("accepts valid JPEG magic bytes", () => {
    // FF D8 FF
    const jpegBuffer = Buffer.from([
      0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01,
    ]);
    const result = validateImageMagicBytes(jpegBuffer);
    expect(result.valid).toBe(true);
    expect(result.mime).toBe("image/jpeg");
  });

  it("accepts valid WebP magic bytes", () => {
    // RIFF .... WEBP
    const webpBuffer = Buffer.from("RIFF1234WEBPVP8 ");
    const result = validateImageMagicBytes(webpBuffer);
    expect(result.valid).toBe(true);
    expect(result.mime).toBe("image/webp");
  });

  it("rejects invalid/non-image buffer like executable or script", () => {
    const scriptBuffer = Buffer.from("<script>alert('xss')</script>");
    const result = validateImageMagicBytes(scriptBuffer);
    expect(result.valid).toBe(false);
    expect(result.error).toContain("Invalid image format");
  });

  it("rejects buffer smaller than 12 bytes", () => {
    const tinyBuffer = Buffer.from([0x01, 0x02]);
    const result = validateImageMagicBytes(tinyBuffer);
    expect(result.valid).toBe(false);
  });
});

describe("Safety Engine - Redaction of Sensitive Numbers", () => {
  it("redacts explicit OTP numbers", () => {
    const input = "Your OTP is 492019 for the bank transfer of Rs 5000.";
    const redacted = redactSensitiveData(input);
    expect(redacted).not.toContain("492019");
    expect(redacted).toContain("[REDACTED-PIN]");
  });

  it("redacts 16-digit card numbers", () => {
    const input = "Card number 4111 2222 3333 4444 entered by victim.";
    const redacted = redactSensitiveData(input);
    expect(redacted).not.toContain("4111 2222 3333 4444");
    expect(redacted).toContain("[REDACTED-CARD]");
  });

  it("redacts 12-digit Aadhaar numbers", () => {
    const input = "Aadhaar number 1234 5678 9012 submitted.";
    const redacted = redactSensitiveData(input);
    expect(redacted).not.toContain("1234 5678 9012");
    expect(redacted).toContain("[REDACTED-ID]");
  });
});

describe("Safety Engine - Inert URL Sanitization", () => {
  it("converts live URLs into inert defanged strings", () => {
    const input = "Please visit https://sbi-fake-kyc.example/login to verify.";
    const inert = sanitizeUrlsToInert(input);
    expect(inert).not.toContain("https://");
    expect(inert).toContain("[Suspicious Link: hxxp://sbi-fake-kyc.example/login]");
  });
});

describe("Safety Engine - Deterministic Safety Layer", () => {
  const mockBaseResponse: AnalysisResponse = {
    concern: "HIGH_CONCERN",
    headline: "Deceptive Bank Impersonation",
    summary: "Urgent threat warning about account suspension with OTP 889211.",
    case_type: "Bank or KYC impersonation",
    signals: [
      {
        code: "URGENCY",
        label: "Artificial Urgency",
        explanation: "Threatens 15 min deadline",
        evidence_excerpt: "Account blocked in 15 mins",
      },
    ],
    uncertainties: ["Cannot verify caller ID"],
    immediate_actions: ["Do not click link"],
    follow_up_actions: ["Notify bank"],
    evidence_quality: "READABLE",
    user_language: "en",
  };

  it("overrides concern to INSUFFICIENT_EVIDENCE if evidence is UNREADABLE and no signals", () => {
    const unreadable: AnalysisResponse = {
      ...mockBaseResponse,
      concern: "HIGH_CONCERN",
      signals: [],
      evidence_quality: "UNREADABLE",
    };

    const finalized = applyDeterministicSafetyLayer(unreadable, {});
    expect(finalized.concern).toBe("INSUFFICIENT_EVIDENCE");
  });

  it("injects urgent 1930 and bank freeze when moneySent is true", () => {
    const finalized = applyDeterministicSafetyLayer(mockBaseResponse, {
      moneySent: true,
      userLanguage: "en",
    });

    expect(finalized.immediate_actions.some((a) => a.includes("1930"))).toBe(true);
    expect(finalized.immediate_actions.some((a) => a.toLowerCase().includes("bank"))).toBe(true);
  });

  it("injects Hindi guidance for 1930 and bank when userLanguage is hi and moneySent is true", () => {
    const finalized = applyDeterministicSafetyLayer(mockBaseResponse, {
      moneySent: true,
      userLanguage: "hi",
    });

    expect(finalized.immediate_actions.some((a) => a.includes("1930"))).toBe(true);
    expect(finalized.immediate_actions.some((a) => a.includes("बैंक"))).toBe(true);
  });

  it("ensures cybercrime.gov.in is always present in follow_up_actions", () => {
    const finalized = applyDeterministicSafetyLayer(mockBaseResponse, {});
    expect(finalized.follow_up_actions.some((a) => a.includes("cybercrime.gov.in"))).toBe(true);
  });

  it("redacts sensitive data in summary", () => {
    const finalized = applyDeterministicSafetyLayer(mockBaseResponse, {});
    expect(finalized.summary).not.toContain("889211");
    expect(finalized.summary).toContain("[REDACTED-PIN]");
  });
});

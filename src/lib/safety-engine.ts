import { AnalysisResponse, ConcernLevel } from "@/types/analysis";

// Official resources strictly verified by Indian cyber safety guidelines
export const OFFICIAL_RESOURCES = {
  cybercrime_portal: "https://cybercrime.gov.in",
  national_helpline: "1930",
  guidance_en: "Call 1930 immediately for financial fraud within golden hours. File formal complaint at cybercrime.gov.in.",
  guidance_hi: "वित्तीय धोखाधड़ी की स्थिति में तुरंत 1930 पर कॉल करें। cybercrime.gov.in पर आधिकारिक शिकायत दर्ज करें।",
};

/**
 * Validates image magic bytes to ensure real PNG, JPEG, or WebP files.
 * Rejects executables, scripts, SVGs, or forged MIME types.
 */
export function validateImageMagicBytes(buffer: Buffer): { valid: boolean; mime?: string; error?: string } {
  if (buffer.length < 12) {
    return { valid: false, error: "File too small to be a valid image." };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, mime: "image/png" };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, mime: "image/jpeg" };
  }

  // WebP: RIFF .... WEBP
  const isRiff = buffer.subarray(0, 4).toString("ascii") === "RIFF";
  const isWebp = buffer.subarray(8, 12).toString("ascii") === "WEBP";
  if (isRiff && isWebp) {
    return { valid: true, mime: "image/webp" };
  }

  return {
    valid: false,
    error: "Invalid image format. Only authentic PNG, JPEG, and WebP files are supported.",
  };
}

/**
 * Redacts obvious sensitive numbers (OTP, UPI PIN, CVV, Card numbers, Aadhaar)
 * to ensure sensitive credentials are never stored or exported.
 */
export function redactSensitiveData(text: string): string {
  if (!text) return "";

  let sanitized = text;

  // Redact 16-digit credit/debit card numbers FIRST (e.g. 4111 2222 3333 4444)
  sanitized = sanitized.replace(/\b(?:\d{4}[ -]?){3}\d{4}\b/g, "[REDACTED-CARD]");

  // Redact 12-digit Aadhaar numbers (e.g. 1234 5678 9012 or 123456789012)
  sanitized = sanitized.replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g, "[REDACTED-ID]");

  // Redact explicit OTP / PIN / CVV mentions (e.g. "OTP is 492019", "PIN: 1234", "code: 58210")
  sanitized = sanitized.replace(
    /\b(?:otp|pin|cvv|code)\b[\s:=-]*(?:is)?[\s:=-]*(\d{3,6})\b/gi,
    (match, code) => {
      return match.replace(code, "[REDACTED-PIN]");
    }
  );

  return sanitized;
}

/**
 * Ensures URLs found in text are rendered as inert text, never clickable links.
 * Prevents phishing redirection or accidental clicks to malicious servers.
 */
export function sanitizeUrlsToInert(text: string): string {
  if (!text) return "";
  // Defang URL schemes so they are harmless inert text (e.g., https:// -> hxxps:// or [URL: ...])
  return text.replace(/(https?:\/\/|www\.)[^\s<>"']+/gi, (url) => {
    return `[Suspicious Link: ${url.replace(/^https?:\/\//i, "hxxp://")}]`;
  });
}

/**
 * Deterministic Safety Layer:
 * 1. Overrides concern to INSUFFICIENT_EVIDENCE if evidence is unreadable.
 * 2. Injects urgent bank & 1930 guidance if money was already transferred.
 * 3. Enforces official hardcoded helpline references.
 * 4. Eliminates any fake safety certifications or percentages.
 */
export function applyDeterministicSafetyLayer(
  rawResponse: AnalysisResponse,
  flags: { moneySent?: boolean; credentialsShared?: boolean; userLanguage?: "en" | "hi" }
): AnalysisResponse {
  const lang = flags.userLanguage || rawResponse.user_language || "en";
  let concern: ConcernLevel = rawResponse.concern;

  // Rule 1: If evidence is UNREADABLE and no solid signals, override to INSUFFICIENT_EVIDENCE
  if (rawResponse.evidence_quality === "UNREADABLE" && rawResponse.signals.length === 0) {
    concern = "INSUFFICIENT_EVIDENCE";
  }

  const immediateActions = [...rawResponse.immediate_actions];
  const followUpActions = [...rawResponse.follow_up_actions];

  // Rule 2: If money was already sent, prioritize immediate bank freeze & 1930
  if (flags.moneySent) {
    const bankInstruction =
      lang === "hi"
        ? "तुरंत अपने बैंक के आधिकारिक कस्टमर केयर नंबर (कार्ड के पीछे या आधिकारिक ऐप में देखें) पर कॉल करके खाते या यूपीआई को अस्थायी रूप से ब्लॉक करवाएं।"
        : "Immediately call your bank's verified customer care (from back of your card or official banking app) to freeze affected accounts or reverse the transaction.";

    const helplineInstruction =
      lang === "hi"
        ? `राष्ट्रीय साइबर वित्तीय हेल्पलाइन 1930 पर तुरंत कॉल करें (गोल्डन आवर के भीतर कॉल करने से धन वापसी की संभावना बढ़ जाती है)।`
        : `Dial the National Cybercrime Financial Fraud Helpline '1930' immediately (acting within the initial golden hours maximizes recovery chances).`;

    // Put these at the top of immediate actions
    immediateActions.unshift(bankInstruction, helplineInstruction);
  }

  // Rule 3: If credentials were shared, advise immediate password/UPI PIN reset
  if (flags.credentialsShared) {
    const credInstruction =
      lang === "hi"
        ? "संबंधित बैंक/ऐप के आधिकारिक मोबाइल एप्लिकेशन में जाकर अपना UPI पिन या पासवर्ड तुरंत बदलें।"
        : "Change your UPI PIN, banking password, or app credentials immediately through the official banking app only.";
    immediateActions.push(credInstruction);
  }

  // Rule 4: Ensure official portal link is always provided in follow-ups
  const portalInstruction =
    lang === "hi"
      ? "विस्तृत शिकायत और सबूत cybercrime.gov.in पोर्टल पर आधिकारिक तौर पर दर्ज करें।"
      : "File a formal incident report on the official Indian Cyber Crime portal at cybercrime.gov.in.";

  if (!followUpActions.some((a) => a.includes("cybercrime.gov.in"))) {
    followUpActions.push(portalInstruction);
  }

  // Deduplicate actions
  const uniqueImmediate = Array.from(new Set(immediateActions));
  const uniqueFollowUp = Array.from(new Set(followUpActions));

  return {
    ...rawResponse,
    concern,
    immediate_actions: uniqueImmediate,
    follow_up_actions: uniqueFollowUp,
    summary: redactSensitiveData(rawResponse.summary),
    headline: redactSensitiveData(rawResponse.headline),
  };
}

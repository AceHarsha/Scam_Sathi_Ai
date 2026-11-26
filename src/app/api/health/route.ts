import { NextResponse } from "next/server";
import { isGeminiConfigured, getGeminiModel } from "@/lib/gemini";

import { MAX_FILE_BYTES, MAX_TEXT_CHARS, IMAGE_TYPES } from "@/lib/limits";
import { OFFICIAL_RESOURCES } from "@/lib/safety-engine";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isGeminiConfigured();
  const model = getGeminiModel();

  return NextResponse.json({
    status: "ok",
    app: "ScamSathi AI",
    version: "MVP 1.0",
    geminiConfigured: configured,
    model,
    limits: {
      maxFileSizeMB: MAX_FILE_BYTES / (1024 * 1024),
      maxTextChars: MAX_TEXT_CHARS,
      supportedMimeTypes: IMAGE_TYPES,
    },
    officialResources: {
      financialFraudHelpline: OFFICIAL_RESOURCES.national_helpline,
      cybercrimePortal: OFFICIAL_RESOURCES.cybercrime_portal,
    },
  });
}

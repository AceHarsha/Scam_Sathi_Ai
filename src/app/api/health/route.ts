import { NextResponse } from "next/server";
import { isGeminiConfigured, getGeminiModel } from "@/lib/gemini";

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
      maxFileSizeMB: 4,
      maxTextChars: 10000,
      supportedMimeTypes: ["image/png", "image/jpeg", "image/webp"],
    },
    officialResources: {
      financialFraudHelpline: "1930",
      cybercrimePortal: "https://cybercrime.gov.in",
    },
  });
}

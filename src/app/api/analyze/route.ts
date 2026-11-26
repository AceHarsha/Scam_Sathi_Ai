import { NextRequest, NextResponse } from "next/server";
import { isGeminiConfigured, analyzeMessageWithGemini } from "@/lib/gemini";
import {
  validateImageMagicBytes,
  applyDeterministicSafetyLayer,
} from "@/lib/safety-engine";
import { UserLanguage } from "@/types/analysis";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB
const MAX_TEXT_LENGTH = 10000;

export async function POST(req: NextRequest) {
  try {
    // Check if Gemini API key is configured
    if (!isGeminiConfigured()) {
      return NextResponse.json(
        {
          error:
            "Gemini API key is not configured. Please add GEMINI_API_KEY to your .env.local file or server environment variables.",
          code: "GEMINI_NOT_CONFIGURED",
          setupInstructions: {
            step1: "Get a free Gemini API key from Google AI Studio: https://aistudio.google.com/apikey",
            step2: "Create or edit .env.local in the project root directory.",
            step3: "Add GEMINI_API_KEY=your_key_here and GEMINI_MODEL=gemini-2.5-flash",
            step4: "Restart the application server.",
          },
        },
        { status: 503 }
      );
    }

    // Verify content type is multipart/form-data
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        {
          error: "Request must be multipart/form-data containing 'text' or 'image' file.",
          code: "INVALID_CONTENT_TYPE",
        },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const text = (formData.get("text") as string) || "";
    const context = (formData.get("context") as string) || "";
    const userLanguage = ((formData.get("language") as string) || "en") as UserLanguage;
    const moneySent = formData.get("moneySent") === "true";
    const credentialsShared = formData.get("credentialsShared") === "true";

    const imageFile = formData.get("image") as File | null;

    // Validate inputs: At least one input required
    if (!text.trim() && (!imageFile || imageFile.size === 0)) {
      return NextResponse.json(
        {
          error: "Please provide either message text or a screenshot to analyze.",
          code: "MISSING_INPUT",
        },
        { status: 400 }
      );
    }

    // Validate text length
    if (text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json(
        {
          error: `Message text exceeds maximum length of ${MAX_TEXT_LENGTH} characters.`,
          code: "TEXT_TOO_LONG",
        },
        { status: 400 }
      );
    }

    let imageBuffer: Buffer | undefined;
    let validatedMimeType: string | undefined;

    // Validate image if provided
    if (imageFile && imageFile.size > 0) {
      if (imageFile.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          {
            error: `Image size exceeds the maximum allowed limit of 4 MB. Current size: ${(
              imageFile.size /
              (1024 * 1024)
            ).toFixed(2)} MB.`,
            code: "FILE_TOO_LARGE",
          },
          { status: 400 }
        );
      }

      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Validate magic bytes to verify actual image format
      const validation = validateImageMagicBytes(buffer);
      if (!validation.valid || !validation.mime) {
        return NextResponse.json(
          {
            error:
              validation.error ||
              "Unsupported or corrupted image. Only authentic PNG, JPEG, and WebP files are accepted.",
            code: "INVALID_IMAGE_FORMAT",
          },
          { status: 400 }
        );
      }

      imageBuffer = buffer;
      validatedMimeType = validation.mime;
    }

    // Execute real Gemini multimodal analysis
    const rawAnalysis = await analyzeMessageWithGemini({
      text: text.trim() || undefined,
      imageBuffer,
      imageMimeType: validatedMimeType,
      userContext: context.trim() || undefined,
      moneySent,
      credentialsShared,
      userLanguage,
    });

    // Pass through deterministic safety layer:
    // - Enforces unreadable evidence fallbacks
    // - Guarantees urgent bank freeze and 1930 helpline if money was sent
    // - Redacts sensitive numbers (OTP, PIN, cards)
    // - Sanitizes URLs to inert text
    const finalizedAnalysis = applyDeterministicSafetyLayer(rawAnalysis, {
      moneySent,
      credentialsShared,
      userLanguage,
    });

    return NextResponse.json(finalizedAnalysis);
  } catch (error: any) {
    console.error("Error processing scam analysis request:", error);

    if (error.message === "GEMINI_API_KEY_MISSING") {
      return NextResponse.json(
        {
          error: "Gemini API key is not configured.",
          code: "GEMINI_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    if (error.message === "SCHEMA_VALIDATION_FAILED" || error.message === "INVALID_MODEL_JSON") {
      return NextResponse.json(
        {
          error:
            "The AI model returned an unexpected structure. Please retry your analysis.",
          code: "AI_OUTPUT_VALIDATION_ERROR",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        error:
          "An error occurred while analyzing the evidence. Please check your network and retry.",
        code: "ANALYSIS_FAILED",
      },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import sharp from "sharp";
import { analyzeMessageWithGemini, isGeminiConfigured } from "@/lib/gemini";
import { AnalysisError } from "@/lib/analysis-error";
import {
  MAX_FILE_BYTES,
  MAX_TEXT_CHARS,
  MAX_CONTEXT_CHARS,
} from "@/lib/limits";
import {
  applyDeterministicSafetyLayer,
  validateImageMagicBytes,
} from "@/lib/safety-engine";

export const dynamic = "force-dynamic";
export const maxDuration = 120;
const bodyLimit = MAX_FILE_BYTES + 96 * 1024;
let active = 0;
let recentCalls: number[] = [];

async function readForm(req: Request) {
  const type = req.headers.get("content-type") || "";
  if (!type.startsWith("multipart/form-data") || !req.body) {
    throw new AnalysisError(
      400,
      "INVALID_CONTENT_TYPE",
      "Please submit text or a screenshot using the form.",
    );
  }
  const tooLarge = new AnalysisError(
    413,
    "BODY_TOO_LARGE",
    "The upload exceeds the request size limit.",
  );
  if (Number(req.headers.get("content-length")) > bodyLimit) throw tooLarge;
  let bytes = 0;
  const stream = req.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        if (bytes > bodyLimit) throw tooLarge;
        controller.enqueue(chunk);
      },
    }),
    { signal: AbortSignal.any([req.signal, AbortSignal.timeout(15_000)]) },
  );
  try {
    return await new Response(stream, {
      headers: { "content-type": type },
    }).formData();
  } catch {
    if (bytes > bodyLimit) throw tooLarge;
    throw new AnalysisError(
      400,
      "INVALID_FORM",
      "The upload was interrupted or unreadable.",
    );
  }
}

function field(form: FormData, key: string, fallback = "") {
  const value = form.get(key) ?? fallback;
  if (typeof value !== "string" || form.getAll(key).length > 1) {
    throw new AnalysisError(400, "INVALID_FIELD", "Unexpected form field.");
  }
  return value;
}

async function readScreenshot(file: File) {
  if (file.size > MAX_FILE_BYTES)
    throw new AnalysisError(
      400,
      "FILE_TOO_LARGE",
      "Choose an image up to 4 MB.",
    );
  const bytes = Buffer.from(await file.arrayBuffer());
  const signature = validateImageMagicBytes(bytes);
  const invalid = new AnalysisError(
    400,
    "INVALID_IMAGE_FORMAT",
    "Choose a readable PNG, JPEG or WebP screenshot, up to 16 megapixels.",
  );
  if (
    !signature.valid ||
    (file.type &&
      file.type !== "application/octet-stream" &&
      file.type.replace("image/jpg", "image/jpeg") !== signature.mime)
  )
    throw invalid;
  try {
    // Fully decode once, apply orientation, strip metadata and bound provider payload size.
    return await sharp(bytes, {
      limitInputPixels: 16_000_000,
      failOn: "warning",
    })
      .rotate()
      .resize({
        width: 2560,
        height: 2560,
        fit: "inside",
        withoutEnlargement: true,
      })
      .flatten({ background: "white" })
      .jpeg({ quality: 90 })
      .toBuffer();
  } catch {
    throw invalid;
  }
}

async function analyze(req: Request) {
  if (!isGeminiConfigured())
    throw new AnalysisError(
      503,
      "GEMINI_NOT_CONFIGURED",
      "The operator needs to configure the Gemini API key.",
    );
  const form = await readForm(req);
  const text = field(form, "text");
  const userContext = field(form, "context");
  const userLanguage = field(form, "language", "en");
  const money = field(form, "moneySent", "false");
  const credentials = field(form, "credentialsShared", "false");
  const image = form.get("image");
  if (
    (userLanguage !== "en" && userLanguage !== "hi") ||
    ![money, credentials].every((v) => ["true", "false"].includes(v)) ||
    typeof image === "string" ||
    form.getAll("image").length > 1
  ) {
    throw new AnalysisError(
      400,
      "INVALID_FIELD",
      "Check the language, options and image field.",
    );
  }
  if (text.length > MAX_TEXT_CHARS)
    throw new AnalysisError(
      400,
      "TEXT_TOO_LONG",
      "Message exceeds 10,000 characters.",
    );
  if (userContext.length > MAX_CONTEXT_CHARS)
    throw new AnalysisError(
      400,
      "CONTEXT_TOO_LONG",
      "Context exceeds 2,000 characters.",
    );
  if (!text.trim() && !image?.size)
    throw new AnalysisError(
      400,
      "MISSING_INPUT",
      "Add a message or screenshot.",
    );
  const imageBuffer = image ? await readScreenshot(image) : undefined;
  const now = Date.now();
  recentCalls = recentCalls.filter((time) => time > now - 60_000);
  if (recentCalls.length >= 20)
    throw new AnalysisError(
      429,
      "BUSY",
      "The service is busy. Try again in a minute.",
    );
  recentCalls.push(now);
  const flags = {
    userLanguage,
    moneySent: money === "true",
    credentialsShared: credentials === "true",
  } as const;
  const result = await analyzeMessageWithGemini({
    text: text.trim(),
    userContext,
    imageBuffer,
    imageMimeType: imageBuffer ? "image/jpeg" : undefined,
    signal: req.signal,
    ...flags,
  });
  return applyDeterministicSafetyLayer(result, flags);
}

export async function POST(req: Request) {
  const headers = { "Cache-Control": "no-store" };
  if (active >= 4)
    return NextResponse.json(
      {
        code: "BUSY",
        error: "All analysis slots are in use. Try again shortly.",
      },
      { status: 429, headers },
    );
  active++;
  try {
    return NextResponse.json(await analyze(req), { headers });
  } catch (error) {
    const failure =
      error instanceof AnalysisError
        ? error
        : new AnalysisError(
            500,
            "ANALYSIS_FAILED",
            "Analysis could not be completed.",
          );
    return NextResponse.json(
      {
        error: failure.message,
        code: failure.code,
        ...(failure.code === "GEMINI_NOT_CONFIGURED" && {
          setupInstructions: {
            step1: "Create a Gemini API key in Google AI Studio.",
            step2:
              "Set GEMINI_API_KEY in the server environment or .env.local.",
            step3:
              "Optionally set GEMINI_MODEL to a multimodal model available to this account.",
            step4: "Restart the server.",
          },
        }),
      },
      { status: failure.status, headers },
    );
  } finally {
    active--;
  }
}

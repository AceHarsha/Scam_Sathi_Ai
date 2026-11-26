export class AnalysisError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function invalidOutput() {
  return new AnalysisError(
    502,
    "AI_OUTPUT_VALIDATION_ERROR",
    "The AI returned an incomplete or inconsistent analysis. Please try again.",
  );
}

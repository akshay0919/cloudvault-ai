const FALLBACK_ERROR_MESSAGE = "Something went wrong. Please try again."

export function getErrorMessage(error: unknown, fallback = FALLBACK_ERROR_MESSAGE) {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === "string" && error) return error
  return fallback
}

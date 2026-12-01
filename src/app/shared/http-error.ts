import { HttpErrorResponse } from '@angular/common/http';

/** Builds a message for the user from an API error, without exposing technical details. */
export function errorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof HttpErrorResponse)) {
    return fallback;
  }
  if (error.status === 0) {
    return 'Cannot reach the server. Check your connection and try again.';
  }
  // ASP.NET Identity returns a list of { code, description } on register.
  if (Array.isArray(error.error)) {
    const descriptions = error.error
      .map((item: { description?: unknown }) => item?.description)
      .filter((text): text is string => typeof text === 'string');
    if (descriptions.length) {
      return descriptions.join(' ');
    }
  }
  return fallback;
}

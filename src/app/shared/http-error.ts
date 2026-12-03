import { HttpErrorResponse } from '@angular/common/http';

/**
 * Builds a message for the user from an API error, without exposing technical details.
 * `unreachable` is shown when there is no answer at all (offline, server down).
 */
export function errorMessage(error: unknown, fallback: string, unreachable: string): string {
  if (!(error instanceof HttpErrorResponse)) {
    return fallback;
  }
  if (error.status === 0) {
    return unreachable;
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

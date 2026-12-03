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

/** The `code` the API puts in some error bodies (`locked_out`, `too_many_requests`…), or null. */
export function apiErrorCode(error: unknown): string | null {
  if (!(error instanceof HttpErrorResponse) || !error.error || typeof error.error !== 'object') {
    return null;
  }
  const code = (error.error as { code?: unknown }).code;
  return typeof code === 'string' ? code : null;
}

/** For 429 answers: the account is locked, or this address sent too many requests. Null otherwise. */
export function tooManyMessage(error: unknown, texts: { lockedOut: string; tooManyAttempts: string }): string | null {
  if (!(error instanceof HttpErrorResponse) || error.status !== 429) {
    return null;
  }
  return apiErrorCode(error) === 'locked_out' ? texts.lockedOut : texts.tooManyAttempts;
}

/** The codes of an ASP.NET Identity error list (`InvalidToken`, `PasswordMismatch`…). */
export function identityErrorCodes(error: unknown): string[] {
  if (!(error instanceof HttpErrorResponse) || !Array.isArray(error.error)) {
    return [];
  }
  return error.error
    .map((item: { code?: unknown }) => item?.code)
    .filter((code): code is string => typeof code === 'string');
}

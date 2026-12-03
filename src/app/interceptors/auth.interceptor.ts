import { HttpErrorResponse, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { AuthService } from '../services/auth.service';
import { ServerStatusService } from '../services/server-status.service';

const API = `${environment.apiUrl}/api/`;
const AUTH = `${API}auth/`;

/**
 * For requests to our API: watches for a slow (sleeping) server and, when the short-lived session cookie
 * has expired, renews it once and repeats the request. If it cannot be renewed, the session is over.
 * The cookies travel by themselves: the API is on the app's own origin.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(API)) {
    return next(req);
  }

  const auth = inject(AuthService);
  const serverStatus = inject(ServerStatusService);

  return serverStatus.track(next(req)).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401 || !renewable(req)) {
        return throwError(() => error);
      }
      return auth.refresh().pipe(
        catchError(() => {
          auth.sessionExpired();
          return throwError(() => error);
        }),
        switchMap(() => serverStatus.track(next(req)))
      );
    })
  );
};

/** A 401 from login, register or refresh itself is an answer, not an expired session. */
function renewable(req: HttpRequest<unknown>): boolean {
  return !req.url.startsWith(AUTH) || req.url === `${AUTH}me`;
}

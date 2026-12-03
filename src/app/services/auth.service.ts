import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, map, Observable, of, shareReplay, tap } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { LoginRequest, RegisterRequest, ServerFeatures, UserInfo } from '../models/auth';

/**
 * Only a hint that this browser has a session, so the app can open straight on the user's pages.
 * The session itself lives in HttpOnly cookies that scripts cannot read; the API has the last word.
 */
const SESSION_HINT_KEY = 'session';
/** Where the token was kept before the session moved to cookies. */
const LEGACY_TOKEN_KEY = 'authToken';
/** Pages that make no sense without a session. */
const PRIVATE_PAGES = ['/task', '/profile', '/analytics'];

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${environment.apiUrl}/api/auth`;
  private readonly hasSession = signal(localStorage.getItem(SESSION_HINT_KEY) === '1');
  private readonly currentUser = signal<UserInfo | null>(null);
  private refreshing: Observable<UserInfo> | null = null;
  private features$: Observable<ServerFeatures> | null = null;

  /** True while this browser has a session (it renews itself while in use). */
  readonly isLoggedIn = this.hasSession.asReadonly();
  /** Name, email and verification of the user, once loaded. */
  readonly user = this.currentUser.asReadonly();

  constructor() {
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }

  register(data: RegisterRequest): Observable<UserInfo> {
    return this.http.post<UserInfo>(`${this.apiUrl}/register`, data).pipe(tap(user => this.startSession(user)));
  }

  login(data: LoginRequest): Observable<UserInfo> {
    return this.http.post<UserInfo>(`${this.apiUrl}/login`, data).pipe(tap(user => this.startSession(user)));
  }

  /** Signs in to a new demo account of its own, with sample tasks in the user's language. */
  demo(language: string): Observable<UserInfo> {
    return this.http.post<UserInfo>(`${this.apiUrl}/demo`, { language }).pipe(tap(user => this.startSession(user)));
  }

  /** Loads the user from the API (renewing the session first if needed). */
  loadUser(): Observable<UserInfo> {
    return this.http.get<UserInfo>(`${this.apiUrl}/me`).pipe(tap(user => this.currentUser.set(user)));
  }

  /** Updates the user after a change made elsewhere (profile). */
  setUser(user: UserInfo): void {
    this.currentUser.set(user);
  }

  /**
   * Asks for new session cookies. Concurrent callers share one request, because each refresh token
   * works only once.
   */
  refresh(): Observable<UserInfo> {
    this.refreshing ??= this.http.post<UserInfo>(`${this.apiUrl}/refresh`, null).pipe(
      tap(user => this.startSession(user)),
      finalize(() => (this.refreshing = null)),
      shareReplay({ bufferSize: 1, refCount: false })
    );
    return this.refreshing;
  }

  logout(): void {
    // The API revokes the session and clears the cookies; locally it ends at once either way
    this.http.post(`${this.apiUrl}/logout`, null).subscribe({ error: () => undefined });
    this.endSession();
  }

  /** The session could not be renewed: forget it and, on a private page, go to the login page. */
  sessionExpired(): void {
    this.endSession();
    const path = this.router.url.split(/[?#]/)[0];
    if (PRIVATE_PAGES.some(page => path === page || path.startsWith(`${page}/`))) {
      this.router.navigate(['/login'], { queryParams: { expired: 1 } });
    }
  }

  /** Forgets the session in this browser, without calling the API (it is already gone there). */
  endSession(): void {
    localStorage.removeItem(SESSION_HINT_KEY);
    this.hasSession.set(false);
    this.currentUser.set(null);
  }

  isAuthenticated(): boolean {
    return this.hasSession();
  }

  /** What the server supports, asked once. Assumes no email if the server cannot say. */
  features(): Observable<ServerFeatures> {
    this.features$ ??= this.http.get<ServerFeatures>(`${this.apiUrl}/features`).pipe(
      catchError(() => {
        this.features$ = null;
        return of({ email: false });
      }),
      shareReplay(1)
    );
    return this.features$;
  }

  forgotPassword(email: string, language: string): Observable<void> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email, language }).pipe(map(() => undefined));
  }

  resetPassword(userId: string, token: string, newPassword: string): Observable<void> {
    return this.http.post(`${this.apiUrl}/reset-password`, { userId, token, newPassword }).pipe(map(() => undefined));
  }

  confirmEmail(userId: string, token: string): Observable<void> {
    return this.http.post(`${this.apiUrl}/confirm-email`, { userId, token }).pipe(
      tap(() => {
        const user = this.currentUser();
        if (user) {
          this.currentUser.set({ ...user, emailConfirmed: true });
        }
      }),
      map(() => undefined)
    );
  }

  private startSession(user: UserInfo): void {
    localStorage.setItem(SESSION_HINT_KEY, '1');
    this.hasSession.set(true);
    this.currentUser.set(user);
  }
}

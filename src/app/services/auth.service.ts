import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { LoginRequest, LoginResponse, RegisterRequest, UserInfo } from '../models/auth';

const TOKEN_KEY = 'authToken';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api/auth`;
  private readonly token = signal<string | null>(readStoredToken());

  /** True while a non-expired token is stored. */
  readonly isLoggedIn = computed(() => this.token() !== null);

  /** Name, email and expiry read from the token, or null when logged out. */
  readonly user = computed<UserInfo | null>(() => {
    const token = this.token();
    const claims = token ? readClaims(token) : null;
    if (!claims) {
      return null;
    }
    return {
      name: typeof claims['name'] === 'string' ? claims['name'] : '',
      email: typeof claims['email'] === 'string' ? claims['email'] : '',
      expiresAt: typeof claims['exp'] === 'number' ? new Date(claims['exp'] * 1000) : null
    };
  });

  register(data: RegisterRequest): Observable<void> {
    return this.http.post<unknown>(`${this.apiUrl}/register`, data).pipe(map(() => undefined));
  }

  login(data: LoginRequest): Observable<void> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data).pipe(
      tap(({ token }) => {
        localStorage.setItem(TOKEN_KEY, token);
        this.token.set(token);
      }),
      map(() => undefined)
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
  }

  /** Returns the token, or null (and logs out) once it has expired. */
  getToken(): string | null {
    const token = this.token();
    if (token && isExpired(token)) {
      this.logout();
      return null;
    }
    return token;
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }
}

function readStoredToken(): string | null {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && isExpired(token)) {
    localStorage.removeItem(TOKEN_KEY);
    return null;
  }
  return token;
}

/** Decodes the token payload (not verified: the API does that). Null if unreadable. */
function readClaims(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
    const claims: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return claims && typeof claims === 'object' ? (claims as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Reads the `exp` claim. A token that cannot be read counts as expired. */
export function isExpired(token: string): boolean {
  const claims = readClaims(token);
  if (!claims) {
    return true;
  }
  const exp = claims['exp'];
  return typeof exp === 'number' && exp * 1000 <= Date.now();
}

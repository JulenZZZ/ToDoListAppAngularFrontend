import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authGuard, guestGuard } from './auth.guard';

describe('auth guards', () => {
  let loggedIn: boolean;

  beforeEach(() => {
    loggedIn = false;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { isAuthenticated: () => loggedIn } }
      ]
    });
  });

  function run(guard: CanActivateFn) {
    return TestBed.runInInjectionContext(() => guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));
  }

  function urlOf(result: unknown): string {
    return TestBed.inject(Router).serializeUrl(result as UrlTree);
  }

  it('authGuard sends visitors to the login page', () => {
    expect(urlOf(run(authGuard))).toBe('/login');
  });

  it('authGuard lets logged-in users through', () => {
    loggedIn = true;
    expect(run(authGuard)).toBeTrue();
  });

  it('guestGuard sends logged-in users to their tasks', () => {
    loggedIn = true;
    expect(urlOf(run(guestGuard))).toBe('/task');
  });

  it('guestGuard lets visitors through', () => {
    expect(run(guestGuard)).toBeTrue();
  });
});

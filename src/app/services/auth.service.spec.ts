import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { fakeToken, MOCK_LOGIN, MOCK_REGISTER, MOCK_USER } from '../testing/mocks/user.mock';
import { AuthService, isExpired } from './auth.service';

describe('AuthService', () => {
  const api = `${environment.apiUrl}/api/auth`;
  let http: HttpTestingController | undefined;

  function setup(): AuthService {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AuthService);
  }

  beforeEach(() => {
    localStorage.clear();
    http = undefined;
  });
  afterEach(() => {
    http?.verify();
    localStorage.clear();
  });

  it('stores the token after login and reports the user as logged in', () => {
    const service = setup();
    const token = fakeToken(3600);

    service.login(MOCK_LOGIN).subscribe();
    const req = http!.expectOne(`${api}/login`);
    expect(req.request.method).toBe('POST');
    req.flush({ token });

    expect(localStorage.getItem('authToken')).toBe(token);
    expect(service.isLoggedIn()).toBeTrue();
    expect(service.getToken()).toBe(token);
  });

  it('reads the name and email from the token, accents included', () => {
    localStorage.setItem('authToken', fakeToken(3600));
    const service = setup();

    expect(service.user()?.name).toBe(MOCK_USER.name);
    expect(service.user()?.email).toBe(MOCK_USER.email);
    expect(service.user()?.expiresAt?.getTime()).toBeGreaterThan(Date.now());
  });

  it('clears the token on logout', () => {
    localStorage.setItem('authToken', fakeToken(3600));
    const service = setup();

    service.logout();

    expect(localStorage.getItem('authToken')).toBeNull();
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('ignores and removes an expired stored token', () => {
    localStorage.setItem('authToken', fakeToken(-60));
    const service = setup();

    expect(service.isAuthenticated()).toBeFalse();
    expect(localStorage.getItem('authToken')).toBeNull();
  });

  it('posts the registration data', () => {
    const service = setup();
    service.register(MOCK_REGISTER).subscribe();
    const req = http!.expectOne(`${api}/register`);
    expect(req.request.body).toEqual(MOCK_REGISTER);
    req.flush({ message: 'ok' });
  });

  it('treats unreadable tokens as expired', () => {
    expect(isExpired('not-a-jwt')).toBeTrue();
    expect(isExpired(fakeToken(3600))).toBeFalse();
  });
});

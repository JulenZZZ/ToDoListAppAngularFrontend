import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { environment } from '../../enviroments/enviroments.prod';
import { MOCK_LOGIN, MOCK_REGISTER, MOCK_USER } from '../testing/mocks/user.mock';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const api = `${environment.apiUrl}/api/auth`;
  let http: HttpTestingController | undefined;

  function setup(): AuthService {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient(withXhr()), provideHttpClientTesting()] });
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

  it('starts a session after login, keeping only a hint (never a token) in storage', () => {
    const service = setup();

    service.login(MOCK_LOGIN).subscribe();
    const req = http!.expectOne(`${api}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(MOCK_USER);

    expect(service.isLoggedIn()).toBeTrue();
    expect(service.user()).toEqual(MOCK_USER);
    expect(Object.keys(localStorage)).toEqual(['session']);
  });

  it('removes the token stored by older versions', () => {
    localStorage.setItem('authToken', 'old.jwt.token');
    setup();
    expect(localStorage.getItem('authToken')).toBeNull();
  });

  it('remembers the session across reloads through the hint', () => {
    localStorage.setItem('session', '1');
    expect(setup().isLoggedIn()).toBeTrue();
  });

  it('logs out locally at once and asks the API to end the session', () => {
    localStorage.setItem('session', '1');
    const service = setup();

    service.logout();

    expect(service.isLoggedIn()).toBeFalse();
    expect(localStorage.getItem('session')).toBeNull();
    http!.expectOne(`${api}/logout`).flush(null, { status: 204, statusText: 'No Content' });
  });

  it('shares one refresh between concurrent callers', () => {
    const service = setup();
    const results: string[] = [];

    service.refresh().subscribe(user => results.push(user.name));
    service.refresh().subscribe(user => results.push(user.name));
    http!.expectOne(`${api}/refresh`).flush(MOCK_USER);

    expect(results).toEqual([MOCK_USER.name, MOCK_USER.name]);
    expect(service.isLoggedIn()).toBeTrue();
  });

  it('sends users on a private page to the login page when the session cannot be renewed', async () => {
    localStorage.setItem('session', '1');
    const service = setup();
    const router = TestBed.inject(Router);
    spyOnProperty(router, 'url').and.returnValue('/task');
    const navigate = spyOn(router, 'navigate').and.resolveTo(true);

    service.sessionExpired();

    expect(service.isLoggedIn()).toBeFalse();
    expect(navigate).toHaveBeenCalledWith(['/login'], { queryParams: { expired: 1 } });
  });

  it('leaves visitors of public pages where they are when the session ends', () => {
    localStorage.setItem('session', '1');
    const service = setup();
    const router = TestBed.inject(Router);
    spyOnProperty(router, 'url').and.returnValue('/help');
    const navigate = spyOn(router, 'navigate');

    service.sessionExpired();

    expect(navigate).not.toHaveBeenCalled();
  });

  it('posts the registration data and signs the new user in', () => {
    const service = setup();
    service.register(MOCK_REGISTER).subscribe();
    const req = http!.expectOne(`${api}/register`);
    expect(req.request.body).toEqual(MOCK_REGISTER);
    req.flush(MOCK_USER);
    expect(service.isLoggedIn()).toBeTrue();
  });

  it('assumes no email support when the server cannot be asked', () => {
    const service = setup();
    let email: boolean | undefined;

    service.features().subscribe(features => (email = features.email));
    http!.expectOne(`${api}/features`).flush('', { status: 500, statusText: 'Error' });

    expect(email).toBeFalse();
  });
});

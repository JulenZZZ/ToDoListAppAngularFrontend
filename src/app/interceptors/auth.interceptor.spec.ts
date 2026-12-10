import { HttpClient, provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../enviroments/enviroments.prod';
import { AuthService } from '../services/auth.service';
import { ServerStatusService, SLOW_AFTER_MS } from '../services/server-status.service';
import { MOCK_USER } from '../testing/mocks/user.mock';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  const tasksUrl = `${environment.apiUrl}/api/tasks/user`;
  const refreshUrl = `${environment.apiUrl}/api/auth/refresh`;
  let http: HttpClient;
  let backend: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('session', '1');
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(withXhr(), withInterceptors([authInterceptor])), provideHttpClientTesting()]
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    spyOn(auth, 'sessionExpired').and.callThrough();
  });

  afterEach(() => {
    backend.verify();
    localStorage.clear();
  });

  it('never adds an Authorization header: the session travels in cookies', () => {
    http.get(tasksUrl).subscribe();
    expect(backend.expectOne(tasksUrl).request.headers.has('Authorization')).toBeFalse();
  });

  it('renews an expired session once and repeats the request', () => {
    let tasks: unknown;
    http.get(tasksUrl).subscribe(result => (tasks = result));

    backend.expectOne(tasksUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    backend.expectOne(refreshUrl).flush(MOCK_USER);
    backend.expectOne(tasksUrl).flush([]);

    expect(tasks).toEqual([]);
    expect(auth.sessionExpired).not.toHaveBeenCalled();
  });

  it('renews once for several requests that fail together', () => {
    http.get(tasksUrl).subscribe();
    http.get(`${environment.apiUrl}/api/auth/me`).subscribe();

    backend.expectOne(tasksUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    backend.expectOne(`${environment.apiUrl}/api/auth/me`).flush('', { status: 401, statusText: 'Unauthorized' });
    backend.expectOne(refreshUrl).flush(MOCK_USER);
    backend.expectOne(tasksUrl).flush([]);
    backend.expectOne(`${environment.apiUrl}/api/auth/me`).flush(MOCK_USER);
  });

  it('ends the session when it cannot be renewed', () => {
    let failed = false;
    http.get(tasksUrl).subscribe({ error: () => (failed = true) });

    backend.expectOne(tasksUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    backend.expectOne(refreshUrl).flush('', { status: 401, statusText: 'Unauthorized' });

    expect(failed).toBeTrue();
    expect(auth.sessionExpired).toHaveBeenCalled();
    expect(auth.isLoggedIn()).toBeFalse();
  });

  it('treats a 401 on login as wrong credentials, not an expired session', () => {
    const loginUrl = `${environment.apiUrl}/api/auth/login`;
    http.post(loginUrl, {}).subscribe({ error: () => undefined });
    backend.expectOne(loginUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    expect(auth.sessionExpired).not.toHaveBeenCalled();
  });

  it('leaves requests to other hosts alone', () => {
    http.get('https://example.com/data').subscribe({ error: () => undefined });
    backend.expectOne('https://example.com/data').flush('', { status: 401, statusText: 'Unauthorized' });
  });

  it('reports a slow server after a few seconds and stops once it answers', fakeAsync(() => {
    const status = TestBed.inject(ServerStatusService);
    http.get(tasksUrl).subscribe();

    tick(SLOW_AFTER_MS - 1);
    expect(status.slow()).toBeFalse();
    tick(1);
    expect(status.slow()).toBeTrue();

    backend.expectOne(tasksUrl).flush([]);
    expect(status.slow()).toBeFalse();
  }));

  it('does not report fast answers', fakeAsync(() => {
    const status = TestBed.inject(ServerStatusService);
    http.get(tasksUrl).subscribe();
    tick(500);
    backend.expectOne(tasksUrl).flush([]);
    tick(SLOW_AFTER_MS);
    expect(status.slow()).toBeFalse();
  }));
});

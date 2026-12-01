import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { environment } from '../../enviroments/enviroments.prod';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  const tasksUrl = `${environment.apiUrl}/api/tasks/user`;
  let http: HttpClient;
  let backend: HttpTestingController;
  let auth: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(() => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['getToken', 'logout']);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: auth }
      ]
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);
  });

  afterEach(() => backend.verify());

  it('adds the token to requests for the API', () => {
    auth.getToken.and.returnValue('abc');
    http.get(tasksUrl).subscribe();
    expect(backend.expectOne(tasksUrl).request.headers.get('Authorization')).toBe('Bearer abc');
  });

  it('never sends the token to other hosts', () => {
    auth.getToken.and.returnValue('abc');
    http.get('https://example.com/data').subscribe();
    expect(backend.expectOne('https://example.com/data').request.headers.has('Authorization')).toBeFalse();
    expect(auth.getToken).not.toHaveBeenCalled();
  });

  it('logs out when the API rejects the token', () => {
    auth.getToken.and.returnValue('abc');
    http.get(tasksUrl).subscribe({ error: () => undefined });
    backend.expectOne(tasksUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    expect(auth.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('does not log out on a failed login, when no token was sent', () => {
    const loginUrl = `${environment.apiUrl}/api/auth/login`;
    auth.getToken.and.returnValue(null);
    http.post(loginUrl, {}).subscribe({ error: () => undefined });
    backend.expectOne(loginUrl).flush('', { status: 401, statusText: 'Unauthorized' });
    expect(auth.logout).not.toHaveBeenCalled();
  });
});

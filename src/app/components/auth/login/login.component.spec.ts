import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import { MOCK_LOGIN, MOCK_USER } from '../../../testing/mocks/user.mock';
import { typeInto } from '../../../testing/utils/test-bed-helpers';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let auth: jasmine.SpyObj<AuthService>;
  let snackBar: jasmine.SpyObj<MatSnackBar>;
  let router: Router;

  beforeEach(() => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['login', 'demo']);
    snackBar = jasmine.createSpyObj<MatSnackBar>('MatSnackBar', ['open']);
    TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        provideNoopAnimations(),
        { provide: AuthService, useValue: auth },
        { provide: MatSnackBar, useValue: snackBar }
      ]
    });
    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);
  });

  function submit(email = MOCK_LOGIN.email, password = MOCK_LOGIN.password): void {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    typeInto(page, 'email', email);
    typeInto(page, 'password', password);
    fixture.detectChanges();
    page.querySelector('form')!.dispatchEvent(new Event('submit'));
  }

  it('shows a login message, not a registration one, and opens the tasks', () => {
    auth.login.and.returnValue(of(MOCK_USER));
    submit();

    expect(auth.login).toHaveBeenCalledWith(MOCK_LOGIN);
    const message = snackBar.open.calls.mostRecent().args[0];
    expect(message).toContain('Logged in');
    expect(message).not.toContain('registered');
    expect(router.navigate).toHaveBeenCalledWith(['/task']);
  });

  it('explains wrong credentials and stays on the page', () => {
    auth.login.and.returnValue(throwError(() => new HttpErrorResponse({ status: 401 })));
    submit();

    expect(snackBar.open.calls.mostRecent().args[0]).toBe('Incorrect email or password.');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('does not call the API with an invalid form', () => {
    submit('not-an-email', '');
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('explains a locked account', () => {
    auth.login.and.returnValue(throwError(() => new HttpErrorResponse({ status: 429, error: { code: 'locked_out' } })));
    submit();

    expect(snackBar.open.calls.mostRecent().args[0]).toContain('locked for 5 minutes');
  });

  it('explains too many attempts from this address', () => {
    auth.login.and.returnValue(throwError(() => new HttpErrorResponse({ status: 429, error: { code: 'too_many_requests' } })));
    submit();

    expect(snackBar.open.calls.mostRecent().args[0]).toContain('Wait a minute');
  });

  it('links to password recovery', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('a[href="/forgot-password"]')).not.toBeNull();
  });

  it('starts a demo without signing up and opens its tasks', () => {
    auth.demo.and.returnValue(of({ ...MOCK_USER, isDemo: true }));
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    const button = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find(b => b.textContent?.includes('Try the demo'))!;
    button.click();

    expect(auth.demo).toHaveBeenCalledWith('en');
    expect(snackBar.open.calls.mostRecent().args[0]).toContain('deleted after 24 hours');
    expect(router.navigate).toHaveBeenCalledWith(['/task']);
  });
});

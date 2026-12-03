import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { environment } from '../../../enviroments/enviroments.prod';
import { httpTesting, provideTestApp, typeInto } from '../../testing/utils/test-bed-helpers';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { VerifyEmailComponent } from './verify-email/verify-email.component';

describe('password recovery and email verification', () => {
  const api = `${environment.apiUrl}/api/auth`;

  function withQuery(query: string) {
    const params = Object.fromEntries(new URLSearchParams(query));
    TestBed.configureTestingModule({
      providers: [
        ...provideTestApp(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(params) } } }
      ]
    });
  }

  afterEach(() => httpTesting().verify());

  it('says so when the server cannot send emails', () => {
    withQuery('');
    const fixture = TestBed.createComponent(ForgotPasswordComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${api}/features`).flush({ email: false });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('not available yet');
    expect(fixture.nativeElement.querySelector('input')).toBeNull();
  });

  it('asks for a link and shows the same answer whether or not the account exists', () => {
    withQuery('');
    const fixture = TestBed.createComponent(ForgotPasswordComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${api}/features`).flush({ email: true });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    typeInto(page, 'email', 'ana@example.com');
    fixture.detectChanges();
    page.querySelector('form')!.dispatchEvent(new Event('submit'));
    const req = httpTesting().expectOne(`${api}/forgot-password`);
    expect(req.request.body).toEqual({ email: 'ana@example.com', language: 'en' });
    req.flush(null, { status: 202, statusText: 'Accepted' });
    fixture.detectChanges();

    expect(page.textContent).toContain('If an account uses that email');
  });

  it('reset page without a token offers a new link', () => {
    withQuery('');
    const fixture = TestBed.createComponent(ResetPasswordComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('invalid or has expired');
    expect(fixture.nativeElement.querySelector('a[href="/forgot-password"]')).not.toBeNull();
  });

  it('reset page checks that both passwords match', () => {
    withQuery('?user=u1&token=abc');
    const fixture = TestBed.createComponent(ResetPasswordComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    typeInto(page, 'password', 'Fresh789!');
    typeInto(page, 'confirm', 'Other789!');
    page.querySelector<HTMLInputElement>('[formcontrolname="confirm"]')!.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    page.querySelector('form')!.dispatchEvent(new Event('submit'));

    expect(page.textContent).toContain('do not match');
  });

  it('verify page confirms the email from the link', () => {
    withQuery('?user=u1&token=abc');
    const fixture = TestBed.createComponent(VerifyEmailComponent);
    fixture.detectChanges();

    const req = httpTesting().expectOne(`${api}/confirm-email`);
    expect(req.request.body).toEqual({ userId: 'u1', token: 'abc' });
    req.flush(null, { status: 204, statusText: 'No Content' });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Your email is verified');
  });
});

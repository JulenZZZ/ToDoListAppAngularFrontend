import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideNoopAnimations()]
    });
  });

  it('shows the log in and sign up links to visitors', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).querySelector('mat-toolbar')?.textContent ?? '';
    expect(text).toContain('Log in');
    expect(text).toContain('Sign up');
  });

  it('tells the user when the connection is lost and when it is back', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const banner = () => (fixture.nativeElement as HTMLElement).querySelector('.offline');

    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();
    expect(banner()?.textContent).toContain('You are offline');

    window.dispatchEvent(new Event('online'));
    fixture.detectChanges();
    expect(banner()).toBeNull();
  });
});

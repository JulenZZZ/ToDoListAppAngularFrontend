import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { LandingComponent } from './landing.component';

describe('LandingComponent', () => {
  function render(): HTMLElement {
    TestBed.configureTestingModule({
      imports: [LandingComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr()), provideNoopAnimations()]
    });
    const fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  afterEach(() => localStorage.clear());

  it('lists the features with an icon each and invites visitors to sign up', () => {
    const page = render();

    const cards = Array.from(page.querySelectorAll('.feature-card'));
    expect(cards.length).toBe(12);
    expect(cards.every(card => card.querySelector('mat-icon')?.textContent?.trim())).toBeTrue();
    expect(page.querySelector('a[href="/register"]')).not.toBeNull();
    expect(page.querySelector('a[href="/login"]')).not.toBeNull();
  });

  it('sends users with a session straight to their tasks', () => {
    localStorage.setItem('session', '1');
    const page = render();

    expect(page.querySelector('a[href="/task"]')).not.toBeNull();
    expect(page.querySelector('a[href="/register"]')).toBeNull();
  });
});

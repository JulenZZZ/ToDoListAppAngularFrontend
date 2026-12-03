import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { LandingComponent } from './landing.component';

describe('LandingComponent', () => {
  it('lists the features and links to the sign up page', () => {
    TestBed.configureTestingModule({
      imports: [LandingComponent],
      providers: [provideRouter([]), provideNoopAnimations()]
    });
    const fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.feature-card').length).toBe(6);
    expect(page.querySelector('a[href="/register"]')).not.toBeNull();
  });
});

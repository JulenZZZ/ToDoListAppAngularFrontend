import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { MOCK_TASKS } from '../testing/mocks/task.mock';
import { MOCK_USER } from '../testing/mocks/user.mock';
import { AuthService } from '../services/auth.service';
import { httpTesting, provideTestApp } from '../testing/utils/test-bed-helpers';
import { DARK_MODE_KEY } from '../services/theme.service';
import { toIsoDate } from '../shared/due-date';
import { LanguageService } from '../services/language.service';
import { CompletionStats } from '../models/stats';
import { AnalyticsComponent } from './analytics/analytics.component';
import { HelpComponent } from './help/help.component';
import { ProfileComponent } from './profile/profile.component';
import { SettingsComponent } from './settings/settings.component';

/** Statistics with the given counts for the last weeks, starting each on a Monday. */
function history(counts: number[]): CompletionStats {
  const weeks = counts.map((count, i) => ({ start: toIsoDate(new Date(2026, 8, 14 + 7 * i))!, count }));
  return { totalCompleted: counts.reduce((a, b) => a + b, 0), currentStreak: 0, longestStreak: 0, weeks };
}

function render<T>(component: Type<T>): HTMLElement {
  const fixture = TestBed.createComponent(component);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('pages', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: provideTestApp() });
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark-mode');
  });

  it('Profile shows the user, whether the email is verified, and offers export and deletion', () => {
    TestBed.inject(AuthService).setUser(MOCK_USER);
    const fixture = TestBed.createComponent(ProfileComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${environment.apiUrl}/api/auth/features`).flush({ email: true });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector<HTMLInputElement>('[formcontrolname="name"]')!.value).toBe(MOCK_USER.name);
    expect(page.textContent).toContain(MOCK_USER.email);
    expect(page.textContent).toContain('Not verified');
    expect(page.textContent).toContain('Send verification email');
    expect(page.textContent).toContain('Download my data');
    expect(page.textContent).toContain('Delete account');
  });

  it('Profile of a demo explains it is temporary and has no password or email settings', () => {
    TestBed.inject(AuthService).setUser({ ...MOCK_USER, isDemo: true });
    const fixture = TestBed.createComponent(ProfileComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${environment.apiUrl}/api/auth/features`).flush({ email: true });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.textContent).toContain('Demo account');
    expect(page.textContent).toContain('Create my own account');
    expect(page.querySelector('[formcontrolname="currentPassword"]')).toBeNull();
    expect(page.textContent).not.toContain('Send verification email');
  });

  it('Profile saves a new name', () => {
    TestBed.inject(AuthService).setUser(MOCK_USER);
    const fixture = TestBed.createComponent(ProfileComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${environment.apiUrl}/api/auth/features`).flush({ email: false });
    const page = fixture.nativeElement as HTMLElement;

    const input = page.querySelector<HTMLInputElement>('[formcontrolname="name"]')!;
    input.value = 'Julia';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    page.querySelector('form')!.dispatchEvent(new Event('submit'));

    const req = httpTesting().expectOne(`${environment.apiUrl}/api/account/name`);
    expect(req.request.body).toEqual({ name: 'Julia' });
    req.flush({ ...MOCK_USER, name: 'Julia' });
    expect(TestBed.inject(AuthService).user()?.name).toBe('Julia');
  });

  it('Analytics counts pending, completed, overdue and due-today tasks', () => {
    const fixture = TestBed.createComponent(AnalyticsComponent);
    fixture.detectChanges();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    httpTesting().expectOne(`${environment.apiUrl}/api/tasks/user`).flush([
      { ...MOCK_TASKS[0], dueDate: toIsoDate(yesterday) },
      { ...MOCK_TASKS[1], dueDate: toIsoDate(new Date()) },
      // Completed tasks are never overdue
      { ...MOCK_TASKS[2], dueDate: toIsoDate(yesterday) }
    ]);
    httpTesting().expectOne(request => request.url === `${environment.apiUrl}/api/tasks/stats`).flush(history([0, 0]));
    fixture.detectChanges();

    const values = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.stats:first-of-type .stat-value'))
      .map(element => element.textContent?.trim());
    expect(values).toEqual(['3', '2', '1', '1', '1']);
    expect(fixture.nativeElement.textContent).toContain('33%');
  });

  it('Analytics shows the streaks and a bar per week, sending the date of the user', () => {
    const fixture = TestBed.createComponent(AnalyticsComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${environment.apiUrl}/api/tasks/user`).flush(MOCK_TASKS);
    const stats = httpTesting().expectOne(request => request.url === `${environment.apiUrl}/api/tasks/stats`);
    expect(stats.request.params.get('today')).toBe(toIsoDate(new Date()));
    stats.flush({ ...history([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 2]), totalCompleted: 7, currentStreak: 3, longestStreak: 5 });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    const progress = Array.from(page.querySelectorAll('.stats')[1].querySelectorAll('.stat-value')).map(e => e.textContent?.replace(/\D/g, '')); // without the icon's name
    expect(progress).toEqual(['3', '5', '2', '7']);
    const bars = Array.from(page.querySelectorAll<HTMLElement>('.week'));
    expect(bars.length).toBe(12);
    const t = TestBed.inject(LanguageService);
    const weekStart = new Intl.DateTimeFormat(t.locale(), { day: 'numeric', month: 'long' }).format(new Date(2026, 8, 14 + 70));
    expect(bars[10].getAttribute('aria-label')).toBe(t.t().analytics.weekBar(weekStart, 4));
    expect(bars[10].querySelector<HTMLElement>('.bar')!.style.height).toBe('100%');
    expect(bars[11].querySelector<HTMLElement>('.bar')!.style.height).toBe('50%');
    // Only the busiest week and this week write their number
    expect(Array.from(page.querySelectorAll('.value')).map(e => e.textContent?.trim())).toEqual(['4', '2']);
  });

  it('Analytics still shows the tasks when the history cannot load', () => {
    const fixture = TestBed.createComponent(AnalyticsComponent);
    fixture.detectChanges();
    httpTesting().expectOne(`${environment.apiUrl}/api/tasks/user`).flush(MOCK_TASKS);
    httpTesting().expectOne(request => request.url === `${environment.apiUrl}/api/tasks/stats`)
      .flush(null, { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.stat').length).toBe(5);
    expect(page.querySelector('.chart')).toBeNull();
  });

  it('Settings switches dark mode on', () => {
    localStorage.setItem(DARK_MODE_KEY, 'false');
    const page = render(SettingsComponent);

    page.querySelector<HTMLButtonElement>('mat-slide-toggle button')!.click();

    expect(document.documentElement.classList.contains('dark-mode')).toBeTrue();
    expect(localStorage.getItem(DARK_MODE_KEY)).toBe('true');
  });

  it('Help lists the questions', () => {
    expect(render(HelpComponent).querySelectorAll('mat-expansion-panel').length).toBeGreaterThan(3);
  });
});

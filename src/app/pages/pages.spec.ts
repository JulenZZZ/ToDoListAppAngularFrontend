import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../enviroments/enviroments.prod';
import { MOCK_TASKS } from '../testing/mocks/task.mock';
import { fakeToken, MOCK_USER } from '../testing/mocks/user.mock';
import { httpTesting, provideTestApp } from '../testing/utils/test-bed-helpers';
import { DARK_MODE_KEY } from '../services/theme.service';
import { toIsoDate } from '../shared/due-date';
import { AnalyticsComponent } from './analytics/analytics.component';
import { HelpComponent } from './help/help.component';
import { ProfileComponent } from './profile/profile.component';
import { SettingsComponent } from './settings/settings.component';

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

  it('Profile shows the name and email of the logged-in user', () => {
    localStorage.setItem('authToken', fakeToken(3600));
    const text = render(ProfileComponent).textContent ?? '';

    expect(text).toContain(MOCK_USER.name);
    expect(text).toContain(MOCK_USER.email);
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
    fixture.detectChanges();

    const values = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('.stat-value'))
      .map(element => element.textContent?.trim());
    expect(values).toEqual(['3', '2', '1', '1', '1']);
    expect(fixture.nativeElement.textContent).toContain('33%');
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

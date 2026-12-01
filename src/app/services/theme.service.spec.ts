import { TestBed } from '@angular/core/testing';
import { DARK_MODE_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;

  beforeEach(() => {
    localStorage.clear();
    root.classList.remove('dark-mode');
  });

  afterEach(() => {
    localStorage.clear();
    root.classList.remove('dark-mode');
  });

  it('applies a saved dark mode choice on start', () => {
    localStorage.setItem(DARK_MODE_KEY, 'true');
    const theme = TestBed.inject(ThemeService);

    expect(theme.darkMode()).toBeTrue();
    expect(theme.followsSystem()).toBeFalse();
    expect(root.classList.contains('dark-mode')).toBeTrue();
  });

  it('toggles the class on <html> and remembers the choice', () => {
    localStorage.setItem(DARK_MODE_KEY, 'false');
    const theme = TestBed.inject(ThemeService);

    theme.toggle();

    expect(theme.darkMode()).toBeTrue();
    expect(root.classList.contains('dark-mode')).toBeTrue();
    expect(localStorage.getItem(DARK_MODE_KEY)).toBe('true');
  });

  it('can go back to following the system setting', () => {
    localStorage.setItem(DARK_MODE_KEY, 'true');
    const theme = TestBed.inject(ThemeService);

    theme.useSystemTheme();

    expect(localStorage.getItem(DARK_MODE_KEY)).toBeNull();
    expect(theme.followsSystem()).toBeTrue();
    expect(theme.darkMode()).toBe(matchMedia('(prefers-color-scheme: dark)').matches);
  });
});

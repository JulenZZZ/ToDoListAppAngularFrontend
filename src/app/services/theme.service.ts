import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

export const DARK_MODE_KEY = 'darkMode';

/**
 * Light/dark theme. Follows the system setting until the user picks one.
 * The choice is a `dark-mode` class on <html>; styles.scss switches `color-scheme`,
 * so every Material component changes with it.
 */
@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly media = window.matchMedia?.('(prefers-color-scheme: dark)');

  readonly darkMode = signal(this.initialValue());
  /** True while the theme follows the system setting. */
  readonly followsSystem = signal(localStorage.getItem(DARK_MODE_KEY) === null);

  constructor() {
    this.apply(this.darkMode());
    this.media?.addEventListener('change', event => {
      if (this.followsSystem()) {
        this.darkMode.set(event.matches);
        this.apply(event.matches);
      }
    });
  }

  setDarkMode(dark: boolean): void {
    localStorage.setItem(DARK_MODE_KEY, String(dark));
    this.followsSystem.set(false);
    this.darkMode.set(dark);
    this.apply(dark);
  }

  toggle(): void {
    this.setDarkMode(!this.darkMode());
  }

  useSystemTheme(): void {
    localStorage.removeItem(DARK_MODE_KEY);
    this.followsSystem.set(true);
    const dark = this.media?.matches ?? false;
    this.darkMode.set(dark);
    this.apply(dark);
  }

  private initialValue(): boolean {
    const saved = localStorage.getItem(DARK_MODE_KEY);
    return saved === null ? (this.media?.matches ?? false) : saved === 'true';
  }

  private apply(dark: boolean): void {
    this.root.classList.toggle('dark-mode', dark);
  }
}

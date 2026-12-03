import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { DateAdapter } from '@angular/material/core';
import { Language, LANGUAGES, LOCALES, TRANSLATIONS } from '../i18n/translations';

export const LANGUAGE_KEY = 'language';

function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some(language => language.code === value);
}

/** The saved choice, else the first browser language the app has, else English. */
export function detectLanguage(saved: string | null, browserLanguages: readonly string[]): Language {
  if (isLanguage(saved)) {
    return saved;
  }
  for (const tag of browserLanguages) {
    const code = tag.slice(0, 2).toLowerCase();
    if (isLanguage(code)) {
      return code;
    }
  }
  return 'en';
}

function readSaved(): string | null {
  try {
    return localStorage.getItem(LANGUAGE_KEY);
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly dateAdapter = inject(DateAdapter, { optional: true });

  readonly language = signal<Language>(detectLanguage(readSaved(), navigator.languages ?? [navigator.language]));
  /** Texts in the current language, e.g. `i18n.t().tasks.pending`. */
  readonly t = computed(() => TRANSLATIONS[this.language()]);
  readonly locale = computed(() => LOCALES[this.language()]);

  constructor() {
    effect(() => {
      document.documentElement.lang = this.language();
      // Date pickers show and read dates in the language's format (31/12/2026, 12/31/2026, 31.12.2026)
      this.dateAdapter?.setLocale(this.locale());
    });
  }

  setLanguage(language: Language): void {
    this.language.set(language);
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Private mode: the choice lasts until the page is closed
    }
  }
}

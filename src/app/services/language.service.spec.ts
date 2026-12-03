import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { Component } from '@angular/core';
import { TranslatedTitleStrategy } from '../i18n/translated-title.strategy';
import { LANGUAGES, TRANSLATIONS, Translations } from '../i18n/translations';
import { dueInfo } from '../shared/due-date';
import { detectLanguage, LANGUAGE_KEY, LanguageService } from './language.service';

describe('LanguageService', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('uses the saved language, else the first browser language it knows, else English', () => {
    expect(detectLanguage('pl', ['es-ES'])).toBe('pl');
    expect(detectLanguage(null, ['de-DE', 'es-MX', 'en'])).toBe('es');
    expect(detectLanguage('fr', ['de-DE'])).toBe('en');
  });

  it('switches every text, the page language and the saved choice', () => {
    const i18n = TestBed.inject(LanguageService);
    expect(i18n.t().tasks.pending).toBe('Pending Tasks');

    i18n.setLanguage('es');
    TestBed.flushEffects();

    expect(i18n.t().tasks.pending).toBe('Tareas pendientes');
    expect(document.documentElement.lang).toBe('es');
    expect(localStorage.getItem(LANGUAGE_KEY)).toBe('es');
    i18n.setLanguage('en');
    TestBed.flushEffects();
  });

  it('has every text in every language', () => {
    const shape = (value: unknown): unknown =>
      Array.isArray(value) ? value.map(shape)
        : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
          : typeof value;
    const english = shape(TRANSLATIONS.en);
    for (const { code } of LANGUAGES) {
      expect(shape(TRANSLATIONS[code])).withContext(code).toEqual(english);
    }
  });

  it('writes due dates in the chosen language', () => {
    const today = new Date(2026, 11, 3);
    expect(dueInfo({ dueDate: '2026-12-01', completed: false }, today, 'es')?.text).toBe('Vencida · mar, 1 dic');
    expect(dueInfo({ dueDate: '2026-12-04', completed: false }, today, 'pl')?.text).toBe('Termin: jutro');
  });

  it('translates the tab title, also when the language changes', async () => {
    @Component({ template: '' })
    class EmptyComponent {}

    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'help', title: 'help' satisfies keyof Translations['titles'], component: EmptyComponent }]),
        { provide: TitleStrategy, useClass: TranslatedTitleStrategy }
      ]
    });
    const title = TestBed.inject(Title);
    await TestBed.inject(Router).navigateByUrl('/help');
    expect(title.getTitle()).toBe('Help | ToDoListApp');

    TestBed.inject(LanguageService).setLanguage('pl');
    TestBed.flushEffects();
    expect(title.getTitle()).toBe('Pomoc | ToDoListApp');
  });
});

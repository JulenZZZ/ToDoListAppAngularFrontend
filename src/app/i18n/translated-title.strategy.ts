import { effect, inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { Translations } from './translations';

/** Route titles are keys of `titles`; the tab shows them in the current language. */
@Injectable({ providedIn: 'root' })
export class TranslatedTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(LanguageService);
  private lastSnapshot?: RouterStateSnapshot;

  constructor() {
    super();
    effect(() => {
      this.i18n.language();
      if (this.lastSnapshot) {
        this.updateTitle(this.lastSnapshot);
      }
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.lastSnapshot = snapshot;
    const titles = this.i18n.t().titles;
    const key = this.buildTitle(snapshot) as keyof Translations['titles'] | undefined;
    const page = key && key !== 'home' ? titles[key] : undefined;
    this.title.setTitle(page ? `${page} | ${titles.home}` : titles.home);
  }
}

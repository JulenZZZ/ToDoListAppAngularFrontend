import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { ApplicationConfig, inject, isDevMode, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, TitleStrategy } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { routes } from './app.routes';
import { TranslatedTitleStrategy } from './i18n/translated-title.strategy';
import { authInterceptor } from './interceptors/auth.interceptor';
import { provideLocaleDateAdapter } from './shared/locale-date-adapter';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    // Icons come from the Material Symbols font loaded in index.html
    provideAppInitializer(() => {
      inject(MatIconRegistry).setDefaultFontSetClass('material-symbols-outlined');
    }),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    { provide: TitleStrategy, useClass: TranslatedTitleStrategy },
    provideLocaleDateAdapter(),
    provideHttpClient(withXhr(), withInterceptors([authInterceptor])),
    // Caches the app so it opens offline and can be installed; off in development
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    })
  ]
};

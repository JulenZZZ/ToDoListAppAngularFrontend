import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';
import { LandingComponent } from './landing/landing.component';

/** Titles are keys of `titles` in the translations (see TranslatedTitleStrategy). */
export const routes: Routes = [
  {
    path: '',
    title: 'home',
    // Not lazy: it is the first page most visitors see, so it ships with the main bundle and paints sooner
    component: LandingComponent
  },
  {
    path: 'login',
    title: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    title: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'forgot-password',
    title: 'forgotPassword',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./components/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'reset-password',
    title: 'resetPassword',
    loadComponent: () =>
      import('./components/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
  },
  {
    path: 'verify-email',
    title: 'verifyEmail',
    loadComponent: () => import('./components/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
  },
  {
    path: 'task',
    title: 'tasks',
    canActivate: [authGuard],
    loadComponent: () => import('./components/tasks/cards.component').then(m => m.CardsComponent)
  },
  {
    path: 'profile',
    title: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'analytics',
    title: 'analytics',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
  },
  {
    path: 'settings',
    title: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: 'help',
    title: 'help',
    loadComponent: () => import('./pages/help/help.component').then(m => m.HelpComponent)
  },
  { path: '**', redirectTo: '' }
];

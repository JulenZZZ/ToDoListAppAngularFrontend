import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'ToDoListApp',
    loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'login',
    title: 'Log in | ToDoListApp',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    title: 'Sign up | ToDoListApp',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'task',
    title: 'My tasks | ToDoListApp',
    canActivate: [authGuard],
    loadComponent: () => import('./components/tasks/cards.component').then(m => m.CardsComponent)
  },
  {
    path: 'profile',
    title: 'Profile | ToDoListApp',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'analytics',
    title: 'Analytics | ToDoListApp',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
  },
  {
    path: 'settings',
    title: 'Settings | ToDoListApp',
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: 'help',
    title: 'Help | ToDoListApp',
    loadComponent: () => import('./pages/help/help.component').then(m => m.HelpComponent)
  },
  { path: '**', redirectTo: '' }
];

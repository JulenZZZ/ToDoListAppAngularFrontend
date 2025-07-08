import { Routes } from '@angular/router';
import { RegisterComponent } from './components/auth/register/register.component';
import { CardsComponent } from './components/tasks/cards.component';
import { LoginComponent } from './components/auth/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { LandingComponent } from './landing/landing.component';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'register', component: RegisterComponent},
    { path: 'login', component: LoginComponent},
    { path: 'task', component: CardsComponent, canActivate: [AuthGuard]}
    
];

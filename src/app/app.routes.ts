import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: ()=>import('./pages/dashboard/dashboard').then((m) => m.Dashboard), canActivate: [authGuard] },
  { path: 'sign-up', loadComponent: ()=>import('./pages/sign-up/sign-up').then((m) => m.SignUp) },
  { path: 'sign-in', loadComponent: ()=>import('./pages/sign-in/sign-in').then((m) => m.SignIn) },
];

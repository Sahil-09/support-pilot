import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'documents',
        loadComponent: () =>
          import('./pages/dashboard/documents-listing/documents-listing').then(
            (m) => m.DocumentsListing,
          ),
      },
      {
        path: 'feedback/:id',
        loadComponent: () =>
          import('./pages/feedback-page/feedback-page').then((m) => m.FeedbackPage),
      },
    ],
    canActivate: [authGuard],
  },
  { path: 'sign-up', loadComponent: () => import('./pages/sign-up/sign-up').then((m) => m.SignUp) },
  { path: 'sign-in', loadComponent: () => import('./pages/sign-in/sign-in').then((m) => m.SignIn) },
];

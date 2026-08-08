import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = localStorage.getItem('authToken');
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authToken) {
    const authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${authToken}`),
    });
    return next(authReq).pipe(
      catchError((error) => {
        console.log(error);
        if (error.status == 401) {
          authService.removeToken();
          router.navigate(['/sign-in']);
        }
        throw error;
      }),
    );
  }

  return next(req);
};

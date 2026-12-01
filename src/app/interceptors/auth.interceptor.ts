// auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../enviroments/enviroments.prod';

export const authInterceptorFn: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  const router = inject(Router);


  // Only send the token to our own API, never to other hosts
  if (token && req.url.startsWith(`${environment.apiUrl}/`)) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError(err => {
      if (err.status === 401) {
        console.warn('⚠️ 401 Unauthorized - Token inválido o expirado');
        authService.logout();
        router.navigate(['/login']);
      } else if (err.status === 403) {
        console.warn('🚫 403 Forbidden - Sin permisos suficientes');
        router.navigate(['/forbidden']);
      } else {
        console.error('🛑 Error HTTP no controlado:', err);
      }

      return throwError(() => err);
    })
    
  );
};

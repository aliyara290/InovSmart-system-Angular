import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, switchMap, throwError } from 'rxjs';
import { TokenService } from '../services/token.service';
import { AuthService } from '../services/auth.service';
import { AuthActions } from '../store/auth.actions';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenService);
  const authService = inject(AuthService);
  const store = inject(Store);

  if (req.url.includes('/openid-connect/token') || req.url.includes('/companies/register')) {
    return next(req);
  }

  const accessToken = tokenService.getAccessToken();

  let authReq = req;
  if (accessToken) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        const refreshToken = tokenService.getRefreshToken();

        if (refreshToken) {
          return authService.refreshAccessToken(refreshToken).pipe(
            switchMap((tokens) => {
              tokenService.setTokens(tokens);
              store.dispatch(
                AuthActions.loginSuccess({
                  tokens,
                  tenantId: tokenService.getTenantId(),
                }),
              );

              const retryReq = req.clone({
                setHeaders: {
                  Authorization: `Bearer ${tokens.accessToken}`,
                },
              });
              return next(retryReq);
            }),
            catchError(() => {
              store.dispatch(AuthActions.logout());
              return throwError(() => error);
            }),
          );
        }

        store.dispatch(AuthActions.logout());
      }

      return throwError(() => error);
    }),
  );
};

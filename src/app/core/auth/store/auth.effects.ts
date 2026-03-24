import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of, tap } from 'rxjs';
import { AuthActions } from './auth.actions';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';

/** Decode JWT payload to extract claims like tenantId */
function decodeJwtPayload(token: string): Record<string, unknown> {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return {};
  }
}

export const register$ = createEffect(
  (
    actions$ = inject(Actions),
    authService = inject(AuthService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.register),
      exhaustMap(({ payload }) =>
        authService.register(payload).pipe(
          map((response) => AuthActions.registerSuccess({ response })),
          catchError((err) =>
            of(AuthActions.registerFailure({ error: err?.error?.message ?? 'Registration failed' })),
          ),
        ),
      ),
    ),
  { functional: true },
);

export const loginRedirect$ = createEffect(
  (
    actions$ = inject(Actions),
    authService = inject(AuthService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.loginRedirect),
      tap(() => {
        window.location.href = authService.buildKeycloakLoginUrl();
      }),
    ),
  { functional: true, dispatch: false },
);

export const loginCallback$ = createEffect(
  (
    actions$ = inject(Actions),
    authService = inject(AuthService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.loginCallback),
      exhaustMap(({ code }) =>
        authService.exchangeCodeForTokens(code).pipe(
          map((tokens) => {
            // Extract tenantId from the JWT access_token claims
            const claims = decodeJwtPayload(tokens.accessToken);
            const tenantId = (claims['tenantId'] as string) ?? null;

            return AuthActions.loginSuccess({ tokens, tenantId });
          }),
          catchError((err) =>
            of(AuthActions.loginFailure({ error: err?.error?.error_description ?? 'Login failed' })),
          ),
        ),
      ),
    ),
  { functional: true },
);

export const persistTokensOnRegister$ = createEffect(
  (
    actions$ = inject(Actions),
    tokenService = inject(TokenService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.registerSuccess),
      tap(({ response }) => {
        tokenService.setTokens({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        });
        tokenService.setTenantId(response.tenantId);
      }),
    ),
  { functional: true, dispatch: false },
);

export const persistTokensOnLogin$ = createEffect(
  (
    actions$ = inject(Actions),
    tokenService = inject(TokenService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(({ tokens, tenantId }) => {
        tokenService.setTokens(tokens);
        if (tenantId) {
          tokenService.setTenantId(tenantId);
        }
      }),
    ),
  { functional: true, dispatch: false },
);

export const redirectAfterAuth$ = createEffect(
  (
    actions$ = inject(Actions),
    router = inject(Router),
  ) =>
    actions$.pipe(
      ofType(AuthActions.registerSuccess, AuthActions.loginSuccess),
      tap(() => {
        router.navigate(['/dashboard/overview']);
      }),
    ),
  { functional: true, dispatch: false },
);

export const restoreSession$ = createEffect(
  (
    actions$ = inject(Actions),
    tokenService = inject(TokenService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.restoreSession),
      map(() => {
        const accessToken = tokenService.getAccessToken();
        const refreshToken = tokenService.getRefreshToken();
        const tenantId = tokenService.getTenantId();

        if (accessToken && refreshToken) {
          return AuthActions.loginSuccess({
            tokens: { accessToken, refreshToken },
            tenantId,
          });
        }
        return AuthActions.loginFailure({ error: 'No stored session' });
      }),
    ),
  { functional: true },
);

export const logout$ = createEffect(
  (
    actions$ = inject(Actions),
    tokenService = inject(TokenService),
    authService = inject(AuthService),
  ) =>
    actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        tokenService.clear();
        window.location.href = authService.buildKeycloakLogoutUrl();
      }),
    ),
  { functional: true, dispatch: false },
);

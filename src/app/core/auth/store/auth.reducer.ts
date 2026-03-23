import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../types/auth.types';
import { AuthActions } from './auth.actions';

export const initialAuthState: AuthState = {
  accessToken: null,
  refreshToken: null,
  tenantId: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const authReducer = createReducer(
  initialAuthState,

  // register
  on(AuthActions.register, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(AuthActions.registerSuccess, (state, { response }) => ({
    ...state,
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    tenantId: response.tenantId,
    isAuthenticated: true,
    loading: false,
    error: null,
  })),

  on(AuthActions.registerFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // login

  on(AuthActions.loginRedirect, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(AuthActions.loginCallback, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(AuthActions.loginSuccess, (state, { tokens, tenantId }) => ({
    ...state,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    tenantId,
    isAuthenticated: true,
    loading: false,
    error: null,
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // logout
  on(AuthActions.logout, () => ({
    ...initialAuthState,
  })),
);

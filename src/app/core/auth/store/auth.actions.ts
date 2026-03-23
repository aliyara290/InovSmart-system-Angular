import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { RegisterRequest, RegisterResponse, AuthTokens } from '../types/auth.types';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    // Registration
    'Register': props<{ payload: RegisterRequest }>(),
    'Register Success': props<{ response: RegisterResponse }>(),
    'Register Failure': props<{ error: string }>(),

    // Keycloak Login
    'Login Redirect': emptyProps(),
    'Login Callback': props<{ code: string }>(),
    'Login Success': props<{ tokens: AuthTokens; tenantId: string | null }>(),
    'Login Failure': props<{ error: string }>(),

    // Session
    'Logout': emptyProps(),
    'Restore Session': emptyProps(),
  },
});

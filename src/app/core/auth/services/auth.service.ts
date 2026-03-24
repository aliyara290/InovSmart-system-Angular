import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { RegisterRequest, RegisterResponse, AuthTokens } from '../types/auth.types';
import { KEYCLOAK_CONFIG, getKeycloakTokenUrl, getKeycloakAuthUrl, getKeycloakLogoutUrl } from './keycloak.config';
import {environmentsDev} from '../../../../environements/environments-dev';

interface KeycloakTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
  id_token?: string;
  session_state?: string;
  scope?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environmentsDev.GATEWAY_COMPANY_URL + "/companies/register";

  register(payload: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(this.apiUrl, payload);
  }

  exchangeCodeForTokens(code: string): Observable<AuthTokens> {
    const body = new HttpParams()
      .set('grant_type', 'authorization_code')
      .set('client_id', KEYCLOAK_CONFIG.clientId)
      .set('redirect_uri', KEYCLOAK_CONFIG.redirectUri)
      .set('code', code);

    const headers = new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded');

    return this.http
      .post<KeycloakTokenResponse>(getKeycloakTokenUrl(), body.toString(), { headers })
      .pipe(map((res) => this.mapTokenResponse(res)));
  }

  refreshAccessToken(refreshToken: string): Observable<AuthTokens> {
    const body = new HttpParams()
      .set('grant_type', 'refresh_token')
      .set('client_id', KEYCLOAK_CONFIG.clientId)
      .set('refresh_token', refreshToken);

    const headers = new HttpHeaders()
      .set('Content-Type', 'application/x-www-form-urlencoded');

    return this.http
      .post<KeycloakTokenResponse>(getKeycloakTokenUrl(), body.toString(), { headers })
      .pipe(map((res) => this.mapTokenResponse(res)));
  }

  buildKeycloakLoginUrl(): string {
    return getKeycloakAuthUrl();
  }

  buildKeycloakLogoutUrl(idTokenHint?: string): string {
    const logoutUrl = getKeycloakLogoutUrl();
    const params = new URLSearchParams({
      client_id: KEYCLOAK_CONFIG.clientId,
      post_logout_redirect_uri: `${window.location.origin}/login`,
    });
    if (idTokenHint) {
      params.set('id_token_hint', idTokenHint);
    }
    return `${logoutUrl}?${params.toString()}`;
  }

  private mapTokenResponse(res: KeycloakTokenResponse): AuthTokens {
    return {
      accessToken: res.access_token,
      refreshToken: res.refresh_token,
    };
  }
}

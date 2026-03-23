import { Injectable } from '@angular/core';
import { AuthTokens } from '../types/auth.types';

const ACCESS_TOKEN_KEY = 'inovsmart_access_token';
const REFRESH_TOKEN_KEY = 'inovsmart_refresh_token';
const TENANT_ID_KEY = 'inovsmart_tenant_id';

@Injectable({ providedIn: 'root' })
export class TokenService {
  setTokens(tokens: AuthTokens): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  setTenantId(tenantId: string): void {
    localStorage.setItem(TENANT_ID_KEY, tenantId);
  }

  getTenantId(): string | null {
    return localStorage.getItem(TENANT_ID_KEY);
  }

  clear(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(TENANT_ID_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}

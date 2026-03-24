import { KeycloakConfig } from '../types/auth.types';

export const KEYCLOAK_CONFIG: KeycloakConfig = {
  realm: 'InovSmart',
  clientId: 'frontend-client',
  baseUrl: 'http://localhost:8090',
  redirectUri: 'http://localhost:4200/auth/callback',
};

export function getKeycloakAuthUrl(): string {
  const { baseUrl, realm, clientId, redirectUri } = KEYCLOAK_CONFIG;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid profile email',
  });
  return `${baseUrl}/realms/${realm}/protocol/openid-connect/auth?${params.toString()}`;
}

export function getKeycloakTokenUrl(): string {
  const { baseUrl, realm } = KEYCLOAK_CONFIG;
  return `${baseUrl}/realms/${realm}/protocol/openid-connect/token`;
}

export function getKeycloakLogoutUrl(): string {
  const { baseUrl, realm } = KEYCLOAK_CONFIG;
  return `${baseUrl}/realms/${realm}/protocol/openid-connect/logout`;
}

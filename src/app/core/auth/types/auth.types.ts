export interface RegisterOwnerPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterCompanyPayload {
  name: string;
  email: string;
  phone: string;
  address: string;
  industry: string;
  subscriptionPlan: string;
}

export interface RegisterRequest {
  company: RegisterCompanyPayload;
  owner: RegisterOwnerPayload;
}

export interface RegisterResponse {
  tenantId: string;
  companyId: string;
  userId: string;
  accessToken: string;
  refreshToken: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  tenantId: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface KeycloakConfig {
  realm: string;
  clientId: string;
  baseUrl: string;
  redirectUri: string;
}

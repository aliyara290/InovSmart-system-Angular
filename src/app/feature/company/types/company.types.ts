export enum UserRole {
  OWNER = 'OWNER',
  MANAGER = 'MANAGER',
  ACCOUNTANT = 'ACCOUNTANT',
  EMPLOYEE = 'EMPLOYEE'
}

export enum CompanyStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  DELETED = 'DELETED'
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INVITED = 'INVITED',
  SUSPENDED = 'SUSPENDED',
  REMOVED = 'REMOVED'
}

export enum SubscriptionPlan {
  FREE = 'FREE',
  BASIC = 'BASIC',
  PROFESSIONAL = 'PROFESSIONAL',
  ENTERPRISE = 'ENTERPRISE'
}

export enum InvitationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  EXPIRED = 'EXPIRED',
  REVOKED = 'REVOKED'
}

export interface CompanyDto {
  name: string;
  email: string;
  phone: string;
  address: string;
  industry: string;
  subscriptionPlan: SubscriptionPlan;
}

export interface OwnerDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterCompanyRequest {
  company: CompanyDto;
  owner: OwnerDto;
}

export interface UpdateCompanyRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  industry: string;
  subscriptionPlan?: SubscriptionPlan;
}

export interface InviteUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export interface ChangeUserRoleRequest {
  role: UserRole;
}

export interface UpdateStatusRequest {
  companyStatus?: CompanyStatus;
  userStatus?: UserStatus;
}

export interface CompanyResponse {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  industry: string;
  subscriptionPlan: SubscriptionPlan;
  status: CompanyStatus;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterCompanyResponse {
  tenantId: string;
  companyId: string;
  userId: string;
  accessToken: string;
  refreshToken: string;
}

export interface CompanyUserResponse {
  id: string;
  tenantId: string;
  companyId: string;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  invitedBy: string;
  joinedAt: string;
  createdAt: string;
}

export interface CompanyInvitationResponse {
  id: string;
  tenantId: string;
  companyId: string;
  email: string;
  role: UserRole;
  status: InvitationStatus;
  expiresAt: string;
  createdAt: string;
}

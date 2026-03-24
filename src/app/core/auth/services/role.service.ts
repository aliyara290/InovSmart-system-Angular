import { Injectable, inject } from '@angular/core';
import { TokenService } from './token.service';
import { UserRole } from '../../../feature/company/types/company.types';

interface JwtPayload {
  realm_access?: {
    roles: string[];
  };
  resource_access?: {
    [key: string]: {
      roles: string[];
    };
  };
  exp?: number;
  sub?: string;
}

@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly tokenService = inject(TokenService);
  private cachedRoles: UserRole[] | null = null;

  getUserRoles(): UserRole[] {
    if (this.cachedRoles) {
      return this.cachedRoles;
    }

    const token = this.tokenService.getAccessToken();
    if (!token) {
      return [];
    }

    try {
      const payload = this.decodeToken(token);
      const roles = this.extractRolesFromPayload(payload);
      this.cachedRoles = roles;
      return roles;
    } catch (error) {
      console.error('Error extracting roles from token:', error);
      return [];
    }
  }

  hasRole(role: UserRole): boolean {
    const roles = this.getUserRoles();
    return roles.includes(role);
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const userRoles = this.getUserRoles();
    return roles.some(role => userRoles.includes(role));
  }

  clearCache(): void {
    this.cachedRoles = null;
  }

  private decodeToken(token: string): JwtPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT token format');
    }

    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  }

  private extractRolesFromPayload(payload: JwtPayload): UserRole[] {
    const rolesSet = new Set<string>();

    if (payload.realm_access?.roles) {
      payload.realm_access.roles.forEach(role => rolesSet.add(role));
    }

    if (payload.resource_access) {
      Object.values(payload.resource_access).forEach(resource => {
        resource.roles.forEach(role => rolesSet.add(role));
      });
    }

    const validRoles: UserRole[] = [];
    const roleValues = Object.values(UserRole);

    rolesSet.forEach(role => {
      if (roleValues.includes(role as UserRole)) {
        validRoles.push(role as UserRole);
      }
    });

    return validRoles;
  }
}

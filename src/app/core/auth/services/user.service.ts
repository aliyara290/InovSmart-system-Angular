import { Injectable, inject } from '@angular/core';
import { TokenService } from './token.service';

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  fullName: string;
  initials: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly tokenService = inject(TokenService);
  private cachedUserInfo: UserInfo | null = null;

  getUserInfo(): UserInfo | null {
    if (this.cachedUserInfo) {
      return this.cachedUserInfo;
    }

    const token = this.tokenService.getAccessToken();
    if (!token) {
      return null;
    }

    try {
      const payload = this.decodeToken(token);
      
      const firstName = payload.given_name || '';
      const lastName = payload.family_name || '';
      const email = payload.email || payload.preferred_username || '';
      const fullName = payload.name || `${firstName} ${lastName}`.trim() || email;
      const initials = this.generateInitials(firstName, lastName);

      this.cachedUserInfo = {
        firstName,
        lastName,
        email,
        fullName,
        initials
      };

      return this.cachedUserInfo;
    } catch (error) {
      console.error('Failed to decode user info from token', error);
      return null;
    }
  }

  private decodeToken(token: string): any {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }

    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  }

  private generateInitials(firstName: string, lastName: string): string {
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();
    
    if (firstInitial && lastInitial) {
      return `${firstInitial}${lastInitial}`;
    } else if (firstInitial) {
      return firstInitial;
    } else if (lastInitial) {
      return lastInitial;
    }
    
    return 'U';
  }

  clearCache(): void {
    this.cachedUserInfo = null;
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environmentsDev } from '../../../../../environements/environments-dev';
import {
  CompanyUserResponse,
  ChangeUserRoleRequest,
  UpdateStatusRequest
} from '../../types/company.types';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environmentsDev.GATEWAY_COMPANY_URL}/companies`;

  getUsers(tenantId: string): Observable<CompanyUserResponse[]> {
    return this.http.get<CompanyUserResponse[]>(`${this.baseUrl}/${tenantId}/users`);
  }

  getUserById(tenantId: string, userId: string): Observable<CompanyUserResponse> {
    return this.http.get<CompanyUserResponse>(`${this.baseUrl}/${tenantId}/users/${userId}`);
  }

  changeUserRole(tenantId: string, userId: string, request: ChangeUserRoleRequest): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${tenantId}/users/${userId}/role`, request);
  }

  changeUserStatus(tenantId: string, userId: string, request: UpdateStatusRequest): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${tenantId}/users/${userId}/status`, request);
  }

  removeUser(tenantId: string, userId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${tenantId}/users/${userId}`);
  }
}

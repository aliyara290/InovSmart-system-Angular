import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environmentsDev } from '../../../../../environements/environments-dev';
import { InviteUserRequest } from '../../types/company.types';

@Injectable({ providedIn: 'root' })
export class InvitationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environmentsDev.GATEWAY_COMPANY_URL}/companies`;

  inviteUser(tenantId: string, request: InviteUserRequest): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${tenantId}/users/invite`, request);
  }
}

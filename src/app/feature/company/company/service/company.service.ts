import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environmentsDev } from '../../../../../environements/environments-dev';
import {
  CompanyResponse,
  UpdateCompanyRequest,
  UpdateStatusRequest
} from '../../types/company.types';

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environmentsDev.GATEWAY_COMPANY_URL}/companies`;

  getCompany(tenantId: string): Observable<CompanyResponse> {
    return this.http.get<CompanyResponse>(`${this.baseUrl}/${tenantId}`);
  }

  updateCompany(tenantId: string, request: UpdateCompanyRequest): Observable<CompanyResponse> {
    return this.http.put<CompanyResponse>(`${this.baseUrl}/${tenantId}`, request);
  }

  updateCompanyStatus(tenantId: string, request: UpdateStatusRequest): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/${tenantId}/status`, request);
  }

  deleteCompany(tenantId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${tenantId}`);
  }
}

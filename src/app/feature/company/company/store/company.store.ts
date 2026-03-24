import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { CompanyService } from '../service/company.service';
import { TokenService } from '../../../../core/auth/services/token.service';
import {
  CompanyResponse,
  UpdateCompanyRequest,
  UpdateStatusRequest,
  CompanyStatus
} from '../../types/company.types';

interface CompanyState {
  company: CompanyResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: CompanyState = {
  company: null,
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class CompanyStore {
  private readonly companyService = inject(CompanyService);
  private readonly tokenService = inject(TokenService);
  private readonly stateSubject = new BehaviorSubject<CompanyState>(initialState);

  readonly state$: Observable<CompanyState> = this.stateSubject.asObservable();

  get company(): CompanyResponse | null {
    return this.stateSubject.value.company;
  }

  loadCompany(): void {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return;
    }

    this.setLoading(true);
    this.companyService.getCompany(tenantId)
      .pipe(
        tap(company => this.setState({ company, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load company');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  updateCompany(request: UpdateCompanyRequest): Observable<CompanyResponse | null> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(null);
    }

    this.setLoading(true);
    return this.companyService.updateCompany(tenantId, request)
      .pipe(
        tap(company => this.setState({ company, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to update company');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  updateCompanyStatus(status: CompanyStatus): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    const request: UpdateStatusRequest = { companyStatus: status };
    
    return this.companyService.updateCompanyStatus(tenantId, request)
      .pipe(
        tap(() => {
          const currentCompany = this.stateSubject.value.company;
          if (currentCompany) {
            this.setState({
              company: { ...currentCompany, status },
              loading: false,
              error: null
            });
          }
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to update company status');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  deleteCompany(): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    return this.companyService.deleteCompany(tenantId)
      .pipe(
        tap(() => this.setState({ company: null, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to delete company');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  private setState(state: CompanyState): void {
    this.stateSubject.next(state);
  }

  private setLoading(loading: boolean): void {
    this.stateSubject.next({ ...this.stateSubject.value, loading });
  }

  private setError(error: string): void {
    this.stateSubject.next({ ...this.stateSubject.value, error, loading: false });
  }

  reset(): void {
    this.stateSubject.next(initialState);
  }
}

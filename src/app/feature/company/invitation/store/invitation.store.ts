import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { InvitationService } from '../service/invitation.service';
import { TokenService } from '../../../../core/auth/services/token.service';
import { InviteUserRequest } from '../../types/company.types';

interface InvitationState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: InvitationState = {
  loading: false,
  success: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class InvitationStore {
  private readonly invitationService = inject(InvitationService);
  private readonly tokenService = inject(TokenService);
  private readonly stateSubject = new BehaviorSubject<InvitationState>(initialState);

  readonly state$: Observable<InvitationState> = this.stateSubject.asObservable();

  inviteUser(request: InviteUserRequest): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    return this.invitationService.inviteUser(tenantId, request)
      .pipe(
        tap(() => this.setState({ loading: false, success: true, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to send invitation');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  private setState(state: InvitationState): void {
    this.stateSubject.next(state);
  }

  private setLoading(loading: boolean): void {
    this.stateSubject.next({ ...this.stateSubject.value, loading });
  }

  private setError(error: string): void {
    this.stateSubject.next({ ...this.stateSubject.value, error, loading: false, success: false });
  }

  reset(): void {
    this.stateSubject.next(initialState);
  }
}

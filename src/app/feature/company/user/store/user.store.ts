import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { UserService } from '../service/user.service';
import { TokenService } from '../../../../core/auth/services/token.service';
import {
  CompanyUserResponse,
  ChangeUserRoleRequest,
  UpdateStatusRequest,
  UserRole,
  UserStatus
} from '../../types/company.types';

interface UserState {
  users: CompanyUserResponse[];
  selectedUser: CompanyUserResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  selectedUser: null,
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly userService = inject(UserService);
  private readonly tokenService = inject(TokenService);
  private readonly stateSubject = new BehaviorSubject<UserState>(initialState);

  readonly state$: Observable<UserState> = this.stateSubject.asObservable();

  get users(): CompanyUserResponse[] {
    return this.stateSubject.value.users;
  }

  get selectedUser(): CompanyUserResponse | null {
    return this.stateSubject.value.selectedUser;
  }

  loadUsers(forceReload = false): void {
    if (!forceReload && this.stateSubject.value.users.length > 0) {
      return;
    }

    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return;
    }

    this.setLoading(true);
    this.userService.getUsers(tenantId)
      .pipe(
        tap(users => this.setState({ ...this.stateSubject.value, users, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load users');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  loadUserById(userId: string): void {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return;
    }

    this.setLoading(true);
    this.userService.getUserById(tenantId, userId)
      .pipe(
        tap(user => this.setState({ ...this.stateSubject.value, selectedUser: user, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load user');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  changeUserRole(userId: string, role: UserRole): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    const request: ChangeUserRoleRequest = { role };

    return this.userService.changeUserRole(tenantId, userId, request)
      .pipe(
        tap(() => {
          this.loadUsers(true);
          this.setState({ ...this.stateSubject.value, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to change user role');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  changeUserStatus(userId: string, status: UserStatus): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    const request: UpdateStatusRequest = { userStatus: status };

    return this.userService.changeUserStatus(tenantId, userId, request)
      .pipe(
        tap(() => {
          const users = this.stateSubject.value.users.map(user =>
            user.userId === userId ? { ...user, status } : user
          );
          this.setState({ ...this.stateSubject.value, users, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to change user status');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  removeUser(userId: string): Observable<void> {
    const tenantId = this.tokenService.getTenantId();
    if (!tenantId) {
      this.setError('Tenant ID not found');
      return of(undefined);
    }

    this.setLoading(true);
    return this.userService.removeUser(tenantId, userId)
      .pipe(
        tap(() => {
          const users = this.stateSubject.value.users.filter(user => user.userId !== userId);
          this.setState({ ...this.stateSubject.value, users, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to remove user');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  private setState(state: UserState): void {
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

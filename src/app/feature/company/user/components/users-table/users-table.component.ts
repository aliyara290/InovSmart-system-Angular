import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyUserResponse, UserRole, UserStatus } from '../../../types/company.types';
import { RoleService } from '../../../../../core/auth/services/role.service';

@Component({
  selector: 'app-users-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-table.component.html',
  styleUrl: './users-table.component.css'
})
export class UsersTableComponent {
  private readonly roleService = inject(RoleService);

  @Input() users: CompanyUserResponse[] = [];
  @Input() loading = false;
  @Output() changeRole = new EventEmitter<{ userId: string; role: UserRole }>();
  @Output() changeStatus = new EventEmitter<{ userId: string; status: UserStatus }>();
  @Output() removeUser = new EventEmitter<string>();

  sortColumn: keyof CompanyUserResponse = 'email';
  sortDirection: 'asc' | 'desc' = 'asc';
  currentPage = 1;
  itemsPerPage = 10;

  readonly userRoles = Object.values(UserRole);
  readonly userStatuses = Object.values(UserStatus);

  get isOwner(): boolean {
    return this.roleService.hasRole(UserRole.OWNER);
  }

  get canManageUsers(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  get sortedUsers(): CompanyUserResponse[] {
    const sorted = [...this.users].sort((a, b) => {
      const aValue = a[this.sortColumn];
      const bValue = b[this.sortColumn];

      if (aValue < bValue) return this.sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }

  get paginatedUsers(): CompanyUserResponse[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.sortedUsers.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.users.length / this.itemsPerPage);
  }

  sort(column: keyof CompanyUserResponse): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  onChangeRole(userId: string, event: Event): void {
    const target = event.target as HTMLSelectElement;
    const role = target.value as UserRole;
    this.changeRole.emit({ userId, role });
  }

  onChangeStatus(userId: string, event: Event): void {
    const target = event.target as HTMLSelectElement;
    const status = target.value as UserStatus;
    this.changeStatus.emit({ userId, status });
  }

  onRemoveUser(userId: string): void {
    if (confirm('Are you sure you want to remove this user?')) {
      this.removeUser.emit(userId);
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  protected readonly Math = Math;
}

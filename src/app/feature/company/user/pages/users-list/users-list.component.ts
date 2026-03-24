import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../store/user.store';
import { UsersTableComponent } from '../../components/users-table/users-table.component';
import { UserRole, UserStatus } from '../../../types/company.types';
import { RoleService } from '../../../../../core/auth/services/role.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, RouterLink, UsersTableComponent],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent implements OnInit {
  private readonly userStore = inject(UserStore);
  private readonly roleService = inject(RoleService);

  readonly state$ = this.userStore.state$;

  get canInvite(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  ngOnInit(): void {
    this.userStore.loadUsers();
  }

  onChangeRole(data: { userId: string; role: UserRole }): void {
    this.userStore.changeUserRole(data.userId, data.role).subscribe();
  }

  onChangeStatus(data: { userId: string; status: UserStatus }): void {
    this.userStore.changeUserStatus(data.userId, data.status).subscribe();
  }

  onRemoveUser(userId: string): void {
    this.userStore.removeUser(userId).subscribe();
  }

  refreshUsers(): void {
    this.userStore.loadUsers(true);
  }

  get totalUsers(): number {
    return this.userStore.users.length;
  }

  get activeUsers(): number {
    return this.userStore.users.filter(u => u.status === UserStatus.ACTIVE).length;
  }

  get pendingUsers(): number {
    return this.userStore.users.filter(u => u.status === UserStatus.INVITED).length;
  }

  get adminUsers(): number {
    return this.userStore.users.filter(u => 
      u.role === UserRole.OWNER || u.role === UserRole.MANAGER
    ).length;
  }

  get ownerCount(): number {
    return this.userStore.users.filter(u => u.role === UserRole.OWNER).length;
  }

  get managerCount(): number {
    return this.userStore.users.filter(u => u.role === UserRole.MANAGER).length;
  }

  get accountantCount(): number {
    return this.userStore.users.filter(u => u.role === UserRole.ACCOUNTANT).length;
  }

  get employeeCount(): number {
    return this.userStore.users.filter(u => u.role === UserRole.EMPLOYEE).length;
  }
}

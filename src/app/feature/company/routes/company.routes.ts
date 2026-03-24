import { Routes } from '@angular/router';
import { authGuard } from '../../../core/auth/guards/auth.guard';
import { roleGuard } from '../../../core/auth/guards/role.guard';
import { UserRole } from '../types/company.types';

export const companyRoutes: Routes = [
  {
    path: 'profile',
    loadComponent: () =>
      import('../company/pages/company-profile/company-profile.component').then(
        (m) => m.CompanyProfileComponent
      ),
    canActivate: [authGuard]
  },
  {
    path: 'users',
    loadComponent: () =>
      import('../user/pages/users-list/users-list.component').then(
        (m) => m.UsersListComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT, UserRole.EMPLOYEE]
    }
  },
  {
    path: 'invite',
    loadComponent: () =>
      import('../invitation/pages/invite-user/invite-user.component').then(
        (m) => m.InviteUserComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER]
    }
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('../company/pages/company-settings/company-settings.component').then(
        (m) => m.CompanySettingsComponent
      ),
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'profile',
    pathMatch: 'full'
  }
];

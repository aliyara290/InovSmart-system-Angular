import { Routes } from '@angular/router';
import { authGuard } from '../../../core/auth/guards/auth.guard';
import { roleGuard } from '../../../core/auth/guards/role.guard';
import { UserRole } from '../../company/types/company.types';

export const supplyRoutes: Routes = [
  {
    path: 'suppliers',
    loadComponent: () =>
      import('../suppliers/pages/suppliers-list/suppliers-list.component').then(
        (m) => m.SuppliersListComponent
      ),
    canActivate: [authGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT, UserRole.EMPLOYEE]
    }
  },
  {
    path: 'suppliers/create',
    loadComponent: () =>
      import('../suppliers/pages/supplier-form/supplier-form.component').then(
        (m) => m.SupplierFormComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER]
    }
  },
  {
    path: 'suppliers/:id/edit',
    loadComponent: () =>
      import('../suppliers/pages/supplier-form/supplier-form.component').then(
        (m) => m.SupplierFormComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER]
    }
  },
  {
    path: 'orders',
    loadComponent: () =>
      import('../orders/pages/orders-list/orders-list.component').then(
        (m) => m.OrdersListComponent
      ),
    canActivate: [authGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT, UserRole.EMPLOYEE]
    }
  },
  {
    path: 'orders/create',
    loadComponent: () =>
      import('../orders/pages/order-create/order-create.component').then(
        (m) => m.OrderCreateComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER]
    }
  },
  {
    path: 'orders/:id',
    loadComponent: () =>
      import('../orders/pages/order-details/order-details.component').then(
        (m) => m.OrderDetailsComponent
      ),
    canActivate: [authGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT, UserRole.EMPLOYEE]
    }
  },
  {
    path: 'low-stock',
    loadComponent: () =>
      import('../low-stock/pages/low-stock-list/low-stock-list.component').then(
        (m) => m.LowStockListComponent
      ),
    canActivate: [authGuard, roleGuard],
    data: {
      roles: [UserRole.OWNER, UserRole.MANAGER]
    }
  },
  {
    path: '',
    redirectTo: 'orders',
    pathMatch: 'full'
  }
];

import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
  // Public Auth Routes
  {
    path: 'login',
    loadComponent: () =>
      import('./feature/auth/pages/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./feature/auth/pages/register/register.component').then(
        (m) => m.RegisterComponent,
      ),
  },
  {
    path: 'auth/callback',
    loadComponent: () =>
      import('./feature/auth/pages/callback/callback.component').then(
        (m) => m.CallbackComponent,
      ),
  },

  // Protected Routes
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/wrapper/wrapper.component').then((m) => m.WrapperComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard/overview', pathMatch: 'full' },
      {
        path: 'dashboard/overview',
        loadComponent: () =>
          import('./feature/dashboard/pages/overview/overview.component').then(
            (m) => m.OverviewComponent,
          ),
      },

      // Sales
      {
        path: 'sales/quotes',
        loadComponent: () =>
          import('./feature/sales/pages/quotes/quotes.component').then(
            (m) => m.QuotesComponent,
          ),
      },
      {
        path: 'sales/invoices',
        loadComponent: () =>
          import('./feature/sales/pages/invoices/invoices.component').then(
            (m) => m.InvoicesComponent,
          ),
      },
      {
        path: 'sales/customers',
        loadComponent: () =>
          import('./feature/sales/pages/customers/customers.component').then(
            (m) => m.CustomersComponent,
          ),
      },

      //  Inventory
      {
        path: 'inventory/products',
        loadComponent: () =>
          import('./feature/inventory/pages/products/products.component').then(
            (m) => m.ProductsComponent,
          ),
      },
      {
        path: 'inventory/stock-levels',
        loadComponent: () =>
          import('./feature/inventory/pages/stock-levels/stock-levels.component').then(
            (m) => m.StockLevelsComponent,
          ),
      },
      {
        path: 'inventory/stock-movements',
        loadComponent: () =>
          import('./feature/inventory/pages/stock-movements/stock-movements.component').then(
            (m) => m.StockMovementsComponent,
          ),
      },

      //  Suppliers
      {
        path: 'suppliers/list',
        loadComponent: () =>
          import('./feature/suppliers/pages/suppliers-list/suppliers-list.component').then(
            (m) => m.SuppliersListComponent,
          ),
      },
      {
        path: 'suppliers/purchase-orders',
        loadComponent: () =>
          import('./feature/suppliers/pages/purchase-orders/purchase-orders.component').then(
            (m) => m.PurchaseOrdersComponent,
          ),
      },
      {
        path: 'suppliers/catalog',
        loadComponent: () =>
          import('./feature/suppliers/pages/supplier-catalog/supplier-catalog.component').then(
            (m) => m.SupplierCatalogComponent,
          ),
      },

      //  Documents
      {
        path: 'documents/generated-pdfs',
        loadComponent: () =>
          import('./feature/documents/pages/generated-pdfs/generated-pdfs.component').then(
            (m) => m.GeneratedPdfsComponent,
          ),
      },
      {
        path: 'documents/download-center',
        loadComponent: () =>
          import('./feature/documents/pages/download-center/download-center.component').then(
            (m) => m.DownloadCenterComponent,
          ),
      },
      {
        path: 'documents/status-tracking',
        loadComponent: () =>
          import('./feature/documents/pages/status-tracking/status-tracking.component').then(
            (m) => m.StatusTrackingComponent,
          ),
      },

      //  Employees
      {
        path: 'employees/users',
        loadComponent: () =>
          import('./feature/employees/pages/users/users.component').then(
            (m) => m.UsersComponent,
          ),
      },
      {
        path: 'employees/roles-permissions',
        loadComponent: () =>
          import('./feature/employees/pages/roles-permissions/roles-permissions.component').then(
            (m) => m.RolesPermissionsComponent,
          ),
      },

      //  Company
      {
        path: 'company/profile',
        loadComponent: () =>
          import('./feature/company/pages/profile/profile.component').then(
            (m) => m.ProfileComponent,
          ),
      },
      {
        path: 'company/settings',
        loadComponent: () =>
          import('./feature/company/pages/settings/settings.component').then(
            (m) => m.CompanySettingsComponent,
          ),
      },
      {
        path: 'company/subscription',
        loadComponent: () =>
          import('./feature/company/pages/subscription/subscription.component').then(
            (m) => m.SubscriptionComponent,
          ),
      },

      //  Settings
      {
        path: 'settings/integrations',
        loadComponent: () =>
          import('./feature/settings/pages/integrations/integrations.component').then(
            (m) => m.IntegrationsComponent,
          ),
      },
      {
        path: 'settings/preferences',
        loadComponent: () =>
          import('./feature/settings/pages/preferences/preferences.component').then(
            (m) => m.PreferencesComponent,
          ),
      },

      { path: '**', redirectTo: 'dashboard/overview' },
    ],
  },
];

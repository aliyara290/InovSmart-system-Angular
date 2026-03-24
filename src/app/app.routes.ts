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
        path: 'inventory/categories',
        loadComponent: () =>
          import('./feature/inventory/categories/pages/category-list/category-list.component').then(
            (m) => m.CategoryListComponent,
          ),
      },
      {
        path: 'inventory/products',
        loadComponent: () =>
          import('./feature/inventory/products/pages/product-list/product-list.component').then(
            (m) => m.ProductListComponent,
          ),
      },
      {
        path: 'inventory/stocks',
        loadComponent: () =>
          import('./feature/inventory/stock/pages/stock-list/stock-list.component').then(
            (m) => m.StockListComponent,
          ),
      },
      {
        path: 'inventory/stocks/:productId/history',
        loadComponent: () =>
          import('./feature/inventory/stock-history/pages/history-list/history-list.component').then(
            (m) => m.HistoryListComponent,
          ),
      },


      //  Company
      {
        path: 'company',
        loadChildren: () =>
          import('./feature/company/routes/company.routes').then(
            (m) => m.companyRoutes
          ),
      },

      //  Supply
      {
        path: 'supply',
        loadChildren: () =>
          import('./feature/supply/routes/supply.routes').then(
            (m) => m.supplyRoutes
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

import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { authReducer } from './core/auth/store/auth.reducer';
import * as authEffects from './core/auth/store/auth.effects';
import { authInterceptor } from './core/auth/interceptors/auth.interceptor';

// Inventory Stores
import { categoryFeature } from './feature/inventory/categories/store/category.reducer';
import * as categoryEffects from './feature/inventory/categories/store/category.effects';
import { productFeature } from './feature/inventory/products/store/product.reducer';
import * as productEffects from './feature/inventory/products/store/product.effects';
import { stockFeature } from './feature/inventory/stock/store/stock.reducer';
import * as stockEffects from './feature/inventory/stock/store/stock.effects';
import { historyFeature } from './feature/inventory/stock-history/store/history.reducer';
import * as historyEffects from './feature/inventory/stock-history/store/history.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    provideStore({
      auth: authReducer,
      [categoryFeature.name]: categoryFeature.reducer,
      [productFeature.name]: productFeature.reducer,
      [stockFeature.name]: stockFeature.reducer,
      [historyFeature.name]: historyFeature.reducer,
    }),
    provideEffects([
      authEffects,
      categoryEffects,
      productEffects,
      stockEffects,
      historyEffects,
    ]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
    }),
  ],
};

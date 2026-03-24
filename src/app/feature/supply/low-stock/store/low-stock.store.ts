import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { OrdersService } from '../../orders/service/orders.service';
import { LowStockProductResponse } from '../../types/supply.types';

interface LowStockState {
  products: LowStockProductResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: LowStockState = {
  products: [],
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class LowStockStore {
  private readonly ordersService = inject(OrdersService);
  private readonly stateSubject = new BehaviorSubject<LowStockState>(initialState);

  readonly state$: Observable<LowStockState> = this.stateSubject.asObservable();

  get products(): LowStockProductResponse[] {
    return this.stateSubject.value.products;
  }

  loadLowStockProducts(forceReload = false): void {
    if (!forceReload && this.stateSubject.value.products.length > 0) {
      return;
    }

    this.setLoading(true);
    this.ordersService.getLowStockProducts()
      .pipe(
        tap(products => this.setState({ products, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load low stock products');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  private setState(state: LowStockState): void {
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

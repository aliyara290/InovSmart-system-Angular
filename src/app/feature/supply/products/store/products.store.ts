import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { ProductsService } from '../service/products.service';
import { Product } from '../../types/supply.types';

interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class ProductsStore {
  private readonly productsService = inject(ProductsService);
  private readonly stateSubject = new BehaviorSubject<ProductsState>(initialState);
  private hasLoaded = false;

  readonly state$: Observable<ProductsState> = this.stateSubject.asObservable();

  get products(): Product[] {
    return this.stateSubject.value.products;
  }

  loadProducts(forceReload = false): void {
    if (this.hasLoaded && !forceReload) {
      return;
    }

    this.setLoading(true);
    this.productsService.getProducts()
      .pipe(
        tap(products => {
          this.hasLoaded = true;
          this.setState({ products, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to load products');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  private setState(state: ProductsState): void {
    this.stateSubject.next(state);
  }

  private setLoading(loading: boolean): void {
    this.stateSubject.next({ ...this.stateSubject.value, loading });
  }

  private setError(error: string): void {
    this.stateSubject.next({ ...this.stateSubject.value, error, loading: false });
  }

  reset(): void {
    this.hasLoaded = false;
    this.stateSubject.next(initialState);
  }
}

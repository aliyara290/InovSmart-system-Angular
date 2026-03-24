import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { SuppliersService } from '../service/suppliers.service';
import {
  SupplierResponse,
  CreateSupplierRequest,
  UpdateSupplierRequest
} from '../../types/supply.types';

interface SuppliersState {
  suppliers: SupplierResponse[];
  selectedSupplier: SupplierResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: SuppliersState = {
  suppliers: [],
  selectedSupplier: null,
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class SuppliersStore {
  private readonly suppliersService = inject(SuppliersService);
  private readonly stateSubject = new BehaviorSubject<SuppliersState>(initialState);

  readonly state$: Observable<SuppliersState> = this.stateSubject.asObservable();

  get suppliers(): SupplierResponse[] {
    return this.stateSubject.value.suppliers;
  }

  get selectedSupplier(): SupplierResponse | null {
    return this.stateSubject.value.selectedSupplier;
  }

  loadSuppliers(forceReload = false): void {
    if (!forceReload && this.stateSubject.value.suppliers.length > 0) {
      return;
    }

    this.setLoading(true);
    this.suppliersService.getSuppliers()
      .pipe(
        tap(suppliers => this.setState({ ...this.stateSubject.value, suppliers, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load suppliers');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  loadSupplierById(id: string): void {
    this.setLoading(true);
    this.suppliersService.getSupplierById(id)
      .pipe(
        tap(supplier => this.setState({ ...this.stateSubject.value, selectedSupplier: supplier, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load supplier');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  createSupplier(request: CreateSupplierRequest): Observable<SupplierResponse | null> {
    this.setLoading(true);
    return this.suppliersService.createSupplier(request)
      .pipe(
        tap(supplier => {
          const suppliers = [...this.stateSubject.value.suppliers, supplier];
          this.setState({ ...this.stateSubject.value, suppliers, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to create supplier');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  updateSupplier(id: string, request: UpdateSupplierRequest): Observable<SupplierResponse | null> {
    this.setLoading(true);
    return this.suppliersService.updateSupplier(id, request)
      .pipe(
        tap(supplier => {
          const suppliers = this.stateSubject.value.suppliers.map(s =>
            s.id === id ? supplier : s
          );
          this.setState({ ...this.stateSubject.value, suppliers, selectedSupplier: supplier, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to update supplier');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  deleteSupplier(id: string): Observable<void> {
    this.setLoading(true);
    return this.suppliersService.deleteSupplier(id)
      .pipe(
        tap(() => {
          const suppliers = this.stateSubject.value.suppliers.filter(s => s.id !== id);
          this.setState({ ...this.stateSubject.value, suppliers, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to delete supplier');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  private setState(state: SuppliersState): void {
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

import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';
import { OrdersService } from '../service/orders.service';
import {
  OrderResponse,
  CreateOrderRequest,
  UpdateOrderStatusRequest,
  OrderStatus
} from '../../types/supply.types';

interface OrdersState {
  orders: OrderResponse[];
  selectedOrder: OrderResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  orders: [],
  selectedOrder: null,
  loading: false,
  error: null
};

@Injectable({ providedIn: 'root' })
export class OrdersStore {
  private readonly ordersService = inject(OrdersService);
  private readonly stateSubject = new BehaviorSubject<OrdersState>(initialState);

  readonly state$: Observable<OrdersState> = this.stateSubject.asObservable();

  get orders(): OrderResponse[] {
    return this.stateSubject.value.orders;
  }

  get selectedOrder(): OrderResponse | null {
    return this.stateSubject.value.selectedOrder;
  }

  loadOrders(forceReload = false): void {
    if (!forceReload && this.stateSubject.value.orders.length > 0) {
      return;
    }

    this.setLoading(true);
    this.ordersService.getOrders()
      .pipe(
        tap(orders => this.setState({ ...this.stateSubject.value, orders, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load orders');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  loadOrderById(id: string): void {
    this.setLoading(true);
    this.ordersService.getOrderById(id)
      .pipe(
        tap(order => this.setState({ ...this.stateSubject.value, selectedOrder: order, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load order');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  loadOrdersBySupplier(supplierId: string): void {
    this.setLoading(true);
    this.ordersService.getOrdersBySupplier(supplierId)
      .pipe(
        tap(orders => this.setState({ ...this.stateSubject.value, orders, loading: false, error: null })),
        catchError(error => {
          this.setError(error.message || 'Failed to load supplier orders');
          return of([]);
        }),
        finalize(() => this.setLoading(false))
      )
      .subscribe();
  }

  createOrder(request: CreateOrderRequest): Observable<OrderResponse | null> {
    this.setLoading(true);
    return this.ordersService.createOrder(request)
      .pipe(
        tap(order => {
          const orders = [...this.stateSubject.value.orders, order];
          this.setState({ ...this.stateSubject.value, orders, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to create order');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  updateOrderStatus(id: string, status: OrderStatus): Observable<OrderResponse | null> {
    this.setLoading(true);
    const request: UpdateOrderStatusRequest = { status };

    return this.ordersService.updateOrderStatus(id, request)
      .pipe(
        tap(order => {
          const orders = this.stateSubject.value.orders.map(o =>
            o.id === id ? order : o
          );
          this.setState({ ...this.stateSubject.value, orders, selectedOrder: order, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to update order status');
          return of(null);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  cancelOrder(id: string): Observable<void> {
    this.setLoading(true);
    return this.ordersService.cancelOrder(id)
      .pipe(
        tap(() => {
          const orders = this.stateSubject.value.orders.filter(o => o.id !== id);
          this.setState({ ...this.stateSubject.value, orders, loading: false, error: null });
        }),
        catchError(error => {
          this.setError(error.message || 'Failed to cancel order');
          return of(undefined);
        }),
        finalize(() => this.setLoading(false))
      );
  }

  private setState(state: OrdersState): void {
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

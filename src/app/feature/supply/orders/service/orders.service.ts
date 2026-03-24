import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environmentsDev } from '../../../../../environements/environments-dev';
import {
  CreateOrderRequest,
  OrderResponse,
  UpdateOrderStatusRequest,
  LowStockProductResponse
} from '../../types/supply.types';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environmentsDev.GATEWAY_SUPPLY_URL}/orders`;

  createOrder(request: CreateOrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.baseUrl, request);
  }

  getOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(this.baseUrl);
  }

  getOrderById(id: string): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.baseUrl}/${id}`);
  }

  getOrdersBySupplier(supplierId: string): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.baseUrl}/supplier/${supplierId}`);
  }

  updateOrderStatus(id: string, request: UpdateOrderStatusRequest): Observable<OrderResponse> {
    return this.http.patch<OrderResponse>(`${this.baseUrl}/${id}/status`, request);
  }

  cancelOrder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getLowStockProducts(): Observable<LowStockProductResponse[]> {
    return this.http.get<LowStockProductResponse[]>(`${this.baseUrl}/low-stock-products`);
  }
}

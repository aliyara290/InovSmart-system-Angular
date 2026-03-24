import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StockResponse, AdjustStockRequest, ReserveStockRequest } from '../../types/inventory.types';
import {environmentsDev} from '../../../../../environements/environments-dev';

@Injectable({ providedIn: 'root' })
export class StockService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environmentsDev.GATEWAY_INVENTORY_URL + '/stocks';

  getAll(): Observable<StockResponse[]> {
    return this.http.get<StockResponse[]>(this.baseUrl);
  }

  getByProduct(productId: string): Observable<StockResponse> {
    return this.http.get<StockResponse>(`${this.baseUrl}/product/${productId}`);
  }

  adjust(productId: string, payload: AdjustStockRequest): Observable<StockResponse> {
    return this.http.put<StockResponse>(`${this.baseUrl}/product/${productId}/adjust`, payload);
  }

  reserve(productId: string, payload: ReserveStockRequest): Observable<StockResponse> {
    return this.http.put<StockResponse>(`${this.baseUrl}/product/${productId}/reserve`, payload);
  }

  release(productId: string, payload: ReserveStockRequest): Observable<StockResponse> {
    return this.http.put<StockResponse>(`${this.baseUrl}/product/${productId}/release`, payload);
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StockHistoryResponse } from '../../types/inventory.types';
import {environmentsDev} from '../../../../../environements/environments-dev';

@Injectable({ providedIn: 'root' })
export class StockHistoryService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environmentsDev.GATEWAY_INVENTORY_URL + '/stocks';

  getByProduct(productId: string): Observable<StockHistoryResponse[]> {
    return this.http.get<StockHistoryResponse[]>(`${this.baseUrl}/product/${productId}/history`);
  }
}

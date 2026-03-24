import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { LucideAngularModule, SlidersHorizontal, Lock, Unlock, History } from 'lucide-angular';
import { SlicePipe } from '@angular/common';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../../../shared/components/loader/loader.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { AdjustStockModalComponent } from '../../components/adjust-stock-modal/adjust-stock-modal.component';
import { ReserveStockModalComponent } from '../../components/reserve-stock-modal/reserve-stock-modal.component';
import { StockActions } from '../../store/stock.actions';
import { selectAllStocks, selectStockLoading } from '../../store/stock.selectors';
import { StockResponse } from '../../../types/inventory.types';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [
    RouterLink,
    MatTableModule, MatSortModule, MatPaginatorModule,
    LucideAngularModule, PageHeaderComponent, LoaderComponent,
    StatusBadgeComponent, AdjustStockModalComponent, ReserveStockModalComponent,
    SlicePipe,
  ],
  templateUrl: 'stock-list.component.html',
  styleUrl: 'stock-list.component.css',
})
export class StockListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  readonly stocks = this.store.selectSignal(selectAllStocks);
  readonly loading = this.store.selectSignal(selectStockLoading);

  readonly displayedColumns = ['productId', 'quantityTotal', 'quantityReserved', 'availableQuantity', 'status', 'actions'];
  readonly adjustIcon = SlidersHorizontal;
  readonly reserveIcon = Lock;
  readonly releaseIcon = Unlock;
  readonly historyIcon = History;

  readonly showAdjustModal = signal(false);
  readonly showReserveModal = signal(false);
  readonly reserveMode = signal<'reserve' | 'release'>('reserve');
  readonly activeStock = signal<StockResponse | null>(null);

  pageIndex = 0;
  pageSize = 10;
  sortedData: StockResponse[] = [];

  ngOnInit(): void {
    this.store.dispatch(StockActions.loadStocks());
  }

  get paginatedData(): StockResponse[] {
    const data = this.sortedData.length ? this.sortedData : this.stocks();
    const start = this.pageIndex * this.pageSize;
    return data.slice(start, start + this.pageSize);
  }

  onSort(sort: Sort): void {
    const data = [...this.stocks()];
    if (!sort.active || sort.direction === '') { this.sortedData = []; return; }
    const dir = sort.direction === 'asc' ? 1 : -1;
    this.sortedData = data.sort((a, b) => {
      switch (sort.active) {
        case 'quantityTotal': return (a.quantityTotal - b.quantityTotal) * dir;
        case 'availableQuantity': return (a.availableQuantity - b.availableQuantity) * dir;
        case 'quantityReserved': return (a.quantityReserved - b.quantityReserved) * dir;
        default: return 0;
      }
    });
  }

  onPage(event: PageEvent): void { this.pageIndex = event.pageIndex; this.pageSize = event.pageSize; }

  openAdjust(s: StockResponse): void { this.activeStock.set(s); this.showAdjustModal.set(true); }
  closeAdjust(): void { this.showAdjustModal.set(false); this.activeStock.set(null); }

  openReserve(s: StockResponse): void { this.activeStock.set(s); this.reserveMode.set('reserve'); this.showReserveModal.set(true); }
  openRelease(s: StockResponse): void { this.activeStock.set(s); this.reserveMode.set('release'); this.showReserveModal.set(true); }
  closeReserve(): void { this.showReserveModal.set(false); this.activeStock.set(null); }

  viewHistory(s: StockResponse): void {
    this.router.navigate(['/inventory/stocks', s.productId, 'history']);
  }

  get totalStock(): number {
    return this.stocks().reduce((sum, s) => sum + s.quantityTotal, 0);
  }

  get totalReserved(): number {
    return this.stocks().reduce((sum, s) => sum + s.quantityReserved, 0);
  }

  get totalAvailable(): number {
    return this.stocks().reduce((sum, s) => sum + s.availableQuantity, 0);
  }

  get availabilityRate(): number {
    if (this.totalStock === 0) return 0;
    return Math.round((this.totalAvailable / this.totalStock) * 100);
  }

  get reservedRate(): number {
    if (this.totalStock === 0) return 0;
    return Math.round((this.totalReserved / this.totalStock) * 100);
  }
}

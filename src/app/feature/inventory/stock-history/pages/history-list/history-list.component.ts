import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { LucideAngularModule, ArrowLeft, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-angular';
import { SlicePipe } from '@angular/common';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../../../shared/components/loader/loader.component';
import { HistoryActions } from '../../store/history.actions';
import { selectHistoryEntries, selectHistoryLoading } from '../../store/history.selectors';
import { StockHistoryResponse, MovementType } from '../../../types/inventory.types';

@Component({
  selector: 'app-history-list',
  standalone: true,
  imports: [
    MatTableModule, MatPaginatorModule,
    LucideAngularModule, SlicePipe, RouterLink,
    PageHeaderComponent, LoaderComponent,
  ],
  templateUrl: 'history-list.component.html',
  styleUrl: 'history-list.component.css',
})
export class HistoryListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  readonly entries = this.store.selectSignal(selectHistoryEntries);
  readonly loading = this.store.selectSignal(selectHistoryLoading);

  readonly displayedColumns = ['movementType', 'quantityChange', 'before', 'after', 'reason', 'referenceType'];
  readonly arrowLeft = ArrowLeft;

  productId = '';
  pageIndex = 0;
  pageSize = 10;

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('productId') ?? '';
    if (this.productId) {
      this.store.dispatch(HistoryActions.loadHistory({ productId: this.productId }));
    }
  }

  get paginatedData(): StockHistoryResponse[] {
    const start = this.pageIndex * this.pageSize;
    return this.entries().slice(start, start + this.pageSize);
  }

  onPage(event: PageEvent): void { this.pageIndex = event.pageIndex; this.pageSize = event.pageSize; }

  getMovementLabel(type: MovementType): string {
    return type.charAt(0) + type.slice(1).toLowerCase();
  }

  getMovementClass(type: MovementType): string {
    switch (type) {
      case MovementType.IN: return 'movement-in';
      case MovementType.OUT: return 'movement-out';
      case MovementType.ADJUSTMENT: return 'movement-adj';
      case MovementType.RETURN: return 'movement-in';
      case MovementType.TRANSFER: return 'movement-adj';
      default: return '';
    }
  }

  getChangePrefix(change: number): string {
    return change >= 0 ? '+' : '';
  }

  get totalStockIn(): number {
    return this.entries()
      .filter(e => e.quantityChange > 0)
      .reduce((sum, e) => sum + e.quantityChange, 0);
  }

  get totalStockOut(): number {
    return this.entries()
      .filter(e => e.quantityChange < 0)
      .reduce((sum, e) => sum + Math.abs(e.quantityChange), 0);
  }

  get netChange(): number {
    return this.entries().reduce((sum, e) => sum + e.quantityChange, 0);
  }

  get inMovements(): number {
    return this.entries().filter(e => 
      e.movementType === MovementType.IN || e.movementType === MovementType.RETURN
    ).length;
  }

  get outMovements(): number {
    return this.entries().filter(e => e.movementType === MovementType.OUT).length;
  }

  get adjustmentMovements(): number {
    return this.entries().filter(e => 
      e.movementType === MovementType.ADJUSTMENT || e.movementType === MovementType.TRANSFER
    ).length;
  }
}

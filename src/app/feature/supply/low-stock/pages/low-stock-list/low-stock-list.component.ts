import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LowStockStore } from '../../store/low-stock.store';
import { LowStockProductResponse } from '../../../types/supply.types';

@Component({
  selector: 'app-low-stock-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './low-stock-list.component.html',
  styleUrl: './low-stock-list.component.css'
})
export class LowStockListComponent implements OnInit {
  private readonly lowStockStore = inject(LowStockStore);

  readonly state$ = this.lowStockStore.state$;

  sortColumn: keyof LowStockProductResponse = 'currentStock';
  sortDirection: 'asc' | 'desc' = 'asc';

  get sortedProducts(): LowStockProductResponse[] {
    const products = this.lowStockStore.products;
    return [...products].sort((a, b) => {
      const aValue = a[this.sortColumn];
      const bValue = b[this.sortColumn];

      if (aValue < bValue) return this.sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  ngOnInit(): void {
    this.lowStockStore.loadLowStockProducts();
  }

  sort(column: keyof LowStockProductResponse): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  refreshProducts(): void {
    this.lowStockStore.loadLowStockProducts(true);
  }

  getStockPercentage(product: LowStockProductResponse): number {
    if (product.minStock === 0) return 100;
    return (product.currentStock / product.minStock) * 100;
  }

  getStockStatusClass(status: string): string {
    switch (status.toUpperCase()) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800';
      case 'LOW':
        return 'bg-yellow-100 text-yellow-800';
      case 'ADEQUATE':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  get criticalProducts(): number {
    return this.lowStockStore.products.filter(p => p.stockStatus.toUpperCase() === 'CRITICAL').length;
  }

  get lowProducts(): number {
    return this.lowStockStore.products.filter(p => p.stockStatus.toUpperCase() === 'LOW').length;
  }

  get adequateProducts(): number {
    return this.lowStockStore.products.filter(p => p.stockStatus.toUpperCase() === 'ADEQUATE').length;
  }

  get criticalPercentage(): number {
    const total = this.sortedProducts.length;
    if (total === 0) return 0;
    return Math.round((this.criticalProducts / total) * 100);
  }

  get lowPercentage(): number {
    const total = this.sortedProducts.length;
    if (total === 0) return 0;
    return Math.round((this.lowProducts / total) * 100);
  }

  get adequatePercentage(): number {
    const total = this.sortedProducts.length;
    if (total === 0) return 0;
    return Math.round((this.adequateProducts / total) * 100);
  }

  protected readonly Math = Math;
}

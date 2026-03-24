import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { LucideAngularModule, Plus, Pencil, Trash2 } from 'lucide-angular';
import { PageHeaderComponent } from '../../../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../../../shared/components/loader/loader.component';
import { ConfirmDialogComponent } from '../../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { ProductFormModalComponent } from '../../components/product-form-modal/product-form-modal.component';
import { ProductActions } from '../../store/product.actions';
import { CategoryActions } from '../../../categories/store/category.actions';
import { selectAllProducts, selectProductLoading } from '../../store/product.selectors';
import { selectAllCategories } from '../../../categories/store/category.selectors';
import { ProductResponse, CategoryResponse } from '../../../types/inventory.types';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    RouterLink,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    LucideAngularModule,
    CurrencyPipe,
    PageHeaderComponent,
    LoaderComponent,
    ConfirmDialogComponent,
    ProductFormModalComponent,
  ],
  templateUrl: 'product-list.component.html',
  styleUrl: 'product-list.component.css',
})
export class ProductListComponent implements OnInit {
  private readonly store = inject(Store);

  readonly products = this.store.selectSignal(selectAllProducts);
  readonly categories = this.store.selectSignal(selectAllCategories);
  readonly loading = this.store.selectSignal(selectProductLoading);

  readonly displayedColumns = ['name', 'sku', 'price', 'category', 'actions'];
  readonly plusIcon = Plus;
  readonly editIcon = Pencil;
  readonly deleteIcon = Trash2;

  readonly showFormModal = signal(false);
  readonly editingProduct = signal<ProductResponse | null>(null);
  readonly showDeleteDialog = signal(false);
  readonly deletingProduct = signal<ProductResponse | null>(null);

  pageIndex = 0;
  pageSize = 10;
  sortedData: ProductResponse[] = [];

  ngOnInit(): void {
    this.store.dispatch(ProductActions.loadProducts());
    this.store.dispatch(CategoryActions.loadCategories());
  }

  get paginatedData(): ProductResponse[] {
    const data = this.sortedData.length ? this.sortedData : this.products();
    const start = this.pageIndex * this.pageSize;
    return data.slice(start, start + this.pageSize);
  }

  getCategoryName(categoryId: string): string {
    return this.categories().find((c) => c.id === categoryId)?.name ?? '—';
  }

  onSort(sort: Sort): void {
    const data = [...this.products()];
    if (!sort.active || sort.direction === '') { this.sortedData = []; return; }
    const dir = sort.direction === 'asc' ? 1 : -1;
    this.sortedData = data.sort((a, b) => {
      switch (sort.active) {
        case 'name': return a.name.localeCompare(b.name) * dir;
        case 'sku': return a.sku.localeCompare(b.sku) * dir;
        case 'price': return (a.price - b.price) * dir;
        default: return 0;
      }
    });
  }

  onPage(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }

  openCreate(): void { this.editingProduct.set(null); this.showFormModal.set(true); }
  openEdit(p: ProductResponse): void { this.editingProduct.set(p); this.showFormModal.set(true); }
  closeForm(): void { this.showFormModal.set(false); this.editingProduct.set(null); }

  openDelete(p: ProductResponse): void { this.deletingProduct.set(p); this.showDeleteDialog.set(true); }
  confirmDelete(): void {
    const p = this.deletingProduct();
    if (p) this.store.dispatch(ProductActions.deleteProduct({ id: p.id }));
    this.showDeleteDialog.set(false);
    this.deletingProduct.set(null);
  }
  cancelDelete(): void { this.showDeleteDialog.set(false); this.deletingProduct.set(null); }

  get avgPrice(): number {
    const total = this.products().length;
    if (total === 0) return 0;
    const sum = this.products().reduce((acc, p) => acc + p.price, 0);
    return sum / total;
  }

  get totalValue(): number {
    return this.products().reduce((acc, p) => acc + p.price, 0);
  }

  get lowestPrice(): number {
    if (this.products().length === 0) return 0;
    return Math.min(...this.products().map(p => p.price));
  }

  get highestPrice(): number {
    if (this.products().length === 0) return 0;
    return Math.max(...this.products().map(p => p.price));
  }
}

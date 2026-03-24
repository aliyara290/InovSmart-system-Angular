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
import { CategoryFormModalComponent } from '../../components/category-form-modal/category-form-modal.component';
import { CategoryActions } from '../../store/category.actions';
import { selectAllCategories, selectCategoryLoading } from '../../store/category.selectors';
import { CategoryResponse } from '../../../types/inventory.types';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    RouterLink,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    LucideAngularModule,
    PageHeaderComponent,
    LoaderComponent,
    ConfirmDialogComponent,
    CategoryFormModalComponent,
  ],
  templateUrl: 'category-list.component.html',
  styleUrl: 'category-list.component.css',
})
export class CategoryListComponent implements OnInit {
  private readonly store = inject(Store);

  readonly categories = this.store.selectSignal(selectAllCategories);
  readonly loading = this.store.selectSignal(selectCategoryLoading);

  readonly displayedColumns = ['name', 'actions'];
  readonly plusIcon = Plus;
  readonly editIcon = Pencil;
  readonly deleteIcon = Trash2;

  readonly showFormModal = signal(false);
  readonly editingCategory = signal<CategoryResponse | null>(null);
  readonly showDeleteDialog = signal(false);
  readonly deletingCategory = signal<CategoryResponse | null>(null);

  pageIndex = 0;
  pageSize = 10;
  sortedData: CategoryResponse[] = [];

  ngOnInit(): void {
    this.store.dispatch(CategoryActions.loadCategories());
  }

  get paginatedData(): CategoryResponse[] {
    const data = this.sortedData.length ? this.sortedData : this.categories();
    const start = this.pageIndex * this.pageSize;
    return data.slice(start, start + this.pageSize);
  }

  onSort(sort: Sort): void {
    const data = [...this.categories()];
    if (!sort.active || sort.direction === '') {
      this.sortedData = [];
      return;
    }
    this.sortedData = data.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      return (a.name.localeCompare(b.name)) * (isAsc ? 1 : -1);
    });
  }

  onPage(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
  }

  openCreateModal(): void {
    this.editingCategory.set(null);
    this.showFormModal.set(true);
  }

  openEditModal(cat: CategoryResponse): void {
    this.editingCategory.set(cat);
    this.showFormModal.set(true);
  }

  closeFormModal(): void {
    this.showFormModal.set(false);
    this.editingCategory.set(null);
  }

  openDeleteDialog(cat: CategoryResponse): void {
    this.deletingCategory.set(cat);
    this.showDeleteDialog.set(true);
  }

  confirmDelete(): void {
    const cat = this.deletingCategory();
    if (cat) {
      this.store.dispatch(CategoryActions.deleteCategory({ id: cat.id }));
    }
    this.showDeleteDialog.set(false);
    this.deletingCategory.set(null);
  }

  cancelDelete(): void {
    this.showDeleteDialog.set(false);
    this.deletingCategory.set(null);
  }

  get activeProductsCount(): number {
    return 0;
  }

  get recentCategoriesCount(): number {
    return 0;
  }

  get avgProductsPerCategory(): number {
    const total = this.categories().length;
    if (total === 0) return 0;
    return Math.round(this.activeProductsCount / total);
  }

  get categoriesWithProductsCount(): number {
    return this.categories().length;
  }

  get categoriesWithProductsPercentage(): number {
    const total = this.categories().length;
    if (total === 0) return 0;
    return Math.round((this.categoriesWithProductsCount / total) * 100);
  }
}

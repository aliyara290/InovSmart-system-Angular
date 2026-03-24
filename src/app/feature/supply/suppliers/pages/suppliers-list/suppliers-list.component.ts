import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SuppliersStore } from '../../store/suppliers.store';
import { RoleService } from '../../../../../core/auth/services/role.service';
import { UserRole } from '../../../../company/types/company.types';
import { SupplierResponse } from '../../../types/supply.types';

@Component({
  selector: 'app-suppliers-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suppliers-list.component.html',
  styleUrl: './suppliers-list.component.css'
})
export class SuppliersListComponent implements OnInit {
  private readonly suppliersStore = inject(SuppliersStore);
  private readonly roleService = inject(RoleService);

  readonly state$ = this.suppliersStore.state$;

  sortColumn: keyof SupplierResponse = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';
  currentPage = 1;
  itemsPerPage = 10;

  get canManage(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  get sortedSuppliers(): SupplierResponse[] {
    const suppliers = this.suppliersStore.suppliers;
    return [...suppliers].sort((a, b) => {
      const aValue = a[this.sortColumn];
      const bValue = b[this.sortColumn];

      if (aValue < bValue) return this.sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  get paginatedSuppliers(): SupplierResponse[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.sortedSuppliers.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.sortedSuppliers.length / this.itemsPerPage);
  }

  ngOnInit(): void {
    this.suppliersStore.loadSuppliers();
  }

  sort(column: keyof SupplierResponse): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  deleteSupplier(id: string): void {
    if (confirm('Are you sure you want to delete this supplier?')) {
      this.suppliersStore.deleteSupplier(id).subscribe();
    }
  }

  refreshSuppliers(): void {
    this.suppliersStore.loadSuppliers(true);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  get activeSuppliers(): number {
    return this.suppliersStore.suppliers.filter(s => s.status === 'ACTIVE').length;
  }

  get inactiveSuppliers(): number {
    return this.suppliersStore.suppliers.filter(s => s.status === 'INACTIVE').length;
  }

  get recentSuppliers(): number {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return this.suppliersStore.suppliers.filter(s => {
      const createdDate = new Date(s.createdAt);
      return createdDate >= oneMonthAgo;
    }).length;
  }

  get activeRate(): number {
    const total = this.suppliersStore.suppliers.length;
    if (total === 0) return 0;
    return Math.round((this.activeSuppliers / total) * 100);
  }

  protected readonly Math = Math;
}

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrdersStore } from '../../store/orders.store';
import { RoleService } from '../../../../../core/auth/services/role.service';
import { UserRole } from '../../../../company/types/company.types';
import { OrderResponse, OrderStatus } from '../../../types/supply.types';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.css'
})
export class OrdersListComponent implements OnInit {
  private readonly ordersStore = inject(OrdersStore);
  private readonly roleService = inject(RoleService);

  readonly state$ = this.ordersStore.state$;
  readonly orderStatuses = Object.values(OrderStatus);

  sortColumn: keyof OrderResponse = 'createdAt';
  sortDirection: 'asc' | 'desc' = 'desc';
  currentPage = 1;
  itemsPerPage = 10;

  get canCreate(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  get canUpdateStatus(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT]);
  }

  get canCancel(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  get sortedOrders(): OrderResponse[] {
    const orders = this.ordersStore.orders;
    return [...orders].sort((a, b) => {
      const aValue = a[this.sortColumn];
      const bValue = b[this.sortColumn];

      if (aValue < bValue) return this.sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  get paginatedOrders(): OrderResponse[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.sortedOrders.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.sortedOrders.length / this.itemsPerPage);
  }

  ngOnInit(): void {
    this.ordersStore.loadOrders();
  }

  sort(column: keyof OrderResponse): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  updateStatus(orderId: string, event: Event): void {
    const target = event.target as HTMLSelectElement;
    const status = target.value as OrderStatus;
    
    if (confirm(`Are you sure you want to change the order status to ${status}?`)) {
      this.ordersStore.updateOrderStatus(orderId, status).subscribe();
    } else {
      target.value = this.ordersStore.orders.find(o => o.id === orderId)?.status || '';
    }
  }

  cancelOrder(id: string): void {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.ordersStore.cancelOrder(id).subscribe();
    }
  }

  refreshOrders(): void {
    this.ordersStore.loadOrders(true);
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

  get createdOrders(): number {
    return this.ordersStore.orders.filter(o => o.status === 'CREATED').length;
  }

  get sentOrders(): number {
    return this.ordersStore.orders.filter(o => o.status === 'SENT').length;
  }

  get deliveredOrders(): number {
    return this.ordersStore.orders.filter(o => o.status === 'DELIVERED').length;
  }

  get cancelledOrders(): number {
    return this.ordersStore.orders.filter(o => o.status === 'CANCELLED').length;
  }

  get pendingOrders(): number {
    return this.createdOrders + this.sentOrders;
  }

  get totalValue(): number {
    return this.ordersStore.orders.reduce((sum, order) => sum + order.totalTTC, 0);
  }

  protected readonly Math = Math;
}

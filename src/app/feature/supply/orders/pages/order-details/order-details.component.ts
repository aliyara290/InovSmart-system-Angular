import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrdersStore } from '../../store/orders.store';
import { RoleService } from '../../../../../core/auth/services/role.service';
import { UserRole } from '../../../../company/types/company.types';
import { OrderStatus } from '../../../types/supply.types';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-details.component.html',
  styleUrl: './order-details.component.css'
})
export class OrderDetailsComponent implements OnInit {
  private readonly ordersStore = inject(OrdersStore);
  private readonly roleService = inject(RoleService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly state$ = this.ordersStore.state$;
  readonly orderStatuses = Object.values(OrderStatus);

  orderId: string | null = null;

  get canUpdateStatus(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER, UserRole.ACCOUNTANT]);
  }

  get canCancel(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  ngOnInit(): void {
    this.orderId = this.route.snapshot.paramMap.get('id');
    if (this.orderId) {
      this.ordersStore.loadOrderById(this.orderId);
    }
  }

  updateStatus(status: OrderStatus): void {
    if (this.orderId && confirm(`Are you sure you want to change the order status to ${status}?`)) {
      this.ordersStore.updateOrderStatus(this.orderId, status).subscribe();
    }
  }

  cancelOrder(): void {
    if (this.orderId && confirm('Are you sure you want to cancel this order?')) {
      this.ordersStore.cancelOrder(this.orderId).subscribe(() => {
        this.router.navigate(['/supply/orders']);
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/supply/orders']);
  }
}

import { Component, input } from '@angular/core';
import { StockStatus } from '../../../feature/inventory/types/inventory.types';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="badge" [class]="badgeClass()">{{ label() }}</span>`,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 6px;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.3px;
      white-space: nowrap;
    }
    .badge-success {
      background: color-mix(in srgb, var(--color-success) 12%, transparent);
      color: #059669;
    }
    .badge-warning {
      background: color-mix(in srgb, var(--color-warning) 12%, transparent);
      color: #d97706;
    }
    .badge-danger {
      background: color-mix(in srgb, var(--color-danger) 12%, transparent);
      color: #dc2626;
    }
  `,
})
export class StatusBadgeComponent {
  readonly status = input.required<StockStatus>();

  label(): string {
    switch (this.status()) {
      case StockStatus.IN_STOCK: return 'In Stock';
      case StockStatus.LOW_STOCK: return 'Low Stock';
      case StockStatus.OUT_OF_STOCK: return 'Out of Stock';
      default: return this.status();
    }
  }

  badgeClass(): string {
    switch (this.status()) {
      case StockStatus.IN_STOCK: return 'badge badge-success';
      case StockStatus.LOW_STOCK: return 'badge badge-warning';
      case StockStatus.OUT_OF_STOCK: return 'badge badge-danger';
      default: return 'badge';
    }
  }
}

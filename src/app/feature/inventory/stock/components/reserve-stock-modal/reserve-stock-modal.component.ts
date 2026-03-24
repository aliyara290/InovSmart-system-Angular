import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { StockActions } from '../../store/stock.actions';
import { StockResponse, ReferenceType } from '../../../types/inventory.types';

@Component({
  selector: 'app-reserve-stock-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: 'reserve-stock-modal.component.html',
  styleUrl: 'reserve-stock-modal.component.css',
})
export class ReserveStockModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly stock = input.required<StockResponse>();
  readonly mode = input.required<'reserve' | 'release'>();
  readonly closed = output<void>();

  readonly referenceTypes = Object.values(ReferenceType);

  readonly form = this.fb.nonNullable.group({
    quantity: [0, [Validators.required, Validators.min(1)]],
    reason: [''],
    referenceType: [ReferenceType.MANUAL as ReferenceType, [Validators.required]],
    referenceId: [''],
    performedBy: ['', [Validators.required]],
  });

  get title(): string {
    return this.mode() === 'reserve' ? 'Reserve Stock' : 'Release Reserved Stock';
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const payload = this.form.getRawValue();
    const productId = this.stock().productId;

    if (this.mode() === 'reserve') {
      this.store.dispatch(StockActions.reserveStock({ productId, payload }));
    } else {
      this.store.dispatch(StockActions.releaseStock({ productId, payload }));
    }
    this.closed.emit();
  }

  hasError(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }
}

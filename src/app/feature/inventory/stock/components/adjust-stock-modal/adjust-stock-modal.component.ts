import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { StockActions } from '../../store/stock.actions';
import { StockResponse, ReferenceType } from '../../../types/inventory.types';

@Component({
  selector: 'app-adjust-stock-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: 'adjust-stock-modal.component.html',
  styleUrl: 'adjust-stock-modal.component.css',
})
export class AdjustStockModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly stock = input.required<StockResponse>();
  readonly closed = output<void>();

  readonly referenceTypes = Object.values(ReferenceType);

  readonly form = this.fb.nonNullable.group({
    newQuantityTotal: [0, [Validators.required, Validators.min(1)]],
    reason: [''],
    referenceType: [ReferenceType.MANUAL as ReferenceType, [Validators.required]],
    referenceId: [''],
    performedBy: ['', [Validators.required]],
  });

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const payload = this.form.getRawValue();
    this.store.dispatch(StockActions.adjustStock({ productId: this.stock().productId, payload }));
    this.closed.emit();
  }

  hasError(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }
}

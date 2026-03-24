import { Component, inject, input, output, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ProductActions } from '../../store/product.actions';
import { ProductResponse, CategoryResponse } from '../../../types/inventory.types';

@Component({
  selector: 'app-product-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: 'product-form-modal.component.html',
  styleUrl: 'product-form-modal.component.css',
})
export class ProductFormModalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly product = input<ProductResponse | null>(null);
  readonly categories = input.required<CategoryResponse[]>();
  readonly closed = output<void>();

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    price: [0, [Validators.required, Validators.min(0.01)]],
    sku: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
    stock: [0, [Validators.required, Validators.min(0)]],
    minStock: [0, [Validators.required, Validators.min(0)]],
    maxStock: [0, [Validators.required, Validators.min(0)]],
  });

  get isEdit(): boolean { return !!this.product(); }

  ngOnInit(): void {
    const p = this.product();
    if (p) {
      this.form.patchValue({
        name: p.name,
        description: p.description,
        price: p.price,
        sku: p.sku,
        categoryId: p.categoryId,
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    const raw = this.form.getRawValue();

    if (raw.minStock > raw.maxStock) {
      this.form.get('minStock')?.setErrors({ minMax: true });
      return;
    }

    const p = this.product();
    if (p) {
      this.store.dispatch(ProductActions.updateProduct({ id: p.id, payload: raw }));
    } else {
      this.store.dispatch(ProductActions.createProduct({ payload: raw }));
    }
    this.closed.emit();
  }

  hasError(field: string): boolean {
    const c = this.form.get(field);
    return !!c && c.invalid && c.touched;
  }
}

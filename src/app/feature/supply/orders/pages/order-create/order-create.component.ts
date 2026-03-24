import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrdersStore } from '../../store/orders.store';
import { SuppliersStore } from '../../../suppliers/store/suppliers.store';
import { ProductsStore } from '../../../products/store/products.store';
import { CreateOrderRequest, CreateOrderItemRequest } from '../../../types/supply.types';

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-create.component.html',
  styleUrl: './order-create.component.css'
})
export class OrderCreateComponent implements OnInit {
  private readonly ordersStore = inject(OrdersStore);
  private readonly suppliersStore = inject(SuppliersStore);
  private readonly productsStore = inject(ProductsStore);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly ordersState$ = this.ordersStore.state$;
  readonly suppliersState$ = this.suppliersStore.state$;
  readonly productsState$ = this.productsStore.state$;

  orderForm!: FormGroup;

  ngOnInit(): void {
    this.suppliersStore.loadSuppliers();
    this.productsStore.loadProducts();
    this.initializeForm();
  }

  private initializeForm(): void {
    this.orderForm = this.fb.group({
      supplierId: ['', [Validators.required]],
      notes: [''],
      items: this.fb.array([], [Validators.required, Validators.minLength(1)])
    });

    this.addItem();
  }

  get items(): FormArray {
    return this.orderForm.get('items') as FormArray;
  }

  createItemFormGroup(): FormGroup {
    return this.fb.group({
      productId: ['', [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  addItem(): void {
    this.items.push(this.createItemFormGroup());
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }

  onProductChange(index: number): void {
    const item = this.items.at(index);
    const productId = item.get('productId')?.value;
    
    if (productId) {
      const product = this.productsStore.products.find(p => p.id === productId);
      if (product) {
        item.patchValue({
          unitPrice: product.price
        });
      }
    }
  }

  getItemSubtotal(index: number): number {
    const item = this.items.at(index);
    const quantity = item.get('quantity')?.value || 0;
    const unitPrice = item.get('unitPrice')?.value || 0;
    return quantity * unitPrice;
  }

  getTotalExcludingTax(): number {
    let total = 0;
    for (let i = 0; i < this.items.length; i++) {
      total += this.getItemSubtotal(i);
    }
    return total;
  }

  getTotalTTC(): number {
    const totalExcludingTax = this.getTotalExcludingTax();
    const taxRate = 0.20;
    return totalExcludingTax * (1 + taxRate);
  }

  onSubmit(): void {
    if (this.orderForm.valid) {
      const formValue = this.orderForm.value;
      const request: CreateOrderRequest = {
        supplierId: formValue.supplierId,
        notes: formValue.notes || undefined,
        items: formValue.items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        } as CreateOrderItemRequest))
      };

      this.ordersStore.createOrder(request).subscribe(result => {
        if (result) {
          this.router.navigate(['/supply/orders', result.id]);
        }
      });
    } else {
      this.markFormGroupTouched(this.orderForm);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/supply/orders']);
  }

  getProductName(productId: string): string {
    const product = this.productsStore.products.find(p => p.id === productId);
    return product ? `${product.name} (${product.sku})` : '';
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SuppliersStore } from '../../store/suppliers.store';
import { SupplierStatus } from '../../../types/supply.types';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './supplier-form.component.html',
  styleUrl: './supplier-form.component.css'
})
export class SupplierFormComponent implements OnInit {
  private readonly suppliersStore = inject(SuppliersStore);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly state$ = this.suppliersStore.state$;
  supplierForm!: FormGroup;
  supplierId: string | null = null;
  isEditMode = false;

  ngOnInit(): void {
    this.supplierId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.supplierId;

    this.initializeForm();

    if (this.isEditMode && this.supplierId) {
      this.suppliersStore.loadSupplierById(this.supplierId);
      this.state$.subscribe(state => {
        if (state.selectedSupplier && !this.supplierForm.dirty) {
          this.updateFormValues(state.selectedSupplier);
        }
      });
    }
  }

  private initializeForm(): void {
    this.supplierForm = this.fb.group({
      name: ['', [Validators.required]],
      contactEmail: ['', [Validators.email]],
      phone: [''],
      address: ['']
    });
  }

  private updateFormValues(supplier: any): void {
    this.supplierForm.patchValue({
      name: supplier.name,
      contactEmail: supplier.contactEmail,
      phone: supplier.phone,
      address: supplier.address
    });
  }

  onSubmit(): void {
    if (this.supplierForm.valid) {
      const request = this.supplierForm.value;

      if (this.isEditMode && this.supplierId) {
        this.suppliersStore.updateSupplier(this.supplierId, request).subscribe(result => {
          if (result) {
            this.router.navigate(['/supply/suppliers']);
          }
        });
      } else {
        this.suppliersStore.createSupplier(request).subscribe(result => {
          if (result) {
            this.router.navigate(['/supply/suppliers']);
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/supply/suppliers']);
  }
}

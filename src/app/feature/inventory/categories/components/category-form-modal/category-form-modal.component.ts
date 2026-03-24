import { Component, inject, input, output, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { CategoryActions } from '../../store/category.actions';
import { CategoryResponse } from '../../../types/inventory.types';

@Component({
  selector: 'app-category-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: 'category-form-modal.component.html',
  styleUrl: 'category-form-modal.component.css',
})
export class CategoryFormModalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly category = input<CategoryResponse | null>(null);
  readonly closed = output<void>();

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
  });

  get isEdit(): boolean {
    return !!this.category();
  }

  ngOnInit(): void {
    const cat = this.category();
    if (cat) {
      this.form.patchValue({ name: cat.name });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    const cat = this.category();

    if (cat) {
      this.store.dispatch(CategoryActions.updateCategory({ id: cat.id, payload }));
    } else {
      this.store.dispatch(CategoryActions.createCategory({ payload }));
    }

    this.closed.emit();
  }

  hasError(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && control.touched;
  }
}

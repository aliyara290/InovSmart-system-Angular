import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../../../core/auth/store/auth.actions';
import { selectAuthLoading, selectAuthError } from '../../../../core/auth/store/auth.selectors';
import { RegisterRequest } from '../../../../core/auth/types/auth.types';
import {
  LucideAngularModule,
  User,
  Building2,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
} from 'lucide-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LucideAngularModule],
  templateUrl: 'register.component.html',
  styleUrl: 'register.component.css',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly loading = this.store.selectSignal(selectAuthLoading);
  readonly error = this.store.selectSignal(selectAuthError);
  readonly currentStep = signal(1);
  readonly totalSteps = 2;

  readonly userIcon = User;
  readonly buildingIcon = Building2;
  readonly arrowRightIcon = ArrowRight;
  readonly arrowLeftIcon = ArrowLeft;
  readonly checkIcon = Check;
  readonly loaderIcon = Loader2;

  readonly ownerForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]],
  });

  readonly companyForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    address: ['', [Validators.required]],
    industry: ['', [Validators.required]],
    subscriptionPlan: ['starter', [Validators.required]],
  });

  readonly industries = [
    'Technology',
    'Manufacturing',
    'Retail',
    'Healthcare',
    'Finance',
    'Education',
    'Construction',
    'Agriculture',
    'Transport',
    'Other',
  ];

  readonly plans = [
    { id: 'starter', name: 'Starter', price: '$29/mo', features: ['5 users', '1 GB storage', 'Basic support'] },
    { id: 'professional', name: 'Professional', price: '$79/mo', features: ['25 users', '10 GB storage', 'Priority support'] },
    { id: 'enterprise', name: 'Enterprise', price: '$199/mo', features: ['Unlimited users', '100 GB storage', '24/7 support'] },
  ];

  get passwordsMismatch(): boolean {
    return this.ownerForm.value.password !== this.ownerForm.value.confirmPassword;
  }

  nextStep(): void {
    if (this.ownerForm.invalid || this.passwordsMismatch) {
      this.ownerForm.markAllAsTouched();
      return;
    }
    this.currentStep.set(2);
  }

  prevStep(): void {
    this.currentStep.set(1);
  }

  selectPlan(planId: string): void {
    this.companyForm.patchValue({ subscriptionPlan: planId });
  }

  onSubmit(): void {
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }

    const owner = this.ownerForm.getRawValue();
    const company = this.companyForm.getRawValue();

    const payload: RegisterRequest = {
      owner: {
        firstName: owner.firstName,
        lastName: owner.lastName,
        email: owner.email,
        password: owner.password,
      },
      company: {
        name: company.name,
        email: company.email,
        phone: company.phone,
        address: company.address,
        industry: company.industry,
        subscriptionPlan: company.subscriptionPlan,
      },
    };

    this.store.dispatch(AuthActions.register({ payload }));
  }

  hasError(form: FormGroup, field: string): boolean {
    const control = form.get(field);
    return !!control && control.invalid && control.touched;
  }
}

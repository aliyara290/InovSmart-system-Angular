import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CompanyStore } from '../../store/company.store';
import { RoleService } from '../../../../../core/auth/services/role.service';
import { UserRole, CompanyStatus, SubscriptionPlan } from '../../../types/company.types';

@Component({
  selector: 'app-company-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './company-profile.component.html',
  styleUrl: './company-profile.component.css'
})
export class CompanyProfileComponent implements OnInit {
  private readonly companyStore = inject(CompanyStore);
  private readonly roleService = inject(RoleService);
  private readonly fb = inject(FormBuilder);

  readonly state$ = this.companyStore.state$;
  companyForm!: FormGroup;
  isEditing = false;

  readonly subscriptionPlans = Object.values(SubscriptionPlan);
  readonly companyStatuses = Object.values(CompanyStatus);

  get isOwner(): boolean {
    return this.roleService.hasRole(UserRole.OWNER);
  }

  get canEdit(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.companyStore.loadCompany();

    this.state$.subscribe(state => {
      if (state.company && !this.isEditing) {
        this.updateFormValues(state.company);
      }
    });
  }

  private initializeForm(): void {
    this.companyForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]],
      industry: ['', [Validators.required]],
      subscriptionPlan: [SubscriptionPlan.FREE, [Validators.required]]
    });

    if (!this.canEdit) {
      this.companyForm.disable();
    }
  }

  private updateFormValues(company: any): void {
    this.companyForm.patchValue({
      name: company.name,
      email: company.email,
      phone: company.phone,
      address: company.address,
      industry: company.industry,
      subscriptionPlan: company.subscriptionPlan
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      const company = this.companyStore.company;
      if (company) {
        this.updateFormValues(company);
      }
    }
  }

  onSubmit(): void {
    if (this.companyForm.valid) {
      this.companyStore.updateCompany(this.companyForm.value).subscribe(result => {
        if (result) {
          this.isEditing = false;
        }
      });
    }
  }

  updateStatus(status: CompanyStatus): void {
    if (confirm(`Are you sure you want to change the company status to ${status}?`)) {
      this.companyStore.updateCompanyStatus(status).subscribe();
    }
  }

  deleteCompany(): void {
    if (confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
      this.companyStore.deleteCompany().subscribe(() => {
        window.location.href = '/login';
      });
    }
  }
}

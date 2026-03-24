import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RoleService } from '../../../../../core/auth/services/role.service';
import { UserRole } from '../../../types/company.types';

@Component({
  selector: 'app-company-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './company-settings.component.html',
  styleUrl: './company-settings.component.css'
})
export class CompanySettingsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly roleService = inject(RoleService);

  settingsForm!: FormGroup;
  isEditMode = false;

  languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'French' },
    { code: 'es', name: 'Spanish' },
    { code: 'de', name: 'German' },
    { code: 'ar', name: 'Arabic' }
  ];

  currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'MAD', name: 'Moroccan Dirham', symbol: 'MAD' }
  ];

  timezones = [
    'UTC',
    'America/New_York',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Australia/Sydney'
  ];

  dateFormats = [
    { format: 'MM/DD/YYYY', example: '12/31/2024' },
    { format: 'DD/MM/YYYY', example: '31/12/2024' },
    { format: 'YYYY-MM-DD', example: '2024-12-31' }
  ];

  get canEdit(): boolean {
    return this.roleService.hasAnyRole([UserRole.OWNER, UserRole.MANAGER]);
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.settingsForm = this.fb.group({
      logo: [''],
      companyName: ['InovSmart Solutions', [Validators.required]],
      language: ['en', [Validators.required]],
      currency: ['EUR', [Validators.required]],
      timezone: ['Europe/Paris', [Validators.required]],
      dateFormat: ['DD/MM/YYYY', [Validators.required]],
      taxRate: [20, [Validators.required, Validators.min(0), Validators.max(100)]],
      taxNumber: ['FR123456789'],
      fiscalYearStart: ['01', [Validators.required]],
      invoicePrefix: ['INV-', [Validators.required]],
      emailNotifications: [true],
      twoFactorAuth: [false]
    });

    if (!this.canEdit) {
      this.settingsForm.disable();
    }
  }

  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.settingsForm.enable();
    } else {
      this.settingsForm.disable();
    }
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.settingsForm.patchValue({
        logo: file.name
      });
    }
  }

  onSubmit(): void {
    if (this.settingsForm.valid) {
      console.log('Settings to save:', this.settingsForm.value);
      this.isEditMode = false;
      this.settingsForm.disable();
    }
  }

  cancel(): void {
    this.isEditMode = false;
    this.settingsForm.disable();
    this.settingsForm.reset();
    this.initializeForm();
  }
}

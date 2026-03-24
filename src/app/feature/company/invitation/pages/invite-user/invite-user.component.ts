import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InvitationStore } from '../../store/invitation.store';
import { UserRole } from '../../../types/company.types';

@Component({
  selector: 'app-invite-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './invite-user.component.html',
  styleUrl: './invite-user.component.css'
})
export class InviteUserComponent implements OnInit {
  private readonly invitationStore = inject(InvitationStore);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly state$ = this.invitationStore.state$;
  inviteForm!: FormGroup;

  readonly userRoles = Object.values(UserRole);

  ngOnInit(): void {
    this.initializeForm();
    this.invitationStore.reset();
  }

  private initializeForm(): void {
    this.inviteForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      role: [UserRole.EMPLOYEE, [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.inviteForm.valid) {
      this.invitationStore.inviteUser(this.inviteForm.value).subscribe(() => {
        const state = this.invitationStore.state$;
        state.subscribe(s => {
          if (s.success) {
            setTimeout(() => {
              this.router.navigate(['/company/users']);
            }, 3000);
          }
        });
      });
    }
  }

  resetForm(): void {
    this.inviteForm.reset({ role: UserRole.EMPLOYEE });
    this.invitationStore.reset();
  }

  cancel(): void {
    this.router.navigate(['/company/users']);
  }
}

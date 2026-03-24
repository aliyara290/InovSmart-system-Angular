import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../../../core/auth/store/auth.actions';
import { selectAuthLoading } from '../../../../core/auth/store/auth.selectors';
import {
  LucideAngularModule,
  LogIn,
  Shield,
  Loader2,
} from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: 'login.component.html',
  styleUrl: 'login.component.css',
})
export class LoginComponent {
  private readonly store = inject(Store);

  readonly loading = this.store.selectSignal(selectAuthLoading);

  /* Icon refs */
  readonly loginIcon = LogIn;
  readonly shieldIcon = Shield;
  readonly loaderIcon = Loader2;

  onLogin(): void {
    this.store.dispatch(AuthActions.loginRedirect());
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../../../core/auth/store/auth.actions';
import { selectAuthError } from '../../../../core/auth/store/auth.selectors';
import { LucideAngularModule, Loader2 } from 'lucide-angular';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: 'callback.component.html',
  styleUrl: 'callback.component.css',
})
export class CallbackComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  readonly error = this.store.selectSignal(selectAuthError);
  readonly loaderIcon = Loader2;

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');

    if (code) {
      this.store.dispatch(AuthActions.loginCallback({ code }));
    } else {
      this.store.dispatch(AuthActions.loginFailure({ error: 'No authorization code received' }));
    }
  }
}

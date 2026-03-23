import { Component, inject, signal, output } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../../core/auth/store/auth.actions';
import {
  LucideAngularModule,
  Menu,
  Bell,
  Search,
  ChevronDown,
  User,
  LogOut,
  Settings,
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: 'header.component.html',
  styleUrl: 'header.component.css',
})
export class HeaderComponent {
  private readonly store = inject(Store);

  readonly toggleSidebar = output<void>();
  readonly dropdownOpen = signal(false);

  readonly menuIcon = Menu;
  readonly bellIcon = Bell;
  readonly searchIcon = Search;
  readonly chevronIcon = ChevronDown;
  readonly userIcon = User;
  readonly logoutIcon = LogOut;
  readonly settingsIcon = Settings;

  toggleDropdown(): void {
    this.dropdownOpen.update((v) => !v);
  }

  closeDropdown(): void {
    this.dropdownOpen.set(false);
  }

  onLogout(): void {
    this.dropdownOpen.set(false);
    this.store.dispatch(AuthActions.logout());
  }
}

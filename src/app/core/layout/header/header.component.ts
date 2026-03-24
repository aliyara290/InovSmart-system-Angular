import { Component, inject, signal, output } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthActions } from '../../../core/auth/store/auth.actions';
import { UserService } from '../../auth/services/user.service';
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
  private readonly userService = inject(UserService);

  readonly toggleSidebar = output<void>();
  readonly dropdownOpen = signal(false);

  readonly menuIcon = Menu;
  readonly bellIcon = Bell;
  readonly searchIcon = Search;
  readonly chevronIcon = ChevronDown;
  readonly userIcon = User;
  readonly logoutIcon = LogOut;
  readonly settingsIcon = Settings;

  get userInfo() {
    return this.userService.getUserInfo();
  }

  get userName(): string {
    return this.userInfo?.fullName || 'User';
  }

  get userEmail(): string {
    return this.userInfo?.email || '';
  }

  get userInitials(): string {
    return this.userInfo?.initials || 'U';
  }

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

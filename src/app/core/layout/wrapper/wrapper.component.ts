import { Component, signal, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { AsideComponent } from '../aside/aside.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, AsideComponent],
  templateUrl: "wrapper.component.html",
  styleUrl: "wrapper.component.css"
})
export class WrapperComponent {
  readonly sidebarCollapsed = signal(false);
  readonly mobileOpen = signal(false);

  headerLeft(): string {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return '0';
    }
    return this.sidebarCollapsed()
      ? 'var(--sidebar-collapsed-width)'
      : 'var(--sidebar-width)';
  }

  mainMargin(): string {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return '0';
    }
    return this.sidebarCollapsed()
      ? 'var(--sidebar-collapsed-width)'
      : 'var(--sidebar-width)';
  }

  onToggleSidebar(): void {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.sidebarCollapsed.update((v) => !v);
    }
  }

  @HostListener('document:sidebarToggle')
  onSidebarToggle(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  @HostListener('document:sidebarCloseMobile')
  onSidebarCloseMobile(): void {
    this.mobileOpen.set(false);
  }
}

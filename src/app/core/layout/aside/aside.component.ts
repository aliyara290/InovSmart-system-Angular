import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import {
  LucideAngularModule,
  LucideIconData,
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Package,
  Warehouse,
  ArrowRightLeft,
  Truck,
  ClipboardList,
  BookOpen,
  FileCheck,
  Download,
  Activity,
  Users,
  ShieldCheck,
  Building2,
  Settings,
  CreditCard,
  Puzzle,
  SlidersHorizontal,
  ChevronDown,
  PanelLeftClose,
  PanelLeft,
  Eye,
  UserPlus,
  AlertTriangle,
} from 'lucide-angular';

interface NavChild {
  label: string;
  route: string;
  icon: LucideIconData;
}

interface NavGroup {
  label: string;
  icon: LucideIconData;
  children: NavChild[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, LucideAngularModule],
  templateUrl: "aside.component.html",
  styleUrl: "aside.component.css"
})
export class AsideComponent {
  collapsed = input<boolean>(false);

  mobileOpen = input<boolean>(false);

  private openGroups = signal<Set<string>>(new Set(['Dashboard']));

  readonly chevronIcon = ChevronDown;
  readonly panelLeftCloseIcon = PanelLeftClose;
  readonly panelLeftIcon = PanelLeft;

  readonly navGroups: NavGroup[] = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      children: [
        { label: 'Overview', route: '/dashboard/overview', icon: Eye },
      ],
    },
    {
      label: 'Sales',
      icon: ShoppingCart,
      children: [
        { label: 'Quotes', route: '/sales/quotes', icon: FileText },
        { label: 'Invoices', route: '/sales/invoices', icon: FileText },
        { label: 'Customers', route: '/sales/customers', icon: Users },
      ],
    },
    {
      label: 'Inventory',
      icon: Package,
      children: [
        { label: 'Categories', route: '/inventory/categories', icon: ClipboardList },
        { label: 'Products', route: '/inventory/products', icon: Package },
        { label: 'Stocks', route: '/inventory/stocks', icon: Warehouse },
      ],
    },
    {
      label: 'Supply',
      icon: Truck,
      children: [
        { label: 'Suppliers', route: '/supply/suppliers', icon: Truck },
        { label: 'Orders', route: '/supply/orders', icon: ClipboardList },
        { label: 'Low Stock', route: '/supply/low-stock', icon: AlertTriangle },
      ],
    },
    // {
    //   label: 'Documents',
    //   icon: FileText,
    //   children: [
    //     { label: 'Generated PDFs', route: '/documents/generated-pdfs', icon: FileCheck },
    //     { label: 'Download Center', route: '/documents/download-center', icon: Download },
    //     { label: 'Status Tracking', route: '/documents/status-tracking', icon: Activity },
    //   ],
    // },
    // {
    //   label: 'Employees',
    //   icon: Users,
    //   children: [
    //     { label: 'Users', route: '/employees/users', icon: Users },
    //     { label: 'Roles & Permissions', route: '/employees/roles-permissions', icon: ShieldCheck },
    //   ],
    // },
    {
      label: 'Company',
      icon: Building2,
      children: [
        { label: 'Profile', route: '/company/profile', icon: Building2 },
        { label: 'Users', route: '/company/users', icon: Users },
        { label: 'Invite User', route: '/company/invite', icon: UserPlus },
        { label: 'Settings', route: '/company/settings', icon: Settings },
      ],
    },
    // {
    //   label: 'Settings',
    //   icon: Settings,
    //   children: [
    //     { label: 'Integrations', route: '/settings/integrations', icon: Puzzle },
    //     { label: 'Preferences', route: '/settings/preferences', icon: SlidersHorizontal },
    //   ],
    // },
  ];

  toggleGroup(label: string): void {
    this.openGroups.update((groups) => {
      const next = new Set(groups);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }

  isGroupOpen(label: string): boolean {
    return this.openGroups().has(label);
  }

  toggleCollapsed(): void {
    const event = new CustomEvent('sidebarToggle', { bubbles: true });
    document.dispatchEvent(event);
  }

  closeMobile(): void {
    const event = new CustomEvent('sidebarCloseMobile', { bubbles: true });
    document.dispatchEvent(event);
  }
}

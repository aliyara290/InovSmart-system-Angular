import { Component, output } from '@angular/core';
import {
  LucideAngularModule,
  Menu,
  Bell,
  Search,
  ChevronDown,
  User,
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: "header.component.html",
  styleUrl: "header.component.css"
})
export class HeaderComponent {
  readonly toggleSidebar = output<void>();

  /* Icon refs */
  readonly menuIcon = Menu;
  readonly bellIcon = Bell;
  readonly searchIcon = Search;
  readonly chevronIcon = ChevronDown;
  readonly userIcon = User;
}

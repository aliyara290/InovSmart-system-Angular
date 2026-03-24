import { Component, input, output } from '@angular/core';
import { LucideAngularModule, AlertTriangle } from 'lucide-angular';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: 'confirm-dialog.component.html',
  styleUrl: 'confirm-dialog.component.css',
})
export class ConfirmDialogComponent {
  readonly title = input<string>('Confirm Action');
  readonly message = input.required<string>();
  readonly confirmLabel = input<string>('Delete');
  readonly danger = input<boolean>(true);
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
  readonly alertIcon = AlertTriangle;

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('dialog-backdrop')) {
      this.cancelled.emit();
    }
  }
}

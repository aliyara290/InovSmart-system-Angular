import { Component, input, output } from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: 'modal.component.html',
  styleUrl: 'modal.component.css',
})
export class ModalComponent {
  readonly title = input.required<string>();
  readonly closed = output<void>();
  readonly xIcon = X;

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closed.emit();
    }
  }
}

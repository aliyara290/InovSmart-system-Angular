import { Component } from '@angular/core';

@Component({
  selector: 'app-overview',
  standalone: true,
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1 class="page-title">Dashboard Overview</h1>
        <p class="page-subtitle">Welcome to InovSmart. View key metrics, recent activity, and quick actions.</p>
      </div>
      <div class="page-card">
        <div class="empty-state">
          <div class="empty-icon">📊</div>
          <h3>Coming Soon</h3>
          <p>This section is under development.</p>
        </div>
      </div>
    </div>
  `,
  styles: `
    .page-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .page-header {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .page-title {
      font-size: 22px;
      font-weight: 600;
      color: #0f172a;
      margin: 0;
    }

    .page-subtitle {
      font-size: 13.5px;
      color: var(--color-muted);
      margin: 0;
    }

    .page-card {
      background: var(--color-card);
      border: 1px solid var(--color-border);
      border-radius: 12px;
      padding: 48px 24px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      color: var(--color-muted);
    }

    .empty-icon {
      font-size: 40px;
      margin-bottom: 4px;
    }

    .empty-state h3 {
      font-size: 16px;
      font-weight: 600;
      color: #334155;
      margin: 0;
    }

    .empty-state p {
      font-size: 13px;
      margin: 0;
    }
  `,
})
export class OverviewComponent {}

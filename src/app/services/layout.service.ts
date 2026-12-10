import { Injectable, signal } from '@angular/core';

/** Состояние каркаса приложения: выдвижной сайдбар на мобильных/планшетах. */
@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly sidebarOpen = signal(false);

  toggleSidebar(): void { this.sidebarOpen.update(v => !v); }
  closeSidebar(): void { this.sidebarOpen.set(false); }
}

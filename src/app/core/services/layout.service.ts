import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LayoutService {

  // ===== SIDEBAR =====
  private sidebarState = new BehaviorSubject<boolean>(true);
  sidebarOpen$ = this.sidebarState.asObservable();

  private sidebarKey = 'sidebar-state';

  toggleSidebar() {
    const newValue = !this.sidebarState.value;
    this.sidebarState.next(newValue);
    localStorage.setItem(this.sidebarKey, newValue ? 'open' : 'closed');
  }

  closeSidebar() {
    this.sidebarState.next(false);
    localStorage.setItem(this.sidebarKey, 'closed');
  }

  openSidebar() {
    this.sidebarState.next(true);
    localStorage.setItem(this.sidebarKey, 'open');
  }

  initSidebar() {
    const saved = localStorage.getItem(this.sidebarKey);
    if (saved === 'closed') {
      this.sidebarState.next(false);
    } else {
      this.sidebarState.next(true);
    }
  }

  // ===== THEME =====
  private themeKey = 'app-theme';
  private darkMode = false;

  isDarkMode() {
    return this.darkMode;
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;

    document.body.classList.toggle('dark-mode', this.darkMode);

    localStorage.setItem(this.themeKey, this.darkMode ? 'dark' : 'light');
  }

  initTheme() {
    const saved = localStorage.getItem(this.themeKey);

    this.darkMode = saved === 'dark';

    document.body.classList.toggle('dark-mode', this.darkMode);
  }
}